# Moving pages, redesigns and other languages

## Before a move or redesign

1. **List every old address.** Combine: the sitemap, a crawl of the site, Search Console's pages and links reports, and your server logs. Include PDFs and other files.
2. **Map old to new in a sheet.** One row per page that moves. Use a pattern row for whole folders (`/blog/*` to `/articles/*`). For deleted pages, point to the closest real replacement or the parent page, not all to the homepage.
3. **Test on the new setup before switching:** the redirects, robots.txt, sitemap and server settings all came across. Some hosts turn permanent redirects into temporary ones.

## At launch

- Every old address gets a **permanent (301 or 308) redirect** to its new one, live on day one.
- Update your own links to point straight at the new addresses. Ask the sites that send you the most visits to update theirs.
- Submit the new sitemap. Keep the old one up for a while so Google finds the redirects faster.
- **Domain or subdomain change:** verify both in Search Console, then use its Change of Address tool on the old site. Not needed for http to https or www changes.
- Keep the redirects at least 1 year (Google's advice); for visitors, keep them for good.

## After launch

- Watch Search Console and server logs for 404s, 500s and temporary (302) redirects. Fix each with a permanent redirect.
- Expect a dip. Most sites recover within 60 to 90 days; very large sites can take longer.
- Big sites can move in stages, one section or domain at a time, to limit the risk.

## Other languages or countries

Only worth it if keyword research shows real searches in that market and you can serve those customers (shipping, currency, support).

- **Each language gets its own address.** Easiest: folders on your main domain (`/es/`, `/en-gb/`). Country domains (`.de`) are clearest but cost more to run and must each earn their own links. Never a `?lang=es` parameter, and never different languages at the same address.
- **Translate everything**, including titles, descriptions and addresses (plain Latin letters, no accents), with a native speaker checking.
- **Don't auto-redirect by IP or browser language.** Google mostly crawls from the US and would only ever see one version. Show a small "View in Español?" banner and remember the choice.
- Link each page to its other-language versions with normal links.
- **hreflang:** on each page, list every language version including itself: `<link rel="alternate" hreflang="es-mx" href="https://yourdomain.com/es-mx/">`. Every version must link back, or Google ignores the pair. Language code always (`es`), country optional (`es-mx`). Add `hreflang="x-default"` for the fallback page. Point only at real, indexable pages (no redirects, noindex or errors). Big sites can list them in the sitemap instead.
