import { defineConfig } from 'astro/config';

// En GitHub Pages el sitio vive en https://tryhalls.github.io/DG-Portfolio/.
// El workflow define SITE_URL y BASE_PATH; en local se sirve desde la raíz.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
