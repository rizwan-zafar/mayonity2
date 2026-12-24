import { leadflowDb } from "./db";
import { classifyEnquiry } from "./ai";
import { applyClassificationGuardrails } from "./guardrails";
import { logAudit } from "./audit";
import { knowledgeDigest } from "./sandbox";
import { cancelLeadFollowups, scheduleFollowup } from "./followup-service";
import type { Business } from "./generated/client";

export type InboundEnquiry = {
  business: Business;
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  channel: "website" | "email";
  subject?: string | null;
  providerMessageId?: string | null;
  ip: string;
  leadId?: string;
};

async function findOpenLead(businessId: string, email: string) {
  return leadflowDb.lead.findFirst({
    where: {
      businessId,
      email: email.toLowerCase(),
      status: { notIn: ["converted", "lost", "closed"] },
    },
    orderBy: { updatedAt: "desc" },
  });
}

export async function ingestEnquiry(input: InboundEnquiry) {
  const email = input.email.trim().toLowerCase();
  const providerMessageId =
    input.providerMessageId?.trim() ||
    `${input.channel}-${email}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const duplicate = await leadflowDb.message.findUnique({
    where: {
      businessId_providerMessageId: {
        businessId: input.business.id,
        providerMessageId,
      },
    },
  });
  if (duplicate) {
    return { leadId: duplicate.leadId, duplicate: true as const };
  }

  let lead = input.leadId
    ? await leadflowDb.lead.findFirst({
        where: { id: input.leadId, businessId: input.business.id },
      })
    : await findOpenLead(input.business.id, email);
  const createdLead = !lead;
  if (!lead) {
    lead = await leadflowDb.lead.create({
      data: {
        businessId: input.business.id,
        name: input.name.trim(),
        email,
        phone: input.phone?.trim() || null,
        source: input.channel,
        status: "new",
        lastCustomerAt: new Date(),
      },
    });
  } else {
    lead = await leadflowDb.lead.update({
      where: { id: lead.id },
      data: {
        lastCustomerAt: new Date(),
        phone: input.phone?.trim() || lead.phone,
        name: input.name.trim() || lead.name,
      },
    });
    await cancelLeadFollowups(input.business.id, lead.id, "Customer replied");
  }

  let conversation = await leadflowDb.conversation.findFirst({
    where: { businessId: input.business.id, leadId: lead.id },
    orderBy: { updatedAt: "desc" },
  });
  if (!conversation) {
    conversation = await leadflowDb.conversation.create({
      data: {
        businessId: input.business.id,
        leadId: lead.id,
        channel: input.channel,
        subject: input.subject || (input.channel === "email" ? "Email enquiry" : "Website enquiry"),
      },
    });
  }

  await leadflowDb.message.create({
    data: {
      businessId: input.business.id,
      conversationId: conversation.id,
      leadId: lead.id,
      direction: "inbound",
      channel: input.channel,
      subject: input.subject || conversation.subject,
      content: input.message.trim(),
      status: "received",
      providerMessageId,
    },
  });

  await logAudit({
    businessId: input.business.id,
    actorId: "customer",
    action: createdLead ? "lead_created" : "enquiry_received",
    entityType: "lead",
    entityId: lead.id,
    detail: `${input.channel} enquiry from ${email}`,
  });

  const knowledge = await knowledgeDigest(input.business.id);
  const classified = await classifyEnquiry({
    businessId: input.business.id,
    businessName: input.business.name,
    knowledge,
    channel: input.channel,
    fromName: input.name,
    fromEmail: email,
    subject: input.subject,
    message: input.message,
    ip: input.ip,
  });

  const rails = applyClassificationGuardrails(input.message, classified.data);
  const escalate = rails.escalate;

  await leadflowDb.lead.update({
    where: { id: lead.id },
    data: {
      category: classified.data.category,
      urgency: classified.data.urgency,
      serviceInterest: classified.data.service_interest,
      summary: classified.data.summary,
      status: escalate ? "needs_human_review" : "ai_responded",
      automationPaused: escalate,
    },
  });

  const autoSend =
    !escalate &&
    input.business.replyMode === "auto_low_risk" &&
    classified.data.confidence >= 0.8 &&
    classified.data.urgency !== "high";

  const outbound = await leadflowDb.message.create({
    data: {
      businessId: input.business.id,
      conversationId: conversation.id,
      leadId: lead.id,
      direction: "outbound",
      channel: input.channel,
      subject: `Re: ${input.subject || conversation.subject || "your enquiry"}`,
      content: classified.data.response_draft,
      status: autoSend ? "sent" : "pending_approval",
      sentAt: autoSend ? new Date() : null,
      providerMessageId: `draft-${providerMessageId}`,
    },
  });

  if (autoSend) {
    await leadflowDb.lead.update({
      where: { id: lead.id },
      data: { status: "awaiting_customer", lastOutboundAt: new Date() },
    });
    if (input.business.followupMaxAttempts > 0) {
      await scheduleFollowup({
        businessId: input.business.id,
        leadId: lead.id,
        delayMinutes: input.business.followupDelayMinutes,
        attemptNumber: 1,
      });
    }
  } else if (!escalate) {
    await leadflowDb.lead.update({
      where: { id: lead.id },
      data: { status: "ai_responded" },
    });
  }

  await logAudit({
    businessId: input.business.id,
    action: escalate ? "handoff" : autoSend ? "auto_reply_sent" : "draft_created",
    entityType: "message",
    entityId: outbound.id,
    detail: escalate
      ? rails.reasons.join("; ")
      : `${classified.provider} draft; confidence ${classified.data.confidence}`,
  });

  return {
    leadId: lead.id,
    duplicate: false as const,
    escalated: escalate,
    autoSend,
    draftId: outbound.id,
  };
}

export async function approveDraft(opts: {
  businessId: string;
  leadId: string;
  messageId: string;
  content: string;
}) {
  const message = await leadflowDb.message.findFirst({
    where: {
      id: opts.messageId,
      businessId: opts.businessId,
      leadId: opts.leadId,
      direction: "outbound",
      status: "pending_approval",
    },
  });
  if (!message) return null;

  const business = await leadflowDb.business.findUniqueOrThrow({ where: { id: opts.businessId } });
  const lead = await leadflowDb.lead.findFirstOrThrow({
    where: { id: opts.leadId, businessId: opts.businessId },
  });

  await leadflowDb.message.update({
    where: { id: message.id },
    data: { content: opts.content.trim(), status: "sent", sentAt: new Date() },
  });

  await leadflowDb.followup.updateMany({
    where: { leadId: lead.id, status: "pending_approval" },
    data: { status: "sent" },
  });

  const sentFollowups = await leadflowDb.followup.count({
    where: { leadId: lead.id, status: "sent" },
  });

  await leadflowDb.lead.update({
    where: { id: lead.id },
    data: {
      status: lead.optedOut ? lead.status : "awaiting_customer",
      automationPaused: false,
      lastOutboundAt: new Date(),
    },
  });

  if (!lead.optedOut && sentFollowups < business.followupMaxAttempts) {
    await scheduleFollowup({
      businessId: business.id,
      leadId: lead.id,
      delayMinutes: business.followupDelayMinutes,
      attemptNumber: sentFollowups + 1,
    });
  }

  await logAudit({
    businessId: opts.businessId,
    action: "draft_approved",
    entityType: "message",
    entityId: message.id,
    detail: "Approved and recorded in the simulated mailbox",
  });

  return message.id;
}
