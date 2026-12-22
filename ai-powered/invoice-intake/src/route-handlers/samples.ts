import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { sampleFilePath } from "../sample-fixtures";

const MIME: Record<string, string> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
};

/** Public download of the bundled fictional sample invoices (fixed whitelist of names). */
export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const file = sampleFilePath(name);
  if (!file) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const buf = await readFile(file).catch(() => null);
  if (!buf) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return new NextResponse(buf, {
    headers: {
      "Content-Type": MIME[name.split(".").pop() ?? ""] ?? "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name}"`,
    },
  });
}
