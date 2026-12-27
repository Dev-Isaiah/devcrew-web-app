---
name: get-found-on-google
description: 'Help Google find and show your pages. Say "SEO", "why isn''t my site on Google", "sitemap". Use automatically before launch, or when the site gets no search traffic. Start this skill first when a request matches.'
---

# Get found on Google

For public pages only. Project rules win: use the framework's own titles, sitemap and robots; ask before adding an SEO package. First read `../ask-the-crew/references/plain-talk.md` and the project state; update it after. Before writing page words, read `sound-human.md` and `web-page-copy.md` there; do the read-back pass.

Expect months. Copy the steps as a checklist and tick them off, in order.

1. **Indexed?** Search `site:domain`: key pages in; app, admin and test pages out. Owner verifies Search Console, then Bing. Previews: password or `noindex`. After every launch, check live pages lack `noindex`.
2. **Addresses**
   - Sitemap: built on deploy, submitted, main working addresses only, real `lastmod` or none, full URL in robots.txt.
   - robots.txt: block own search results, never real pages, JS or CSS. It's public: private pages need login. To keep a page out, allow crawling and send `noindex`; blocked pages can still show. Check Search Console after each change; a typo can hide the site.
   - One address per page: 301/308, no chains or loops. One canonical per page, only a hint, for duplicates visitors need. HSTS: `add-security-headers`.
   - Don't rename working paths for keywords. Folders beat subdomains. Key pages within about 4 clicks; plain links for list pages; limit filter addresses.
3. **Key pages**
   - Unique title and phrase: phrase first, brand last, up to about 65 characters. True description with the phrase, 155 to 160. One h1.
   - Real `<a href>` with descriptive words. `rel="ugc"` for comments, `sponsored` (or `nofollow`) for ads, affiliates and paid placements; never `nofollow` your own pages.
   - Images: true alt, compressed, sized. Original, current words; no stuffing or city-swap copies.
4. **Rendering.** Server-rendered or static; key words present without click, scroll or iframe. Test with URL Inspection. No bot-only version.
5. **Speed, phones.** Phone layout and `check-page-speed` (Performance Engineer fixes): LCP 2.5 s, INP 200 ms, CLS 0.1, real visitors. https, under 3 trackers. No full-screen popup on arrival, except legal checks; use a small banner.
6. **Structured data.** JSON-LD, most specific type on Google's current list, real prices, not `FAQPage`. Pass the Rich Results Test. Never mark up fake reviews or hidden content (penalties, FTC rules).
7. **Pages that answer searches**
   - List 10 to 20 pre-purchase questions in customers' words (`talk-to-users`, support, competitors, "People also ask"). Pick 3 to 5 you can answer better.
   - Search each on a phone; match the kind of page shown. One question per page; merge rivals or link narrow to main. Cover what readers ask next, on topic.
   - Show author bio, first-hand experience, sources, dates, ad disclosures. Never buy links for ranking (link spam) or mass-produce AI pages.
   - Check Search Console monthly against last year; keep a dated change list.

**Output:** fill `references/search-check.md`, save in `docs/marketing/`, ticket the fixes. Repeat twice a year and after redesigns.

**Open:** `references/moves-and-languages.md` before changing addresses, domain, host, framework or languages. `references/more-search-help.md` for lost visits, phrases, local, video, mentions.

**Theirs:** approving claims, choosing topics.

**Next:** visits but no sign-ups: `check-usability`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
