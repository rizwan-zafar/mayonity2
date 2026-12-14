import { z } from "zod";

export const lineItemSchema = z.object({
  description: z.string().nullable(),
  quantity: z.number().nullable(),
  unit_price: z.number().nullable(),
  amount: z.number().nullable(),
});

export const extractionSchema = z.object({
  supplier_name: z.string().nullable(),
  supplier_abn: z.string().nullable(),
  invoice_number: z.string().nullable(),
  invoice_date: z.string().nullable(),
  due_date: z.string().nullable(),
  currency: z.string().nullable(),
  line_items: z.array(lineItemSchema),
  subtotal: z.number().nullable(),
  gst_amount: z.number().nullable(),
  total: z.number().nullable(),
  notes: z.string().nullable(),
  field_confidence: z.record(z.string(), z.number().min(0).max(1)),
});

export type ExtractionResult = z.infer<typeof extractionSchema>;

export const invoicePatchSchema = z.object({
  supplierName: z.string().nullable().optional(),
  supplierAbn: z.string().nullable().optional(),
  invoiceNumber: z.string().nullable().optional(),
  invoiceDate: z.string().nullable().optional(),
  dueDate: z.string().nullable().optional(),
  currency: z.string().nullable().optional(),
  lineItems: z.array(lineItemSchema).optional(),
  subtotal: z.number().nullable().optional(),
  gstAmount: z.number().nullable().optional(),
  total: z.number().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export type IntakeFlag = {
  id: string;
  code: string;
  severity: "warn" | "error";
  message: string;
  open: boolean;
};