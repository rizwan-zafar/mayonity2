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
    if (typeof entry === "string") continue;
    const file =
      entry instanceof File
        ? entry
        : entry instanceof Blob
          ? new File([entry], "upload", { type: entry.type })
          : null;
    if (!file) continue;
    const buf = Buffer.from(await file.arrayBuffer());
    const mime = detectMime(buf);
    if (!mime) {
      return NextResponse.json(
        { error: `We could not accept "${file.name}". Use PDF, JPG, or PNG.` },
        { status: 400 },
      );
    }
    try {
      const id = await processUpload(buf, mime, file.name);
      ids.push(id);
    } catch (e) {
      const code = e instanceof Error ? e.message : "";
      const msg =
        code === "FILE_TOO_LARGE"
          ? "Each file must be 10 MB or less."
          : code === "INVALID_TYPE"
            ? "This file type is not supported."
            : "Upload failed. If this keeps happening, try another PDF or PNG.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
  }

  if (!ids.length) {
    return NextResponse.json({ error: "No files received." }, { status: 400 });
  }

  return NextResponse.json({ ids });
}