import { leadflowDb } from "./db";
import { logAudit } from "./audit";
import { followupEligibility, nextFollowupAt } from "./followup-rules";

export async function cancelLeadFollowups(businessId: string, leadId: string, reason: string) {
  const pending = await leadflowDb.followup.findMany({
    where: { businessId, leadId, status: "scheduled" },
  });
  if (!pending.length) return;
  await leadflowDb.followup.updateMany({
    where: { businessId, leadId, status: "scheduled" },
    data: { status: "cancelled" },
  });
  await logAudit({
    businessId,
    action: "followup_cancelled",
    entityType: "lead",
    entityId: leadId,
    detail: reason,
  });
}

export async function scheduleFollowup(opts: {
  businessId: string;
  leadId: string;
  delayMinutes: number;
  attemptNumber: number;
}) {
  await cancelLeadFollowups(opts.businessId, opts.leadId, "Rescheduled after a new outbound message");
  const followup = await leadflowDb.followup.create({
    data: {
      businessId: opts.businessId,
      leadId: opts.leadId,
      scheduledAt: nextFollowupAt(new Date(), opts.delayMinutes),
      attemptNumber: opts.attemptNumber,
      status: "scheduled",
    },
  });
  await logAudit({
    businessId: opts.businessId,
    action: "followup_scheduled",
    entityType: "followup",
    entityId: followup.id,
    detail: `Attempt ${opts.attemptNumber} due ${followup.scheduledAt.toISOString()}`,
  });
  return followup;
}

export async function processDueFollowups(businessId?: string) {
  const now = new Date();
  const due = await leadflowDb.followup.findMany({
    where: {
      status: "scheduled",
      scheduledAt: { lte: now },
      ...(businessId ? { businessId } : {}),
    },
    include: { lead: true, business: true },
    take: 50,
  });

  const results: { id: string; status: string; reason?: string }[] = [];

  for (const item of due) {
    const sentCount = await leadflowDb.followup.count({
      where: { leadId: item.leadId, status: { in: ["sent", "pending_approval"] } },
    });
    const decision = followupEligibility(item.lead, {
      attemptNumber: item.attemptNumber,
      maxAttempts: item.business.followupMaxAttempts,
    });

    if (!decision.eligible || sentCount >= item.business.followupMaxAttempts) {
      const reason =
        "reason" in decision ? decision.reason : "Maximum follow-up attempts reached";
      await leadflowDb.followup.update({
        where: { id: item.id },
        data: { status: "skipped" },
      });
      await logAudit({
        businessId: item.businessId,
        action: "followup_skipped",
        entityType: "followup",
        entityId: item.id,
        detail: reason,
      });
      results.push({
        id: item.id,
        status: "skipped",
        reason,
      });
      continue;
    }

    const conversation = await leadflowDb.conversation.findFirst({
      where: { businessId: item.businessId, leadId: item.leadId },
      orderBy: { updatedAt: "desc" },
    });
    if (!conversation) {
      await leadflowDb.followup.update({ where: { id: item.id }, data: { status: "skipped" } });
      results.push({ id: item.id, status: "skipped", reason: "No conversation" });
      continue;
    }

    const draft =
      item.draftContent ||
      `Just checking in from ${item.business.name}. We are still happy to help with your enquiry. Reply to this message if you would like a team member to follow up. If you no longer wish to hear from us, reply STOP.`;

    const auto =
      item.business.replyMode === "auto_low_risk" && item.lead.status !== "needs_human_review";

    const message = await leadflowDb.message.create({
      data: {
        businessId: item.businessId,
        conversationId: conversation.id,
        leadId: item.leadId,
        direction: "outbound",
        channel: conversation.channel,
        subject: `Following up from ${item.business.name}`,
        content: draft,
        status: auto ? "sent" : "pending_approval",
        sentAt: auto ? new Date() : null,
        providerMessageId: `followup-${item.id}`,
      },
    });

    await leadflowDb.followup.update({
      where: { id: item.id },
      data: { status: auto ? "sent" : "pending_approval", draftContent: draft },
    });

    if (auto) {
      await leadflowDb.lead.update({
        where: { id: item.leadId },
        data: { status: "awaiting_customer", lastOutboundAt: new Date() },
      });
      if (item.attemptNumber < item.business.followupMaxAttempts) {
        await scheduleFollowup({
          businessId: item.businessId,
          leadId: item.leadId,
          delayMinutes: item.business.followupDelayMinutes,
          attemptNumber: item.attemptNumber + 1,
        });
      }
    } else {
      await leadflowDb.lead.update({
        where: { id: item.leadId },
        data: { status: "needs_human_review", automationPaused: true },
      });
    }

    await logAudit({
      businessId: item.businessId,
      action: auto ? "followup_sent" : "followup_drafted",
      entityType: "message",
      entityId: message.id,
      detail: `Attempt ${item.attemptNumber}`,
    });
    results.push({ id: item.id, status: auto ? "sent" : "pending_approval" });
  }

  return results;
}
