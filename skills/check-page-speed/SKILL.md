---
name: check-page-speed
description: 'Measure how fast your pages feel. Say "why is this page slow", "is my site fast", "Lighthouse". Use when a page feels slow, before a launch, or after a big UI change.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: performance-engineer
  level: basic
---

# Check page speed

> **In plain English:** Measure how fast your pages feel on a normal phone, find what's slowing them down, fix the biggest thing, and measure again. It's a fuel-economy test: you drive the same route the same way before and after the tune-up, or the numbers mean nothing.
>
> **Use it when:** a page feels slow, before launch, or after a big UI change.
> **You get:** a short speed report per key page (numbers before and after, causes, fixes made, what's left).
> **Usually takes:** 20 to 60 minutes per page.
> **Phase:** Build and Ship; repeat during `checkup`

**Project rules win.** If the project's `CLAUDE.md` or docs set speed targets, tools or pages to check, use those. Don't add a package (an analytics or speed library) without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## The three numbers

Google's Core Web Vitals, judged at the **75th percentile** of real visits (three out of four visits must be at least this good), mobile and desktop separately. Checked against web.dev on 2026-12-13:

| Number | Asks | Good | Needs work | Poor |
|---|---|---|---|---|
| **LCP** (Largest Contentful Paint) | How fast does the main content show? | ≤ 2.5 s | 2.5 to 4 s | > 4 s |
| **INP** (Interaction to Next Paint) | How fast does the page react to taps, clicks and keys, all visit long? | ≤ 200 ms | 200 to 500 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | How much do things jump around? | ≤ 0.1 | 0.1 to 0.25 | > 0.25 |

INP replaced the older FID (which only measured the first tap). In a lab run with no real taps, Lighthouse shows **TBT** (Total Blocking Time) as the stand-in for INP: long scripts that would block a tap.

## Workflow

Copy this checklist into the response and tick it off:

```
Page speed progress:
- [ ] 1. Pick the pages and the test conditions
- [ ] 2. Measure the lab baseline (3 runs, use the middle one)
- [ ] 3. Check field data if any exists
- [ ] 4. Find the causes (Lighthouse list, DevTools Performance, Network)
- [ ] 5. Fix the biggest cause first, one at a time
- [ ] 6. Measure again under the same conditions
- [ ] 7. Check on a real cheap phone (or say it wasn't done)
- [ ] 8. Write the speed report; suggest a guard
```

### 1. Pages and conditions

- **Pages:** the most visited and the ones that make money (home or landing, signup, the main screen, checkout). Usually 3 to 5.
- **Conditions:** test like a normal visitor, not like your laptop. Mobile size, network throttled (Slow 4G), CPU slowed down (4x for a mid-range phone, 6x for a cheap one). The same script runs 3 to 6 times slower on cheap phones.
- **Measure a production build** (or preview deploy), not the dev server. Dev servers are slow on purpose.
- Note first visit (empty cache) versus returning visit if both matter.

### 2. Lab baseline

Run Lighthouse (Chrome DevTools Lighthouse tab, PageSpeed Insights, or the CLI) **3 times and use the middle result**: LCP and TBT move between runs. Write down LCP, TBT, CLS, the score, and total JavaScript size.

Don't chase a score of 100. The three numbers, on real phones, matter more.

### 3. Field data (real users)

Lab tests are repeatable, for finding causes. Field data (from real visitors) is the truth: lab LCP of 2 s can be 4 s in the field.
- **PageSpeed Insights** shows Google's real-user data (CrUX) for sites with enough Chrome traffic.
- If the app reports its own numbers (the `web-vitals` library sending `onLCP`, `onINP`, `onCLS` to analytics), read the 75th percentile and the slowest pages.
- No field data? Say so. Offer to add it (ask first: it's a new package and sends data to an endpoint).
- If field numbers are worse than lab, make the lab harsher (more throttling) until they match.

### 4. Find the causes

- **Lighthouse's "Diagnostics" and "Opportunities"** list: big images, unused JavaScript, render-blocking scripts, huge network payloads, third-party code.
- **DevTools Performance panel:** record while loading or using the page. Long yellow blocks are scripts (click one to see the function); purple is layout; red marks are layout shifts (click to see which element moved). Look for tasks over 50 ms.
- **Network panel:** count requests, find the biggest files, see what loads before the main content. Requests in a chain (one waits for another) add up.
- **Bundle size:** a bundle analyzer shows which libraries take the space.
- **Third parties:** block each vendor's domain in the Network panel and reload to see what it costs (see `references/speed-fixes.md` for the remove, replace, defer, facade order).

The usual suspects, especially in AI-written pages, are in `references/speed-fixes.md`. The top ones:

| Number | Usual causes | Usual fixes |
|---|---|---|
| CLS | Images and videos with no width and height; lists or ads that pop in after loading; content injected above what's on screen; web fonts swapping | Set `width`/`height` or `aspect-ratio`; reserve space (min-height, skeleton placeholders); add new content below, not above |
| LCP | Huge images; a heavy library for a small job (a date or chart library of hundreds of KB); one big JavaScript bundle; scripts without `async`/`defer`; several API calls one after another before anything shows; slow server response | Resize and compress images (modern formats), preload the hero image, lazy-load below the fold; swap or drop heavy libraries; split code by route; defer scripts and third parties; batch API calls; cache |
| INP / TBT | Filtering or sorting big lists on every keystroke; heavy work during render; huge lists drawn all at once; long third-party scripts | Debounce input (~300 ms); memoize the expensive part; break long tasks up; virtualize long lists; move heavy work to a web worker; delay third parties |

**Fixes that paid off in real sites**: hero image as a real `<img>` with `fetchpriority="high"`, not a CSS background, and never lazy-loaded; `font-display: swap` so text shows right away; Brotli compression; fixed-size boxes for ads and embeds; caching pages at the CDN with stale-while-revalidate; keeping what a user types in the field's own state and updating the shared app state only when they leave the field; infinite lists that fetch the next small batch (about 10) before the user reaches the end. For multi-page sites, the Speculation Rules API can prerender the page a user is likely to open next (Chrome and Edge; Safari only prefetches; guess carefully, wrong guesses waste data).

**Pages that stream AI answers** (chat, AI search, generated UI): page-load numbers aren't enough. Track time to first token, stalls and INP during an answer. See `references/streaming-ai-speed.md`.

Rules of thumb: keep the first-load JavaScript under about **200 KB compressed** on mobile pages, and split bundles bigger than about 50 to 100 KB. A request you can drop beats one you make faster.

### 5. Fix one cause at a time

Biggest win first. One change, then measure, so you know what worked. Prefer removing work (smaller image, dropped library) over clever tricks. Don't sprinkle memoization everywhere; add it where the profiler shows wasted work.

While fixing, check the other things AI pages often skip (they affect how fast the page *feels* and whether people can use it): a loading state, an error state (not a spinner forever), focus moving into dialogs, and a screen-reader announcement for loading.

Asking an AI to "make it faster"? Say what to optimize for (LCP, INP, bundle size, cheap phones), then treat its fix like a junior teammate's: measure before and after, and check nothing else broke.

Some fixes trade against each other: delaying a script helps LCP, but an early tap might hit code that isn't ready (INP). Check all three numbers after each fix.

### 6. Measure again

Same page, same conditions, 3 runs, middle result. Put before and after side by side. If a fix didn't help, undo it. A fix you can't measure isn't a fix.

### 7. Real phone check

Finish on a real low-end Android phone (around $100) on a slow network if one is available: does it load, scroll smoothly, react to taps right away? If not done, say so in the report.

### 8. Report and guard

Fill `references/speed-report-template.md`. Then suggest keeping it fast:
- A speed budget and a CI check that fails when pages get slower (`run-tests-automatically`).
- Real-user numbers after release (field data) and a regular look during `checkup`.
- Slow server or API, not the page? Time each step of that request first, then fix the slowest one. It's often a database lookup with no index.

**Is it worth it?** Real sites saw sales and sign-ups rise after speed work, but your app may differ. To prove it for yours, compare real-user speed with sign-up or purchase rates, before and after.

## When to stop

Once the key pages are "good" at the 75th percentile on mobile, stop and check again later. Going from a Lighthouse score of 90 to 100 is rarely worth the time. But look at the slowest 25% of visits, not just the average: slow pages quietly lose people.

## Output

A speed report per page (`references/speed-report-template.md`): conditions, before and after numbers, causes found, fixes made, what's left, whether a real phone check was done.

## Common mistakes

- **Testing on a fast laptop and Wi-Fi only.** Your users aren't on it.
- **One run.** Numbers wobble; use the middle of three.
- **Measuring the dev server.** Always a production build.
- **Many fixes at once.** You can't tell what helped or what broke.
- **Chasing the score instead of the three numbers.**
- **Adding a speed or analytics library without asking.**
- **"Fixed" without an after measurement.**
- **Asking AI to "make it faster" and trusting the answer.** Its speed tweaks are often wrong or do nothing. Measure.
- **Loading every third-party widget on every page.** Chat, video and maps can wait for a click or a scroll.

## Stays human

- Which pages matter most and how fast is fast enough for this business.
- Trade-offs: a heavier feature the business wants versus speed.
- Removing a third-party tool someone relies on.

## Next step

- Keep it from getting slower → add the speed check to `run-tests-automatically`.
- The database is the slow part → `check-database`.
- Going live next → `ship-it`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
