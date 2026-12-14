import { intakeDb } from "./db";

const ACTOR = "bookkeeper";

export async function logAudit(opts: {
  invoiceId?: string | null;
  action: string;
  field?: string | null;
  oldValue?: string | number | null;
  newValue?: string | number | null;
}) {
  await intakeDb.intakeAuditLog.create({
    data: {
      invoiceId: opts.invoiceId ?? null,
      actor: ACTOR,
      action: opts.action,
      field: opts.field ?? null,
      oldValue:
        opts.oldValue === null || opts.oldValue === undefined ? null : String(opts.oldValue),
      newValue:
        opts.newValue === null || opts.newValue === undefined ? null : String(opts.newValue),
    },
  });
}