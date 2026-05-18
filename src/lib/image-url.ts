/**
 * Unsplash CDN: always request a bounded width so responses stay small. Huge
 * originals break Next’s image optimizer on some machines (timeouts / empty responses).
 */
const DEFAULT_W = 1920;
const DEFAULT_Q = 85;

export function unsplashPhoto(
  photoPath: string,
  width = DEFAULT_W,
  quality = DEFAULT_Q,
  height?: number,
) {
  const path = photoPath.startsWith("photo-") ? photoPath : `photo-${photoPath}`;
  const q = Math.min(100, Math.max(60, quality));
  const h = height != null ? `&h=${height}` : "";
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${width}${h}&q=${q}`;
}
