import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { rateLimit } from "../rate-limit";
import { detectMime } from "../files";
import { processUpload } from "../invoice-service";

export async function POST(req: Request) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`upload:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many uploads. Try again shortly." }, { status: 429 });
  }

  const form = await req.formData();
  const files = form.getAll("files");
  const ids: string[] = [];

  for (const entry of files) {
    if (!(entry instanceof File)) continue;
    const buf = Buffer.from(await entry.arrayBuffer());
    const mime = detectMime(buf);
    if (!mime) {
      return NextResponse.json(
        { error: `We could not accept "${entry.name}". Use PDF, JPG, or PNG.` },
        { status: 400 },
      );
    }
    try {
      const id = await processUpload(buf, mime, entry.name);
      ids.push(id);
    } catch (e) {
      const msg = e instanceof Error && e.message === "FILE_TOO_LARGE"
        ? "Each file must be 10 MB or less."
        : "Upload failed.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  }

  if (!ids.length) {
    return NextResponse.json({ error: "No files received." }, { status: 400 });
  }

  return NextResponse.json({ ids });
}