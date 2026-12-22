import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { DemoLimitError, reExtractInvoice } from "../invoice-service";
import { DEMO_LIMIT_MESSAGE, clientIp } from "../demo-limits";
import { getVisitorId } from "../visitor";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await ctx.params;
  const sessionId = await getVisitorId();
  if (!sessionId) return NextResponse.json({ error: "Not found." }, { status: 404 });
  let result;
  try {
    result = await reExtractInvoice(id, { sessionId, ip: clientIp(req) });
  } catch (e) {
    if (e instanceof DemoLimitError) {
      return NextResponse.json({ error: DEMO_LIMIT_MESSAGE, code: "DEMO_LIMIT" }, { status: 429 });
    }
    throw e;
  }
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