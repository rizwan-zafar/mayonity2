import { leadflowDb } from "./db";

export async function logAudit(opts: {
  businessId: string;
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  detail?: string | null;
}) {
  await leadflowDb.auditLog.create({
    data: {
      businessId: opts.businessId,
      actorId: opts.actorId ?? "demo-owner",
      action: opts.action,
      entityType: opts.entityType,
      entityId: opts.entityId ?? null,
      detail: opts.detail ?? null,
    },
  });
}
