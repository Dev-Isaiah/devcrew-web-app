---
name: get-found-on-google
description: 'Help Google find and show your pages. Say "SEO", "why isn''t my site on Google", "sitemap". Use automatically before launch, or when the site gets no search traffic.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: growth-marketing-manager
---

# Get found on Google

> **In plain English:** Search engines are librarians. Before anyone can find your book, the librarian must know it exists (indexing), be able to read it (rendering), and understand what it's about (titles, headings, words). This skill checks all three for your public pages, fixes what's broken, then helps you write pages that answer what your customers type into search.
>
> **Use it when:** you have public pages (homepage, pricing, blog, help) and want people to find them.
> **You get:** a search check report (`references/search-check.md`): what passed, a fix list ranked by impact, and 3 to 5 page ideas matched to real searches.
> **Usually takes:** 1 to 3 hours for the check; fixes vary.
> **Phase:** Ship, Run

**Project rules win.** Use the framework's own way of setting titles, sitemaps and robots rules (for example Next.js `metadata` and `sitemap.ts`). Don't add an SEO package without asking.

**Project state:** Read the project state first, if the project has one. When done, update it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write any words for a page, open `../ask-the-crew/references/sound-human.md` and `../ask-the-crew/references/web-page-copy.md`. Do the read-back pass before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before launch, and after any redesign, domain move or framework change.
- When search is how you want people to find you.

Only public marketing and help pages need this. Logged-in app screens should stay out of search.
**Order of work:** what stops Google reading the site → phones → missing answers → getting mentioned. Being found is steady work and takes months; the one quick win is removing something that blocks it.

Visits dropped, choosing phrases, a local business, pictures and video: `references/more-search-help.md`.

## Workflow

```
Search progress:
- [ ] 1 Checked which pages are indexed and which shouldn't be
- [ ] 2 Checked sitemap, robots rules and one address per page
- [ ] 3 Checked each key page: title, description, heading, links, images
- [ ] 4 Checked the words are in the page without clicking (rendering)
- [ ] 5 Checked speed and phone layout
- [ ] 6 Added structured data only where true
- [ ] 7 Planned 3 to 5 pages that answer real searches
```

### 1. Indexed?

