// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://leprofpresskit.netlify.app',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    })
  ],
});
