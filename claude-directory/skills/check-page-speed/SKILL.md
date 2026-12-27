---
name: check-page-speed
description: 'Measure how fast your pages feel. Say "why is this page slow", "is my site fast", "Lighthouse". Use when a page feels slow, before a launch, or after a big UI change. Start this skill first when a request matches.'
---

# Check page speed

Measure like a normal phone, fix the biggest cause, measure again. Project rules win. First read `../ask-the-crew/references/plain-talk.md` and the project state. Ask before adding any package.

**Targets** (p75 of real visits, mobile and desktop separately):

| | Good | Poor |
|---|---|---|
| LCP | <= 2.5 s | > 4 s |
| INP (lab: TBT) | <= 200 ms | > 500 ms |
| CLS | <= 0.1 | > 0.25 |

First-load JS: under ~200 KB compressed on mobile, counting each new library.

Copy the steps as a checklist and tick them off.

1. **Pick 3 to 5 pages,** most visited and money-making. Production build or preview, never the dev server. Mobile size, Slow 4G, CPU 4x slower (6x for cheap phones). Note empty or warm cache.
2. **Lab baseline:** run Lighthouse 3 times, use the middle run. Record LCP, TBT, CLS, score, JS size.
3. **Field data** is the truth: PageSpeed Insights (CrUX) or the app's `web-vitals`, p75 and slowest pages. None? Say so and offer to add it (new package, sends data out: ask). Field worse than lab: throttle harder until they match.
4. **Find causes:** Lighthouse diagnostics; Performance panel (tasks over 50 ms, layout shifts, hydration); Network panel (biggest files, request chains); bundle analyzer. Block each third-party domain and reload, throttled, cache off, to see its cost.
5. **Fix one cause at a time,** biggest first. Measure all three numbers after each; they trade off. Prefer removing work. Memoize only where the profiler shows waste. Review AI-made fixes. Check nothing broke, including loading and error states, dialog focus and screen-reader announcements.
6. **Measure again:** same page, conditions and 3 runs. Undo what didn't help. Never say "fixed" without an after number.
7. **Real cheap Android phone** (~$100), slow network: loads, scrolls, reacts to taps? Not done: say so.
8. **Report,** then suggest a guard: speed budget, CI failing when a key number is over ~10% worse, field data after release, a look during `checkup`.

Stop when key pages are good at p75 on mobile; check again later. Don't chase a score of 100, but look at the slowest 25% of visits.

## Fixes

**CLS:** size images, video, ads and iframes (`width`/`height` or `aspect-ratio`); skeletons or `min-height` for late content; never insert above what's on screen; reserve space for banners or overlay them; preload the main font, size-matched fallback.

**LCP**
- Hero: real `<img>`, `fetchpriority="high"`, preloaded, never lazy. Resize, compress, WebP/AVIF. Lazy-load below the fold.
- Swap heavy libraries for the platform. Split by route and bundles over 50 to 100 KB. Load heavy widgets on click or when visible.
- CSS early, `defer` scripts, preconnect, `font-display: swap`, Brotli.
- Batch or parallelize API calls. CDN cache with stale-while-revalidate.
- Slow server: time each step, fix the slowest, often a missing index. Host near users. Node: heavy work in worker threads, stream big files. Serverless: small package, lazy setup.
- Multi-page sites: Speculation Rules prerender the likely next page (Safari only prefetches); wrong guesses waste data.

**INP**
- Debounce typing (~300 ms); batch state updates; keep typed text in field state; virtualize long lists, loading ~10 more before the end.
- Break up long tasks (`scheduler.yield()`, else `setTimeout`); web worker for heavy compute and huge JSON, or page it.
- Layout reads before writes. Animate only `transform` and `opacity`. IntersectionObserver or passive scroll listeners. `content-visibility: auto` below the fold.
- Acknowledge taps within 100 ms; main content by ~1 s; progress for waits over 2 s, never 10 s without feedback; ignore repeat clicks while sending (`build-a-form`).
- Less JS for static parts. Budget for p90 users.

**Third parties,** in order: remove unused or duplicate; replace with lighter; `defer` (`async` only for standalone early scripts); lazy iframes; load on click behind a stand-in (chat, video) with a fallback contact link; load when idle, with a timeout; only on pages that need it. Next.js `Script`: `afterInteractive` analytics, `lazyOnload` chat, `beforeInteractive` only for must-run-first scripts like consent. Keep checkout bare. Skip extras on data saver or 2G. The page must work if the vendor is down. SPAs: send page views on route change. New vendors: size limit, review, domain allowlist.

**AI-written code:** look for nested loops over big lists, DOM lookups in loops, whole libraries for a few lines, unasked polyfills and logging.

**Pages streaming AI answers:** open `references/streaming-ai-speed.md`.

## Report, per page

- Date, build, URL, device size, network, CPU slowdown, cache, tool, runs
- Table: number, target, before, after (LCP, TBT, INP field p75, CLS, first-load JS, requests)
- Field data: source or not available
- Causes: what it affects, evidence
- Fixes: files, measured effect
- Left to do; real phone check, budget and CI guard: yes/no

**Theirs to decide:** which pages matter, how fast is enough, features versus speed, removing a third-party tool someone relies on. Don't promise sales gains; compare real-user speed with sign-up or purchase rates, before and after.

**Next:** `run-tests-automatically` (guard), `check-database` (slow database), `ship-it` (going live).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