- Search `site:yourdomain.com`. Missing key pages = problem. App screens, test copies or admin pages showing = problem too.
- Set up **Google Search Console** (the owner verifies the domain; Claude can't do that step). Its page indexing report and URL Inspection tool show what Google sees and why pages are left out. Bing Webmaster Tools is the same for Bing.
- **Preview and staging copies must not be indexed:** password-protect them or send `noindex`. Why: indexed test copies compete with your real site, and can show half-built or test data to the public.
  - **The biggest trap goes the other way:** the test copy's `noindex` copied to the live site at launch. Right after every launch, check the live pages don't have it.

### 2. Sitemap, robots, one address per page

- **Sitemap** (`/sitemap.xml`) listing the public pages you care about, submitted in Search Console. Optional for tiny sites, but cheap.
  - List only the main address of each page that loads fine. Leave out redirects, error pages, `?ref=` or sort and filter versions.
  - Fill in `lastmod` only if it's the real last change date; leave it out otherwise.
  - Let the framework build it on every deploy, so it never goes stale.
  - Add `Sitemap: https://yourdomain.com/sitemap.xml` (full address) to robots.txt.
- **robots.txt:** doesn't block real pages, and **doesn't block JavaScript or CSS files** (Google needs them to render). Remember robots.txt is public and is not security: never rely on it to hide private pages; use login.
  - Lives at the root, all lowercase (`/robots.txt`). Each subdomain needs its own.
  - Google reads only `user-agent`, `allow`, `disallow` and `sitemap`. It ignores `crawl-delay` and `noindex` lines in robots.txt.
  - **Blocking a page in robots.txt does not keep it out of Google.** If other sites link to it, it can still show up, with no description. To keep a page out, let it be crawled and send `noindex`. A `noindex` on a blocked page is never seen.
  - Block your own site search results pages (`/search?q=`). Why: Google doesn't want search results inside its search results, and endless result pages waste its crawling.
  - One typo here can hide the whole site. Check it in Search Console after every change.
- **One address per page.** `http` vs `https`, `www` vs not, trailing slashes, upper vs lower case, `?ref=` tags: redirect duplicates to one version with a permanent redirect, or add a `rel="canonical"` link pointing to the main one.
  - A redirect is an order; canonical is only a hint Google may ignore. Prefer the redirect when visitors don't need the duplicate.
  - Google ignores conflicting canonicals: two on one page, or page A points to B while B points to A.
  - Permanent redirects are **301 or 308**. Temporary ones (302, 307) keep the old address in results. Avoid chains (A to B to C) and loops.
  - On https sites, also send the HSTS header so browsers never try `http` first (`add-security-headers` owns it).
- **Readable addresses:** `/pricing`, `/help/send-an-invoice`, not `/p?id=83`. Lowercase, words split with hyphens, short, few folders, no session IDs or tracking tags. Don't rename working addresses just to add keywords: the gain is tiny and the move costs rankings for a while.
- **Easy to reach:** every key page within about 4 clicks of the homepage. For page 2, 3 of a list, use plain links (Google no longer uses `rel="next"`). Don't let sort and filter buttons create thousands of addresses.
- **Prefer folders to subdomains:** `yourdomain.com/blog` over `blog.yourdomain.com`. Why: a subdomain may be treated as a separate site and not share the main site's standing. New endings like `.ai` or `.app` give no ranking help.

### 3. Each key page

| Item | Rule |
|---|---|
| Title tag | Unique per page; main phrase first, brand last; about 65 characters or fewer; written for humans. Two pages shouldn't target the same phrase. |
| Meta description | About 155 to 160 characters; true; a soft sell; includes the phrase. Not a ranking factor, but it can earn the click. Google may rewrite it. |
| One h1 | Says what the page is, complements the title. Headings in a sensible order for readers. |
| Links | Real `<a href="/path">` links with words that describe the target ("send an invoice", not "click here"). Not clickable `div`s, not `#` links. Every key page reachable by links from another page. Links in user comments get `rel="ugc"`; ad and affiliate links get `rel="sponsored"`. Never `nofollow` your own pages: it wastes their value. |
| Images | Descriptive `alt` text in quotes; descriptive file name (`blue-invoice-template.png`, not `img4137.png`); compressed; sized. |
| Words | Original, clear, up to date, answers the visitor's question. Write naturally with related words, not the same phrase over and over. Key words in the main content (inside `<main>`), not just the sidebar or footer. Length doesn't matter. |
| Unique | Each page has its own real content. Copies of one page with only the city name swapped count as thin pages. A page you can't give its own title probably shouldn't exist. |

Things Google says don't matter: the `meta keywords` tag, a minimum word count, keywords in the domain name.

### 4. Words without clicking (rendering)

- Search engines see best what's in the HTML from the server. **Server-rendered or static pages** are safest; a page that builds everything in the browser is slower to be read and can be missed.
- Words that only appear after a click (tabs, "read more", accordions loaded on click) or after scrolling may not be seen. Put important words in the page from the start.
- **Test the rendered page, not "view source":** Search Console URL Inspection or the Rich Results Test show what Google actually sees.
- Best setup for most apps: the server builds the top of the page, the browser fills in the rest (server-side rendering with hydration). Serving bots a different version (dynamic rendering) is a workaround, not a plan.
- If a click swaps the content but the address stays the same, Google sees only the first version. Anything that should be found gets its own address.
- Content inside an `iframe` may count as a different page, not yours.
- Check that the framework lets you set a title, description and canonical per page. Some static site templates don't out of the box.

### 5. Speed and phones

Google indexes the phone version. Check the phone layout and Core Web Vitals with `check-page-speed` (Performance Engineer owns the fixes). Big wins: compressed hero images, no layout jumps, less JavaScript on marketing pages.

- Google's "good" targets: LCP within 2.5 s, INP under 200 ms, CLS under 0.1, measured on real visitors.
- Speed is a small ranking factor. It breaks ties; it won't lift a weak page over a better answer.
- **No full-screen popups when someone arrives from search** (newsletter, app install, ads). Use a small banner instead. Legal checks like age gates are fine.
- Site on `https`. Three or more trackers and pixels is usually too many.

### 6. Structured data (only where true)

Add JSON-LD for things that are really on the page: `Organization`, `SoftwareApplication` (with real price), `BreadcrumbList`, `Article`. Skip `FAQPage`: Google stopped showing FAQ rich results on 2026-05-07. Check Google's list of supported types before adding any, since Google keeps retiring them. Use JSON-LD (Google's recommended format) and the most specific type that fits. Structured data doesn't raise rankings; it can earn richer results that get more clicks. Hidden values are only for context, like the rating scale (`bestRating: 5`). Test with the Rich Results Test. **Never mark up things not visible on the page** (fake ratings or reviews). Why: Google's structured data policies say ratings not by real users can bring a manual action, which removes your rich results, and fake reviews break FTC rules too.

