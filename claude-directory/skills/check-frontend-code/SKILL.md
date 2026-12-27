---
name: check-frontend-code
description: 'Check screen code for mistakes that do real damage. Say "review my frontend", "is this component OK". Use automatically when writing or reviewing code for a screen, component or form. Start this skill first when a request matches.'
---

# Check frontend code

Find screen code that leaks data, trusts wrong numbers, locks people out or is slow. Project rules win (`CLAUDE.md`, docs, project skills). First read `../ask-the-crew/references/plain-talk.md` and the project state.

Use before and after changing a screen, component, form, server action, route handler, iframe, popup or cross-window message. Skip changes with no screen and no server entry point. Next.js and React names are examples; check official docs (Context7 or MDN MCP) before suggesting a framework fix.

Copy the steps as a checklist and tick them off. Mark each item Pass, Fail or N/A from the code, not assumption. Every Fail is a finding.

0. **Scope.** List changed files; mark each server, browser or shared.

1. **Boundaries.** Anyone can read the browser bundle.
   - No secret, key or private env variable in browser code or behind a public prefix (`NEXT_PUBLIC_`).
   - Database, pricing, auth and secrets modules are server-only, so a browser import fails the build (`import 'server-only'`).
   - No per-person data in variables outside the request; the next visitor gets it.
   - Only the small interactive piece runs in the browser. A `'use client'` file ships all its imports; give it Server Components as `children`.
   - Browser components get plain serializable data, only the fields shown, never whole rows.

2. **Server entry points.** Every action, handler, endpoint and webhook can be called directly, bypassing the page's login check. Inside each, in order:
   1. Authenticate; reject if nobody.
   2. Authorize this record: owner, tenant, role. Otherwise swapping an ID opens someone else's data.
   3. Validate with a schema: types, ranges, lengths, allowed values; reject unknown fields. Include URL and search params, headers and cookies.
   4. Use one server-only data access layer that repeats the permission check. Keep actions thin.
   5. Return only what the screen needs, no raw rows or full error details.

   Rate limit expensive or abusable actions (sending email, creating records), or note the gap. Webhooks verify a signature, not just a secret URL. Render and GET never change saved data. In Next.js, check `proxy.ts` and `route.ts` extra carefully.

3. **Client values.** The browser may show an estimate; the server saves only what it computed.
   - Price, total, discount, tax, quantity-derived amounts: recompute from IDs and server data.
   - User ID, tenant ID, role, `isAdmin`: read from the session, never the request body.
   - Hidden fields, disabled buttons, limits: enforce on the server.
   - A test posts a tampered value and proves it is ignored.

4. **Links, messages, framing.**
   - Typed links: use the browser's URL parser, allow only `https:` and `mailto:`; `javascript:` runs code.
   - Question every `dangerouslySetInnerHTML`, `v-html` and `{@html}`.
   - Sending `postMessage`: exact target origin from config, never `"*"`, or an attacker's page can get the data.
   - Receiving: `event.origin` strictly equals an allowlist entry (`includes` and `startsWith` let `yoursite.com.evil.example` through) and `event.source` is the expected window. Validate the whole message with a schema, including type and version. Never pass content to `innerHTML`, eval or an unvalidated URL. Remove listeners on cleanup; add none if no messages are expected.
   - Messages carry IDs and choices, not computed money or permissions.
   - Framing: to stop clickjacking, send CSP `frame-ancestors` as an HTTP header (ignored in `<meta>`, no fallback to `default-src`). Use `'none'` for pages never framed, else exact origins; no wildcards on shared hosting, where strangers can deploy. Check headers on a deployed preview, not only config.

5. **Accessibility basics.**
   - `<button>` for actions, `<a href>` for navigation, real form controls; no clickable `<div>` or `<span>`.
   - Visible label tied to each input; accessible name on every control; `aria-label` only without visible text. Alt text on meaningful images, empty on decorative.
   - One main heading, levels in order.
   - Everything works by keyboard (Tab, Enter, Space, Escape), with visible focus.
   - Dialogs: focus moves in, Tab stays inside, Escape closes, focus returns to the opener.
   - Errors: text by the field saying how to fix it. Never color alone.
   - Run an automated checker and Tab through the screen; checkers catch only part.

6. **Performance.** At the 75th percentile, mobile and desktop separately (confirm at web.dev/articles/vitals): LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
   - Measure before and after a fix (Lighthouse, plus any real-user data). If a metric prompted the change, put the numbers in the PR.
   - Main content never waits on slow, non-essential data.
   - Set dimensions or aspect ratio on images and embeds; compress images.
   - Split, defer or move long work to the server. No large library for a small job.
   - If a script, font or style never arrives, the words and main button still show.

7. **State and effects.**
   - Store the fewest facts; compute the rest during render. `useMemo` only if measured slow.
   - Effects only sync with things outside the framework, each with a cleanup.
   - Red flags: an effect that only sets state from state or props (to reset, use a `key`), reacts to a click (use the handler) or triggers other effects; fetching that doesn't ignore or cancel stale responses.

8. **Design.** Components call a small interface and hold no business formulas. Many props is a warning sign. Each rule or format lives in one module. New screen or component: sketch two splits before coding, pick one, give a one-line reason.

9. **Fix and re-check.** Fix findings in scope, rerun this list on changed files, run the full check command (lint, types, tests, build) and report its real result. Repeat until clean or only human items remain. Unfixed findings get an owner.

**Report,** blockers first:

| # | Severity (blocker / should fix / nit) | File:line | What's wrong | Fix | Verified by |
|---|---|---|---|---|---|

**Needs a human decision:** trusted origins, UX and layout trade-offs, what is good enough, polish or speed against shipping sooner, accessibility commitments to customers.

**Next:** login, permissions, personal data or money: `security-check`. Looks off: `make-it-look-good`. Full accessibility pass: `check-accessibility`. Clean: `is-it-done`, then `wrap-up` to write the PR.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
