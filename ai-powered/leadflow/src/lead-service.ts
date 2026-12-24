import { leadflowDb } from "./db";
import { logAudit } from "./audit";
import { cancelLeadFollowups } from "./followup-service";
import { isLeadStatus } from "./statuses";

export async function getLeadForBusiness(businessId: string, leadId: string) {
  return leadflowDb.lead.findFirst({
    where: { id: leadId, businessId },
    include: {
      assignedUser: true,
      conversations: { orderBy: { createdAt: "asc" } },
      messages: { orderBy: { createdAt: "asc" } },
      followups: { orderBy: { scheduledAt: "asc" } },
    },
  });
}

export async function updateLead(opts: {
  businessId: string;
  leadId: string;
  status?: string;
  notes?: string | null;
  assignedUserId?: string | null;
  automationPaused?: boolean;
}) {
  const lead = await leadflowDb.lead.findFirst({
    where: { id: opts.leadId, businessId: opts.businessId },
  });
  if (!lead) return null;

  if (opts.assignedUserId) {
    const user = await leadflowDb.user.findFirst({
      where: { id: opts.assignedUserId, businessId: opts.businessId },
    });
    if (!user) return null;
  }

  const nextStatus = opts.status && isLeadStatus(opts.status) ? opts.status : lead.status;
  const paused =
    opts.automationPaused ??
    (["converted", "lost", "closed", "needs_human_review"].includes(nextStatus) ? true : lead.automationPaused);

  const updated = await leadflowDb.lead.update({
    where: { id: lead.id },
    data: {
      status: nextStatus,
      notes: opts.notes === undefined ? lead.notes : opts.notes,
      assignedUserId: opts.assignedUserId === undefined ? lead.assignedUserId : opts.assignedUserId,
      automationPaused: paused,
    },
  });

  if (opts.status && opts.status !== lead.status) {
    await logAudit({
      businessId: opts.businessId,
      action: "status_changed",
      entityType: "lead",
      entityId: lead.id,
      detail: `${lead.status} → ${opts.status}`,
    });
  }
  if (opts.automationPaused === true || ["converted", "lost", "closed"].includes(nextStatus)) {
    await cancelLeadFollowups(opts.businessId, lead.id, "Staff takeover or closed status");
    await logAudit({
      businessId: opts.businessId,
      action: "automation_paused",
      entityType: "lead",
      entityId: lead.id,
    });
  }
  if (opts.automationPaused === false) {
    await logAudit({
      businessId: opts.businessId,
      action: "automation_resumed",
      entityType: "lead",
      entityId: lead.id,
    });
  }
  return updated;
}

export async function optOutLead(businessId: string, leadId: string) {
  const lead = await leadflowDb.lead.findFirst({ where: { id: leadId, businessId } });
  if (!lead) return null;
  const updated = await leadflowDb.lead.update({
    where: { id: lead.id },
    data: { optedOut: true, automationPaused: true, status: "closed" },
  });
  await cancelLeadFollowups(businessId, leadId, "Lead opted out");
  await logAudit({
    businessId,
    action: "opt_out",
    entityType: "lead",
    entityId: leadId,
  });
  return updated;
}
