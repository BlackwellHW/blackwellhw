// @ts-check
import { defineConfig } from 'astro/config';

// The site is served from GitHub Pages at https://blackwellhw.github.io/blackwellhw/
// until a custom domain is set up. When one is, set SITE_URL to it and BASE_PATH to "/"
// (in .github/workflows/deploy.yml) and add public/CNAME.
const site = process.env.SITE_URL ?? 'https://blackwellhw.github.io';
const base = process.env.BASE_PATH ?? '/blackwellhw';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});