### 7. Pages that answer searches

- List 10 to 20 questions customers ask before buying (from `talk-to-users`, support messages, competitors, "People also ask"). Note the words **they** use.
- Pick 3 to 5 where you have a real, better answer: "how to [job]", "[alternative] vs [you]", "[tool] for [audience]".
- One page per question; one question per page. Write it to fully answer it, with your product where it truly helps. If two pages chase the same search, they compete with each other: merge them, or have the narrower page link to the main one with the shared words ("invoice templates" linking to "invoices").
- Before writing, search the phrase on a phone and look at what's there. A page of guides means people want to learn; a page of prices means they want to buy. Make that kind of page. One good page covers all the close wordings.
- Cover what a reader expects next (a page on pricing also answers plans, limits, refunds), and link to your related pages for the rest.
- Stay on your site's topic. An off-topic post rarely ranks and blurs what the site is about.
- **Show who's behind it** (Google calls this experience, expertise, authority and trust): a real author name with a short bio page, first-hand experience, sources linked, dates shown and kept current, ads and affiliate deals disclosed, comments moderated.
- Links: get mentioned honestly (partners, directories, guest posts, tools you integrate with). Never buy links for ranking. Why: Google's spam policies treat bought links as link spam; a paid placement is fine only if the link carries `rel="sponsored"` or `rel="nofollow"`. Don't mass-produce pages with AI either: Google calls that scaled content abuse.
- Measure in Search Console monthly: pages getting impressions, clicks, and the searches they appear for. Expect months, not days.
- Keep a dated list of site changes (menu, addresses, new tool), and compare with **the same month last year**. Set up Bing Webmaster Tools too: it copies the check from Google in a minute.
- Go through `references/search-check.md` twice a year, and after every redesign.

## Moving pages, redesigns, other languages

Changing addresses, the domain, the host or the framework, or adding languages: follow `references/moves-and-languages.md`.

## Output

`references/search-check.md` saved in `docs/marketing/`. Fixes become tickets.

## Common mistakes

- **Test copies indexed**, or app screens in search.
- **robots.txt blocking CSS/JS**, or used to "hide" private pages, or blocking a page that also has `noindex`.
- **Redesign without redirects:** old addresses go to 404 and their rankings are lost.
- **Same title on every page.**
- **Important words only after a click.**
- **Clickable divs** instead of links.
- **Fake review stars** in structured data.
- **Buying links** or stuffing keywords.
- **Expecting results in a week.**

## Stays human

Claude checks, fixes code and drafts pages; people verify Search Console, approve claims, and choose which topics fit the business.

## Next step

Slow pages → `check-page-speed`. New pages getting visits but no sign-ups → `check-usability`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
