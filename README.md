# BigTree UAE B2B Portal

Lead-generation site for BigTree Group's UAE commercial interiors business (https://bigtree.ae).
See `CLAUDE.md` for the full brief.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript strict ·
Tailwind CSS 4 · Zod · Vitest · ESLint · Prettier. Node.js 24 LTS (`.nvmrc`).

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

## Checks

```bash
npm run check          # lint + typecheck + tests + format check
npm run build          # production build
```

## Environment and indexing

`SITE_ENV=production` is the only setting that allows search indexing. Any other value
(or none) produces `noindex` meta tags and an `X-Robots-Tag: noindex` header on every
response. Pages are prerendered, so set it **at build time**.

Canonical URLs always point to `https://bigtree.ae`, whatever host serves the page.

## SEO and AI discovery files

- `src/app/robots.txt` — static; allows crawling, blocks `/admin/` and `/api/`, references the sitemap.
- `src/app/sitemap.ts` — generates `/sitemap.xml` from the page registry in `src/config/pages.ts`.
  Register a page there (path, title, meta description) when it ships with real content.
- `public/llms.txt` — static summary for AI assistants (llmstxt.org format). Update it when
  pages ship; tests fail if its contact details drift from `src/config/site.ts` or it links to
  an unregistered page.

## Business data placeholders

Unconfirmed contact details live in `src/config/site.ts` as `null` and render as a visible
"Placeholder" marker. Replace them only with values confirmed by BigTree.

## Health check

`GET /api/health/` → `{"status":"ok"}` (never cached).
