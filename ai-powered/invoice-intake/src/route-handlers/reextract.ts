import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { reExtractInvoice } from "../invoice-service";

export async function POST(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const result = await reExtractInvoice(id);
  if (result.error === "not_found") {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? "Could not read this document. Check AI settings or enter fields manually." },
      { status: 422 },
    );
  }
  return NextResponse.json({ ok: true });
}