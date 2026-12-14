import { createHash } from "node:crypto";
import { mkdir, writeFile, readFile, unlink } from "node:fs/promises";
import path from "node:path";

const MAX_BYTES = 10 * 1024 * 1024;

export function uploadRoot() {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "ai-powered/invoice-intake/data/uploads");
}

export function detectMime(buf: Buffer): string | null {
  if (buf.length >= 4 && buf.subarray(0, 4).toString() === "%PDF") {
    return "application/pdf";
  }
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return "image/png";
  }
  return null;
}

export function sha256(buf: Buffer) {
  return createHash("sha256").update(buf).digest("hex");
}

export async function saveUpload(buf: Buffer, mimeType: string, originalName: string) {
  if (buf.length > MAX_BYTES) {
    throw new Error("FILE_TOO_LARGE");
  }
  const detected = detectMime(buf);
  if (!detected || detected !== mimeType) {
    throw new Error("INVALID_TYPE");
  }
  const hash = sha256(buf);
  const ext =
    mimeType === "application/pdf" ? "pdf" : mimeType === "image/png" ? "png" : "jpg";
  const dir = uploadRoot();
  await mkdir(dir, { recursive: true });
  const filename = `${hash}.${ext}`;
  const storagePath = path.join(dir, filename);
  await writeFile(storagePath, buf);
  return { hash, storagePath, mimeType, sizeBytes: buf.length, originalName };
}

export async function readStoredFile(storagePath: string) {
  return readFile(storagePath);
}

export async function deleteStoredFile(storagePath: string) {
  try {
    await unlink(storagePath);
  } catch {
    /* already gone */
  }
}