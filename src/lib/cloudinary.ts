/**
 * Cloudinary CDN URL Builder
 * Builds responsive image URLs with transformations
 */

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "";

export interface CloudinaryOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "crop" | "scale" | "pad";
  gravity?: "auto" | "face" | "center";
  quality?: "auto" | number;
  format?: "auto" | "webp" | "avif" | "png" | "jpg";
  dpr?: number;
}

export function buildUrl(
  src: string,
  options: CloudinaryOptions = {},
): string {
  if (!CLOUD_NAME) return src;

  const {
    width,
    height,
    crop = "fill",
    gravity = "auto",
    quality = "auto",
    format = "auto",
    dpr,
  } = options;

  const transforms: string[] = [];

  if (width || height) {
    const dims = [width ? `w_${width}` : "", height ? `h_${height}` : ""]
      .filter(Boolean)
      .join(",");
    transforms.push(`c_${crop},g_${gravity},${dims}`);
  }

  transforms.push(`q_${quality}`);
  transforms.push(`f_${format}`);

  if (dpr && dpr > 1) {
    transforms.push(`dpr_${dpr}`);
  }

  const transformStr = transforms.join("/");
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformStr}/${src}`;
}

export function buildResponsiveSizes(
  src: string,
  widths: number[] = [400, 800, 1200, 1600],
  options: Omit<CloudinaryOptions, "width"> = {},
): string {
  return widths
    .map((w) => `${buildUrl(src, { ...options, width: w })} ${w}w`)
    .join(", ");
}

export function getCloudName(): string {
  return CLOUD_NAME;
}
