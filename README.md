# Chairmark

Verified pricing for salon & med spa software. Astro static site, deployed to Cloudflare Pages.

The product is the price data: every figure is read from the vendor's own pricing page and
date-stamped. Nothing here is copied from a directory or a review site.

## Stack

- Astro 7, static output, no client-side JS
- Content collections for articles (`src/content/posts/*.md`)
- All pricing lives in one file: `src/data/platforms.json`

## Local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
```

## The quarterly re-verification loop

This is the operational core of the site. Do it every quarter, and after any vendor announcement.

1. Open each `source` URL in `src/data/platforms.json`.
2. Update any price that moved. Keep `standard` populated whenever a price is promotional.
3. Update `verifiedOn` at the top of the file to the date you did this.
4. Re-check the `caveats` — a vendor that starts publishing card rates needs that caveat removed.
5. Update the `verified` front-matter date on any article whose figures changed, and fix the figures
   inside it. Articles quote numbers inline, so they do not auto-update.
6. Commit, push to `main`, deployment runs itself.

`verifiedOn` renders in the masthead stamp, the footer and every table caption. If it is stale,
the whole site's claim is stale. This is the one maintenance task that cannot be skipped.

## Search visibility — currently OFF

`src/site.ts` exports `NOINDEX = true`, so every page is served
`<meta name="robots" content="noindex, nofollow">`. The site runs on a temporary
`*.workers.dev` host; indexing it would turn the eventual move to a real domain into
a redirect-and-canonical migration.

Turning it on is three edits, done together:

1. `src/site.ts` — `NOINDEX = false`
2. `astro.config.mjs` — `site` to the real origin (it is still a placeholder)
3. `public/robots.txt` — uncomment the `Sitemap:` line with the real host

Until then `site` is wrong on purpose and nothing depends on it being right.

## Deployment

Cloudflare **Workers Builds**, connected to this repo. Not Pages — the deploy command is
`npx wrangler deploy`, and `wrangler.jsonc` serves `./dist` as static assets.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Node version | pinned by `.nvmrc` (Astro 7 needs >= 22.23.4) |

There is no GitHub Actions workflow and no API-token secret; Cloudflare builds from the repo
directly. Pushing to `main` is what ships.

## Monetisation — not yet wired

No affiliate links are live. `/disclosure` is written and linked from every page, which is the
prerequisite for adding them. Programs to apply for, in priority order:

| Program | Terms as published | Route |
| --- | --- | --- |
| Boulevard | referral link programme (confirmed in use by third-party sites) | direct enquiry |
| Zenoti | technology/integration + referral partner | direct enquiry |
| Mangomint | not published | direct enquiry |
| GlossGenius | not published | direct enquiry |

Once a program is approved, add the link to the relevant `PlatformEntry` CTA — never to a price
cell, and never in a way that reorders a table.
