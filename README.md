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

## Deployment

Pushes to `main` build and publish to the Cloudflare Pages project `chairmark`
(account `jp.lab.diamond@gmail.com`, ID `7969ecaa0a1b9bacae1861547c2ec3fe`).

Required repo secret:

| Secret | Value |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token, permission `Account > Cloudflare Pages > Edit` |

The Pages project must exist before the first run: Cloudflare dashboard > Workers & Pages >
Create > Pages > Direct Upload > name it `chairmark`. After that every push deploys.

**Alternative:** this account's Cloudflare Pages GitHub App already has All-repositories access, so
Pages Git integration also works (build command `npm run build`, output directory `dist`). If you
use that route, delete `.github/workflows/deploy.yml` so the site is not deployed twice.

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
