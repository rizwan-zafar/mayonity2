import { leadflowDb } from "./db";

export const TEMPLATE_FIRM = {
  name: "Harbour & Co Bookkeeping",
  timezone: "Australia/Sydney",
  contactEmail: "hello@harbourco.example",
  contactPhone: "02 8000 1400",
  website: "https://harbourco.example",
  notifyEmail: "owner@harbourco.example",
};

const KNOWLEDGE: { type: string; title: string; content: string }[] = [
  {
    type: "profile",
    title: "Business profile",
    content:
      "Harbour & Co Bookkeeping is a small Sydney firm helping Australian small businesses with bookkeeping, BAS, payroll, and annual returns. We reply to new enquiries during business hours.",
  },
  {
    type: "hours",
    title: "Business hours",
    content: "Monday to Friday, 9:00am to 5:00pm Australia/Sydney. Closed on NSW public holidays.",
  },
  {
    type: "location",
    title: "Location and service area",
    content: "Level 4, 120 Pitt Street, Sydney NSW 2000. We work with clients across Australia by video and secure portal.",
  },
  {
    type: "service",
    title: "Bookkeeping",
    content: "Monthly bookkeeping, bank reconciliations, and Xero file tidy-ups for small businesses.",
  },
  {
    type: "service",
    title: "BAS and GST",
    content: "Quarterly BAS preparation and lodgement support. We do not lodge until the client has reviewed the figures.",
  },
  {
    type: "service",
    title: "Payroll",
    content: "Payroll processing, STP reporting, and leave records for teams of up to 40 staff.",
  },
  {
    type: "service",
    title: "Business tax return",
    content:
      "Annual business and company tax return preparation. A team member reviews every return. Automated replies never give tax advice.",
  },
  {
    type: "faq",
    title: "How do I become a client?",
    content:
      "Send an enquiry with your name, business type, and the help you need. We book a short discovery call before any engagement starts.",
  },
  {
    type: "faq",
    title: "Do you work with new businesses?",
    content: "Yes. We help new companies set up bookkeeping, GST registration questions for the team to review, and payroll basics.",
  },
  {
    type: "faq",
    title: "What software do you use?",
    content: "We work mainly in Xero. We can also tidy MYOB files during onboarding.",
  },
  {
    type: "pricing",
    title: "Pricing guidance",
    content:
      "Fees depend on transaction volume and services. We do not publish fixed prices. A team member provides a written quote after a discovery call.",
  },
  {
    type: "escalation",
    title: "Escalation rules",
    content:
      "Hand off to a person for quotes, complaints, urgent ATO matters, requests to speak with someone, or any tax, legal, or financial advice.",
  },
  {
    type: "prohibited",
    title: "Prohibited response topics",
    content:
      "Do not give tax, accounting, legal, or financial advice. Do not invent prices, deadlines, refunds, or eligibility. Do not promise lodgement dates.",
  },
];

const SAMPLE_LEADS: {
  name: string;
  email: string;
  phone?: string;
  source: string;
  status: string;
  serviceInterest: string;
  category: string;
  urgency: string;
  summary: string;
  inbound: string;
  draft?: string;
}[] = [
  {
    name: "Mia Chen",
    email: "mia.chen@example.com",
    phone: "0412 000 111",
    source: "website",
    status: "needs_human_review",
    serviceInterest: "Business tax return",
    category: "new_enquiry",
    urgency: "medium",
    summary: "Needs help with a business tax return and asked to be contacted.",
    inbound: "I need help with my business tax return. Can someone contact me?",
    draft:
      "Thank you for contacting Harbour & Co Bookkeeping. We would be happy to have our team review your enquiry. Could you let us know whether you are a new or existing client? A team member will follow up with you.",
  },
  {
    name: "Owen Blake",
    email: "owen.blake@example.com",
    source: "email",
    status: "awaiting_customer",
    serviceInterest: "BAS and GST",
    category: "existing_process",
    urgency: "low",
    summary: "Asked how BAS lodgement works with the firm.",
    inbound: "Hi, can you explain how you handle quarterly BAS for a small cafe?",
    draft:
      "Thank you for contacting Harbour & Co Bookkeeping. We prepare quarterly BAS figures for client review before lodgement. Are you already using Xero? A team member will follow up with you.",
  },
  {
    name: "Priya Shah",
    email: "priya.shah@example.com",
    source: "website",
    status: "qualified",
    serviceInterest: "Bookkeeping",
    category: "new_enquiry",
    urgency: "medium",
    summary: "New ecommerce business looking for monthly bookkeeping.",
    inbound: "We just launched an online store and need monthly bookkeeping in Xero.",
  },
];

