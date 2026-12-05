/**
 * Search-engine visibility switch.
 *
 * The site is currently served from a temporary *.workers.dev host that will be
 * replaced by a custom domain. Indexing it now would mean a redirect-and-canonical
 * migration later, so every page is served `noindex` until the real domain is live.
 *
 * To go live for search, do all three at once:
 *   1. set NOINDEX to false here
 *   2. set `site` in astro.config.mjs to the real origin
 *   3. restore the Sitemap line in public/robots.txt
 *
 * robots.txt deliberately allows crawling: a crawler has to fetch the page to see
 * the noindex tag, so blocking it in robots.txt would defeat the purpose.
 */
export const NOINDEX = true;
