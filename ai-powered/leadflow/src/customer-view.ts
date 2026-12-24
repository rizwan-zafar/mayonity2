import { leadflowDb } from "./db";
import { getLeadForBusiness } from "./lead-service";
import { getCustomerLeadIds } from "./visitor";

export function isCustomerVisibleMessage(message: { direction: string; status: string }) {
  if (message.direction === "inbound") return true;
  return message.direction === "outbound" && message.status === "sent";
}

export async function getFirmPublicFacts(businessId: string) {
  const items = await leadflowDb.knowledgeItem.findMany({
    where: { businessId, active: true, type: { in: ["hours", "location", "profile"] } },
    orderBy: { type: "asc" },
  });
  const byType = Object.fromEntries(items.map((item) => [item.type, item.content]));
  return {
    hours: byType.hours || "Monday to Friday, 9:00am to 5:00pm Australia/Sydney.",
    location: byType.location || "Sydney, Australia.",
    profile:
      byType.profile ||
      "Harbour & Co Bookkeeping helps Australian small businesses with bookkeeping, BAS, payroll, and annual returns.",
  };
}

async function visitorConversationIds(businessId: string) {
  const cookieIds = await getCustomerLeadIds();
  const websiteLeads = await leadflowDb.lead.findMany({
    where: {
      businessId,
      messages: {
        some: {
          direction: "inbound",
          providerMessageId: { startsWith: "website-" },
        },
      },
    },
    select: { id: true },
  });
  return [...new Set([...cookieIds, ...websiteLeads.map((lead) => lead.id)])];
}

export async function listCustomerConversations(businessId: string) {
  const ids = await visitorConversationIds(businessId);
  if (!ids.length) return [];

  const leads = await leadflowDb.lead.findMany({
    where: { businessId, id: { in: ids } },
    orderBy: { updatedAt: "desc" },
    take: 40,
    include: {
      messages: { orderBy: { createdAt: "desc" }, take: 12 },
    },
  });

  return leads.map((lead) => {
    const visible = lead.messages.filter(isCustomerVisibleMessage);
    const last = visible[0];
    const waiting = !visible.some((message) => message.direction === "outbound" && message.status === "sent");
    return {
      id: lead.id,
      name: lead.name,
      email: lead.email,
      preview: last?.content || "Enquiry received",
      waiting,
      updatedAt: lead.updatedAt.toISOString(),
    };
  });
}

export async function getCustomerThread(businessId: string, leadId: string) {
  const lead = await getLeadForBusiness(businessId, leadId);
  if (!lead) return null;
  const messages = lead.messages.filter(isCustomerVisibleMessage).map((message) => ({
    id: message.id,
    direction: message.direction,
    content: message.content,
    createdAt: message.createdAt.toISOString(),
  }));
  const last = messages[messages.length - 1];
  return {
    id: lead.id,
    name: lead.name,
    email: lead.email,
    optedOut: lead.optedOut,
    waitingForReply: !last || last.direction === "inbound",
    messages,
  };
}
