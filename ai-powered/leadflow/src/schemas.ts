import { z } from "zod";
import { LEAD_STATUSES } from "./statuses";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(8, "Please describe your enquiry.").max(4000),
  website: z.string().optional(), // honeypot
});

export const inboxSchema = z.object({
  fromName: z.string().trim().min(2).max(120),
  fromEmail: z.string().trim().email().max(180),
  subject: z.string().trim().min(2).max(200),
  body: z.string().trim().min(8).max(4000),
  providerMessageId: z.string().trim().max(120).optional(),
});

export const classificationSchema = z.object({
  category: z.string(),
  urgency: z.enum(["low", "medium", "high"]),
  service_interest: z.string(),
  summary: z.string(),
  missing_information: z.array(z.string()),
  confidence: z.number().min(0).max(1),
  escalation_required: z.boolean(),
  response_draft: z.string(),
});

export type ClassificationResult = z.infer<typeof classificationSchema>;

export const leadPatchSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  notes: z.string().max(4000).nullable().optional(),
  assignedUserId: z.string().nullable().optional(),
  automationPaused: z.boolean().optional(),
});

export const draftApproveSchema = z.object({
  messageId: z.string().min(1),
  content: z.string().trim().min(4).max(4000),
});

export const knowledgeItemSchema = z.object({
  id: z.string().optional(),
  type: z.string().min(1),
  title: z.string().trim().min(1).max(180),
  content: z.string().trim().min(1).max(4000),
  active: z.boolean().optional(),
});

export const settingsSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  timezone: z.string().trim().min(2).max(80).optional(),
  contactEmail: z.string().trim().email().nullable().optional(),
  contactPhone: z.string().trim().max(40).nullable().optional(),
  replyMode: z.enum(["approval", "auto_low_risk"]).optional(),
  followupDelayMinutes: z.number().int().min(1).max(10080).optional(),
  followupMaxAttempts: z.number().int().min(0).max(5).optional(),
  notifyEmail: z.string().trim().email().nullable().optional(),
  consentRequired: z.boolean().optional(),
  retentionDays: z.number().int().min(1).max(365).optional(),
});

export function parseClassificationJson(text: string): ClassificationResult | null {
  const trimmed = text.trim().replace(/^```json\s*/i, "").replace(/```$/i, "");
  try {
    const parsed = classificationSchema.safeParse(JSON.parse(trimmed));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
