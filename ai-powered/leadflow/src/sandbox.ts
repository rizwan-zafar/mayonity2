import { leadflowDb } from "./db";
import { ensureTemplateBusiness } from "./template";
import { getVisitorId } from "./visitor";

export async function requireVisitorBusiness() {
  const visitorId = await getVisitorId();
  if (!visitorId) return null;
  const business = await ensureVisitorBusiness(visitorId);
  return { visitorId, business };
}

export async function ensureVisitorBusiness(visitorId: string) {
  const existing = await leadflowDb.business.findUnique({ where: { visitorId } });
  if (existing) return existing;

  const template = await ensureTemplateBusiness();
  const clone = await leadflowDb.business.create({
    data: {
      visitorId,
      isTemplate: false,
      name: template.name,
      timezone: template.timezone,
      status: template.status,
      contactEmail: template.contactEmail,
      contactPhone: template.contactPhone,
      website: template.website,
      replyMode: template.replyMode,
      followupDelayMinutes: template.followupDelayMinutes,
      followupMaxAttempts: template.followupMaxAttempts,
      notifyEmail: template.notifyEmail,
      consentRequired: template.consentRequired,
      retentionDays: template.retentionDays,
    },
  });

  const users = await leadflowDb.user.findMany({ where: { businessId: template.id } });
  const userIdMap = new Map<string, string>();
  for (const user of users) {
    const created = await leadflowDb.user.create({
      data: {
        businessId: clone.id,
        email: user.email,
        name: user.name,
        role: user.role,
        status: user.status,
      },
    });
    userIdMap.set(user.id, created.id);
  }

  const knowledge = await leadflowDb.knowledgeItem.findMany({ where: { businessId: template.id } });
  if (knowledge.length) {
    await leadflowDb.knowledgeItem.createMany({
      data: knowledge.map((item) => ({
        businessId: clone.id,
        type: item.type,
        title: item.title,
        content: item.content,
        active: item.active,
      })),
    });
  }

  const integrations = await leadflowDb.integration.findMany({ where: { businessId: template.id } });
  if (integrations.length) {
    await leadflowDb.integration.createMany({
      data: integrations.map((item) => ({
        businessId: clone.id,
        provider: item.provider,
        credentialReference: item.credentialReference,
        status: item.status,
      })),
    });
  }

  const leads = await leadflowDb.lead.findMany({
    where: { businessId: template.id },
    include: { conversations: true, messages: true, followups: true },
  });

  for (const lead of leads) {
    const clonedLead = await leadflowDb.lead.create({
      data: {
        businessId: clone.id,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        source: lead.source,
        status: lead.status,
        assignedUserId: lead.assignedUserId ? userIdMap.get(lead.assignedUserId) ?? null : null,
        serviceInterest: lead.serviceInterest,
        category: lead.category,
        urgency: lead.urgency,
        summary: lead.summary,
        notes: lead.notes,
        optedOut: lead.optedOut,
        automationPaused: lead.automationPaused,
        lastCustomerAt: lead.lastCustomerAt,
        lastOutboundAt: lead.lastOutboundAt,
      },
    });

    const conversationIdMap = new Map<string, string>();
    for (const conversation of lead.conversations) {
      const clonedConversation = await leadflowDb.conversation.create({
        data: {
          businessId: clone.id,
          leadId: clonedLead.id,
          channel: conversation.channel,
          status: conversation.status,
          subject: conversation.subject,
        },
      });
      conversationIdMap.set(conversation.id, clonedConversation.id);
    }

    for (const message of lead.messages) {
      const conversationId = conversationIdMap.get(message.conversationId);
      if (!conversationId) continue;
      await leadflowDb.message.create({
        data: {
          businessId: clone.id,
          conversationId,
          leadId: clonedLead.id,
          direction: message.direction,
          channel: message.channel,
          subject: message.subject,
          content: message.content,
          providerMessageId: message.providerMessageId
            ? `${visitorId.slice(0, 8)}-${message.providerMessageId}`
            : null,
          status: message.status,
          sentAt: message.sentAt,
        },
      });
    }
  }

  return clone;
}

export async function knowledgeDigest(businessId: string): Promise<string> {
  const items = await leadflowDb.knowledgeItem.findMany({
    where: { businessId, active: true },
    orderBy: { type: "asc" },
  });
  return items.map((item) => `[${item.type}] ${item.title}: ${item.content}`).join("\n");
}
