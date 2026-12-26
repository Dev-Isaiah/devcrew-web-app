# Speed causes and fixes

Measure before and after every fix.

## Three questions for any AI-written page
1. What does this do to LCP (when the main content shows)?
2. Can anything block a tap (INP)?
3. Will anything jump (CLS)?

## CLS: things jumping
| Cause | Fix |
|---|---|
| `<img>` or `<video>` with no width and height | Add `width` and `height` (or CSS `aspect-ratio`) |
| A list fetched after the page loads, popping in with no placeholder | Skeleton cards or a container with `min-height` |
| Banners, cookie bars or ads inserted above content | Reserve the space, or overlay instead of pushing |
| Web font swap changing text size | Font fallback with matched size; preload the main font |
| Direct DOM changes outside the framework | Let the framework render it, with space reserved |

## LCP: main content slow
| Cause | Fix |
|---|---|
| Full-size uncompressed images | Resize to display size, modern formats (WebP/AVIF), an image CDN or the framework's image component |
| Hero image discovered late | Preload it; don't lazy-load the hero |
| Below-the-fold images loading first | `loading="lazy"` for below the fold |
| Heavy library for a small job | Use the platform (Intl for dates) or a small library; check size before adding |
| One big bundle | Split by route; load on interaction (open the editor when clicked); load on visibility for below-fold widgets |
| Scripts without `async`/`defer` | Add them; move third parties after load |
| API calls one after another before render | Batch into one call; fetch in parallel; render on the server where the framework supports it |
| Slow server response (TTFB) | Cache; fix slow queries (often a missing index); host near users or use a CDN |

