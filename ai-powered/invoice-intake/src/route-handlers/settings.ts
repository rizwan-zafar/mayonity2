import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { intakeDb } from "../db";
import { getSettings } from "../settings";
import { logAudit } from "../audit";

export async function GET() {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const settings = await getSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(req: Request) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const data: Record<string, unknown> = {};
  const allowed = [
    "defaultAccountCode",
    "defaultTaxType",
    "gstRate",
    "confidenceThreshold",
    "csvPreset",
    "csvDateFormat",
    "csvColumnMap",
    "retentionDays",
  ] as const;
  for (const key of allowed) {
    if (body[key] !== undefined) data[key] = body[key];
  }
  if (typeof data.csvColumnMap === "object") {
    data.csvColumnMap = JSON.stringify(data.csvColumnMap);
  }
  await intakeDb.intakeSetting.update({ where: { id: 1 }, data });
  await logAudit({ action: "settings_update" });
  const settings = await getSettings();
  return NextResponse.json({ settings });
}