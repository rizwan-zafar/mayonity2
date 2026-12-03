import sharp from "sharp";

const MAX_WIDTH = 1600;
const WEBP_QUALITY = 82;

/**
 * Resize raster uploads to WebP (max 1600px wide). SVG/GIF pass through unchanged.
 *
 * @param {Buffer} buffer
 * @param {string} mime
 * @returns {Promise<{ buffer: Buffer; ext: string }>}
 */
export async function processUploadImage(buffer, mime) {
  if (mime === "image/svg+xml" || mime === "image/gif") {
    const ext = mime === "image/svg+xml" ? "svg" : "gif";
    return { buffer, ext };
  }

  const webp = await sharp(buffer)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toBuffer();

  return { buffer: webp, ext: "webp" };
}