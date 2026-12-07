# blackwellhw

The public-facing website for Blackwell Computer Hardware and its associated research endeavors.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.
Pull requests run the same build (plus `npm audit`) without deploying.

Live at: https://blackwellhw.github.io/blackwellhw/

## Local development

Requires Node.js 22.23.4 or newer (see `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321/blackwellhw/
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per page; the file path is the URL |
| `src/layouts/Base.astro` | Shared header, nav, footer and `<head>` |
| `src/content/research/` | Research posts as Markdown |
| `src/styles/global.css` | Site-wide styles (light and dark) |
| `public/` | Files copied as-is (favicon, later `CNAME`, images) |

Internal links go through `url()` from `src/lib/url.ts`, so they keep working when the
base path changes.

## Adding a research post

Create `src/content/research/<slug>.md`:

```markdown
---
title: Post title
description: One-sentence summary for listings and search results.
pubDate: 2026-12-07
draft: false
---

Body in Markdown.
```

Posts with `draft: true` appear in `npm run dev` but are left out of the published site.

## Custom domain

1. Add `public/CNAME` containing the domain (e.g. `blackwellhw.com`).
2. In `.github/workflows/deploy.yml`, set `SITE_URL` to `https://<domain>` and `BASE_PATH` to `/`.
3. Point DNS at GitHub Pages and set the domain under the repo's Settings → Pages.
