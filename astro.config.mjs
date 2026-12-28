// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://albertleonardii.vercel.app',
  // Its own port, so it never shares localhost:4321 (and that origin's cache
  // and storage) with other Astro projects running on the default.
  server: { port: 4380 },
  devToolbar: { enabled: false },
  // Fetch a page as soon as its link is pointed at, so page changes start at once.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
