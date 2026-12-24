import { NextResponse } from "next/server";
import { leadflowDb } from "../db";
import { requireVisitorBusiness } from "../sandbox";

export async function GET(req: Request) {
  const session = await requireVisitorBusiness();
  if (!session) return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  const url = new URL(req.url);
  const q = url.searchParams.get("q")?.trim() || "";
  const status = url.searchParams.get("status")?.trim() || "";
  const source = url.searchParams.get("source")?.trim() || "";

  const leads = await leadflowDb.lead.findMany({
    where: {
      businessId: session.business.id,
      ...(status ? { status } : {}),
      ...(source ? { source } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { email: { contains: q } },
              { summary: { contains: q } },
            ],
          }
        : {}),
    },
    orderBy: { updatedAt: "desc" },
    take: 100,
  });
  return NextResponse.json({ leads });
}
