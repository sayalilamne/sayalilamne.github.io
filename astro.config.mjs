// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Root user site (https://sayalilamne.github.io) — no `base` needed.
  site: 'https://sayalilamne.github.io',
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      // Some source renders are ~240 megapixels; lift sharp's default input cap.
      config: { limitInputPixels: false },
    },
  },
  vite: {
    plugins: [tailwindcss()]
  }
});