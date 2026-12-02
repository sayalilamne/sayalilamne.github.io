import type { ImageMetadata } from 'astro';
import { optimizedImage } from './optimized-image';

// Every image in src/assets/research/, keyed by file name without extension.
// A slot id on the Research page resolves to the file of the same name, so
// adding an image there is all it takes to fill a frame.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/research/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const byId = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const id = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  byId.set(id, mod.default);
}

/** Optimized URL for a research image slot, or null if no file exists yet. */
export async function researchImage(id: string): Promise<string | null> {
  const src = byId.get(id);
  return src ? optimizedImage(src) : null;
}
