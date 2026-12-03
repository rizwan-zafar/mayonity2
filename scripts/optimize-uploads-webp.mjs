import { readdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_WIDTH = 1600;
const EXT_PASS = new Set([".webp", ".svg", ".gif"]);

async function optimizeFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (EXT_PASS.has(ext)) return { skipped: true };

  const buf = await readFile(filePath);
  const webp = await sharp(buf)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const out = filePath.replace(/\.[^.]+$/, ".webp");
  await writeFile(out, webp);
  if (out !== filePath) await unlink(filePath).catch(() => {});
  return { skipped: false, out };
}

async function main() {
  let entries;
  try {
    entries = await readdir(UPLOADS_DIR);
  } catch {
    console.log("No public/uploads directory — nothing to convert.");
    return;
  }

  let converted = 0;
  for (const name of entries) {
    const filePath = path.join(UPLOADS_DIR, name);
    const ext = path.extname(name).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const result = await optimizeFile(filePath);
    if (!result.skipped) converted += 1;
  }
  console.log(`Converted ${converted} upload file(s) to WebP.`);

  const logoPng = path.join(process.cwd(), "public", "images", "brand", "mayonity-logo.png");
  try {
    const logoBuf = await readFile(logoPng);
    const webpPath = path.join(process.cwd(), "public", "images", "brand", "mayonity-logo.webp");
    await sharp(logoBuf)
      .resize({ width: 512, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(webpPath);
    console.log("Wrote public/images/brand/mayonity-logo.webp");
  } catch (e) {
    console.warn("Logo WebP skipped:", e.message);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});