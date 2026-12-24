import { NextResponse } from "next/server";
import { requireVisitorBusiness } from "../sandbox";
import { processDueFollowups } from "../followup-service";

export async function POST() {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const results = await processDueFollowups(session.business.id);
  return NextResponse.json({ ok: true, results });
}
