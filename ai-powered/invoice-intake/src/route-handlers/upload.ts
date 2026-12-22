import { NextResponse } from "next/server";
import { requireIntakeSession } from "../auth";
import { rateLimit } from "../rate-limit";
import { detectMime } from "../files";
import { DemoLimitError, processUpload } from "../invoice-service";
import { DEMO_LIMIT_MESSAGE, clientIp } from "../demo-limits";
import { getVisitorId } from "../visitor";

export async function POST(req: Request) {
  const session = await requireIntakeSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const sessionId = await getVisitorId();
  if (!sessionId) {
    return NextResponse.json({ error: "Please reload the page and try again." }, { status: 400 });
  }
  const ip = clientIp(req);
  if (!rateLimit(`upload:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many uploads. Try again shortly." }, { status: 429 });
  }

  const form = await req.formData();
  const files = form.getAll("files");
  const ids: string[] = [];

  for (const entry of files) {
    if (!(entry instanceof File)) continue;
    const file = entry;
    const buf = Buffer.from(await file.arrayBuffer());
    const mime = detectMime(buf);
    if (!mime) {
      return NextResponse.json(
        { error: `We could not accept "${file.name}". Use PDF, JPG, or PNG.` },
        { status: 400 },
      );
    }
    try {
      const id = await processUpload(buf, mime, file.name, { sessionId, ip });
      ids.push(id);
    } catch (e) {
      if (e instanceof DemoLimitError) {
        return NextResponse.json({ error: DEMO_LIMIT_MESSAGE, code: "DEMO_LIMIT" }, { status: 429 });
      }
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