import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

// Wider than any image slot on the site at 2x pixel density.
const MAX_WIDTH = 2560;

/**
 * Returns the URL of an optimized copy of an image imported from src/assets/:
 * downscaled to MAX_WIDTH (aspect ratio preserved, never upscaled) and
 * converted to WebP (transparency preserved).
 *
 * Used with a plain <img src={...}> rather than Astro's <Image> component on
 * purpose: <Image> adds width/height attributes, which would change the
 * hand-tuned layouts on the project pages.
 *
 * Don't read properties of `src` here (src.width, src.format, ...): Astro
 * treats any property access as "the original file is used" and then ships
 * the full-size original alongside the optimized copy. getImage() reads them
 * without that side effect, and Astro's sharp service never upscales.
 */
export async function optimizedImage(src: ImageMetadata): Promise<string> {
  const image = await getImage({ src, width: MAX_WIDTH, format: 'webp', quality: 85 });
  return image.src;
}
