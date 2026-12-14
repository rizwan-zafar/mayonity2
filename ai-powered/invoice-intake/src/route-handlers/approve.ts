import { POST as statusPost } from "./status";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  return statusPost(req, { params: Promise.resolve({ id, action: "approve" }) });
}