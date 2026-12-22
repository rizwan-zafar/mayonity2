import Image from "next/image";

/**
 * Optimised site images (local /uploads and /public paths).
 * Remote URLs fall back to unoptimized next/image.
 *
 * @param {{
 *   src: string;
 *   alt: string;
 *   width?: number;
 *   height?: number;
 *   fill?: boolean;
 *   className?: string;
 *   sizes?: string;
 *   priority?: boolean;
 * }} props
 */
export function SiteImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = "",
  sizes,
  priority = false,
}) {
  if (!src?.trim()) return null;

  const remote = src.startsWith("http://") || src.startsWith("https://");
  // Uploads are pre-resized WebP; bypass optimizer so new files serve without a cache miss 404.
  const skipOptimizer = remote || src.startsWith("/uploads/");

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        priority={priority}
        unoptimized={skipOptimizer}
      />
    );
  }

  const w = width ?? 800;
  const h = height ?? 600;

  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      className={className}
      sizes={sizes ?? "(max-width: 768px) 100vw, 800px"}
      priority={priority}
      unoptimized={skipOptimizer}
    />
  );
}