import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { intakeDb } from "../db";
import { readStoredFile } from "../files";
import { getVisitorId } from "../visitor";

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await ctx.params;
  const sessionId = await getVisitorId();
  // A file is only served to a visitor who has an invoice of their own that uses it.
  const owned = sessionId
    ? await intakeDb.intakeInvoice.findFirst({ where: { fileId: id, sessionId }, include: { file: true } })
    : null;
  const file = owned?.file;
  if (!file || file.deletedAt) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const buf = await readStoredFile(file.storagePath);
  return new NextResponse(buf, {
    headers: {
      "Content-Type": file.mimeType,
      "Content-Disposition": `inline; filename="${encodeURIComponent(file.originalName)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}