## INP / TBT: slow to react
| Cause | Fix |
|---|---|
| Filtering or sorting thousands of items on every keystroke | Debounce (~300 ms); memoize the result |
| Heavy work in render (deep copies, state updates in a loop) | Move it out of render; memoize; batch updates |
| Very long lists drawn at once | Virtualize (draw only what's visible) |
| Long tasks over 50 ms | Break them up; yield to the browser between chunks; web worker for heavy compute |
| Third-party scripts with long tasks | Delay until idle; remove unused ones; one analytics tool, not three |
| JS animations | CSS transforms and opacity instead |

## How the browser draws a page (why these fixes work)
Network → read the HTML → read the CSS → work out sizes and positions (layout) → paint → put the layers together (composite). A change to the page re-runs some of these steps.
- A plain `<script>` in the head stops the HTML reader until it downloads and runs. CSS in the head holds back drawing until it arrives. So: CSS early, scripts with `defer`.
- One main thread runs your JavaScript, layout and taps. While a script runs, nothing else happens. That's why long tasks hurt INP.
- **Layout thrashing:** reading a size (`offsetHeight`) then changing the page, in a loop, forces many layouts. Read everything first, then write.
- **Endless promise chains** (a `.then` that queues another `.then` forever) freeze the page because the browser never gets a turn to draw. Break long work into chunks with `setTimeout` or `scheduler.yield()` where supported.
- Animating `height`, `top` or `width` re-runs layout every frame. Animate `transform` and `opacity` instead; the browser can do those off the main thread.
- Scroll listeners: mark them `{ passive: true }` (or don't use them; use IntersectionObserver).
- Parsing a huge JSON reply also blocks the main thread. Ask the API for less, page it, or parse in a web worker.
- **Hydration** (server-rendered HTML coming to life in the browser) is extra JavaScript work. Fast LCP but dead buttons for seconds is still a bad page. Send less JavaScript to static parts (server components or "islands" where the framework supports them) and check the Performance panel during hydration.
- **Connections take time** (lookup, handshake, encryption). `<link rel="preconnect">` to a domain you'll surely need warms it up early. `fetchpriority="high"` on the hero image tells the browser it matters most.
- `content-visibility: auto` on long below-the-fold sections lets the browser skip drawing them until needed.

## AI-written code: what to look for
AI aims for "works", not "fast". Treat it like a junior teammate's code: read it, then profile it.
- Loops inside loops over big lists (for example, removing duplicates with two loops). Use a `Set` or `Map` instead.
- DOM lookups repeated inside loops; save the reference once.
- A whole library imported for a few lines of plain JavaScript (`lodash.debounce` for a 5-line debounce).
- Old patterns: `document.write`, `XMLHttpRequest` instead of `fetch`.
- A big list fetched and drawn all at once with no loading state.
- Extra options, polyfills and logging nobody asked for. More code is more to download and parse.
- Asking the AI to "make it faster" is not a fix. Its "optimizations" are often wrong or do nothing. Only a before and after measurement counts.
- After adding AI-written code, check that the bundle size didn't jump.

## Third-party scripts (analytics, chat, video, ads, maps)
If your own code is lean and the page is still slow, it's usually the third parties.
**Measure them:**
- Network panel: group by domain; anything not yours is third party. Count requests and KB.
- Performance panel → Bottom-Up, group by "Product" (or domain) to see CPU time per vendor.
- Lighthouse "Reduce the impact of third-party code" lists each one with size and main-thread time.
- **The block test:** in the Network panel, right-click a request → "Block request domain", reload (cache off), compare. The difference is that script's speed tax. Do it with throttling on.
- Ask what happens if their server is slow or down. The page must still work.
**Then, in this order:**
1. **Remove** what nobody uses or owns. Two analytics tools doing the same job → keep one.
2. **Replace** with something lighter (native `<input type="date">`, images fetched at build time instead of a live social feed).
3. **Load it later:** `defer` by default (keeps order); `async` only for a standalone script that must start early. Put the tag near the end of the body. Next.js: `<Script strategy="afterInteractive">` for analytics, `"lazyOnload"` for chat and social; `beforeInteractive` only for must-run-first scripts like consent.
4. **Load on scroll:** `loading="lazy"` on below-the-fold iframes (YouTube, maps), always with width and height.
5. **Load on click (a "facade"):** show a lightweight stand-in (video thumbnail with a play button, a "Chat with us" button) and load the real thing only when clicked. Optionally preconnect on hover. Best for chat widgets: few visitors open them. Have a fallback contact link if the widget fails.
6. **Load when idle:** `requestIdleCallback` with a timeout (fallback `setTimeout`), or after the `load` event or first interaction.
7. **Only where needed:** load Stripe on the checkout page, the map on the map page. Keep checkout pages as bare as possible.
8. **Respect slow phones and data saver:** if `navigator.connection.saveData` is on or the connection is 2G, skip nice-to-have scripts. Not all browsers support this, so treat it as a bonus.
**Watch for:** a vendor loading its own copy of a library you already have, scripts loading more scripts behind your back, and iframes with no reserved size (CLS). SPAs: send analytics page views on route changes.

## Delay tiers to design for
| Delay | Feels | Do |
|---|---|---|
| ≤ 0.1 s | Instant | Target for every tap and click |
| ~1 s | Noticeable but OK | Show the main content by here if you can |
| 2 to 9 s | Slow | Show progress (skeleton, spinner, progress bar) |
| ≥ 10 s | Many people leave | Never leave someone waiting this long without feedback |
- If you can't finish within 100 ms, acknowledge the tap right away (pressed state, spinner), then do the work.
- Smooth animation needs a frame every ~16 ms (60 per second).
- Pages that look ready but don't respond yet cause "rage clicks" and double purchases. Ignore a second click while the first is still sending (see `build-a-form`), and make sure buttons work as soon as they show.
- On a mid-range phone, 2 MB of JavaScript can mean 10+ seconds before the page responds. Budget for the slower users (the 90th percentile), not the average.

## Budgets and rules of thumb
- First-load JavaScript under ~200 KB compressed on mobile pages.
- Split bundles over ~50 to 100 KB compressed.
- Every new library is checked against the budget before it's added.
- Third parties: load async, size limit, review before adding a new one, allowlist of domains.
- Fail CI when a key number gets more than ~10% worse than the last build.

## Backend (Node) quick list
- Never block the event loop: no sync file or crypto calls after startup; stream big files; heavy CPU work to worker threads or another service.
- Run independent awaits in parallel (`Promise.all`).
- Biggest server wins are usually database queries (indexes), batching and caching.
- Serverless: small package and lazy setup to cut cold starts.

## Feel it yourself
DevTools throttling (Slow 4G, 4x to 6x CPU) or a ~$100 Android phone. Older numbers worth remembering (Google): going from a 1 s to a 3 s load raises the chance a visitor leaves by 32%; to 5 s, by 90%.