export async function ensureTemplateBusiness() {
  const existing = await leadflowDb.business.findFirst({
    where: { isTemplate: true },
    include: { knowledge: true, users: true, leads: true },
  });
  if (existing && existing.knowledge.length > 0) return existing;

  if (existing) {
    await leadflowDb.business.delete({ where: { id: existing.id } });
  }

  const business = await leadflowDb.business.create({
    data: {
      isTemplate: true,
      name: TEMPLATE_FIRM.name,
      timezone: TEMPLATE_FIRM.timezone,
      contactEmail: TEMPLATE_FIRM.contactEmail,
      contactPhone: TEMPLATE_FIRM.contactPhone,
      website: TEMPLATE_FIRM.website,
      notifyEmail: TEMPLATE_FIRM.notifyEmail,
      replyMode: "approval",
      followupDelayMinutes: 2,
      followupMaxAttempts: 2,
    },
  });

  await leadflowDb.user.create({
    data: {
      businessId: business.id,
      email: "alex.harbour@harbourco.example",
      name: "Alex Harbour",
      role: "owner",
    },
  });

  await leadflowDb.knowledgeItem.createMany({
    data: KNOWLEDGE.map((item) => ({ ...item, businessId: business.id })),
  });

  await leadflowDb.integration.create({
    data: {
      businessId: business.id,
      provider: "demo_mailbox",
      credentialReference: "simulated",
      status: "demo",
    },
  });

  const owner = await leadflowDb.user.findFirst({ where: { businessId: business.id } });

  for (const sample of SAMPLE_LEADS) {
    const lead = await leadflowDb.lead.create({
      data: {
        businessId: business.id,
        name: sample.name,
        email: sample.email,
        phone: sample.phone,
        source: sample.source,
        status: sample.status,
        assignedUserId: owner?.id,
        serviceInterest: sample.serviceInterest,
        category: sample.category,
        urgency: sample.urgency,
        summary: sample.summary,
        lastCustomerAt: new Date(),
        automationPaused: sample.status === "needs_human_review",
      },
    });
    const conversation = await leadflowDb.conversation.create({
      data: {
        businessId: business.id,
        leadId: lead.id,
        channel: sample.source,
        subject: sample.source === "email" ? "BAS question" : "Website enquiry",
      },
    });
    await leadflowDb.message.create({
      data: {
        businessId: business.id,
        conversationId: conversation.id,
        leadId: lead.id,
        direction: "inbound",
        channel: sample.source,
        subject: conversation.subject,
        content: sample.inbound,
        status: "received",
        providerMessageId: `seed-${lead.id}-in`,
      },
    });
    if (sample.draft) {
      await leadflowDb.message.create({
        data: {
          businessId: business.id,
          conversationId: conversation.id,
          leadId: lead.id,
          direction: "outbound",
          channel: sample.source,
          subject: `Re: ${conversation.subject}`,
          content: sample.draft,
          status: sample.status === "awaiting_customer" ? "sent" : "pending_approval",
          sentAt: sample.status === "awaiting_customer" ? new Date() : null,
          providerMessageId: `seed-${lead.id}-out`,
        },
      });
    }
  }

  return leadflowDb.business.findFirstOrThrow({
    where: { id: business.id },
    include: { knowledge: true, users: true, leads: true },
  });
}
