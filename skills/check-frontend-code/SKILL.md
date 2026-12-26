---
name: check-frontend-code
description: 'Check screen code for mistakes that do real damage. Say "review my frontend", "is this component OK". Use automatically when writing or reviewing code for a screen, component or form.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: frontend-engineer
  level: advanced
---

# Check frontend code

> **In plain English:** Look over the code behind a screen for mistakes that leak data, trust the wrong numbers, lock people out or make the page slow. Think of the frontend as a shop counter: it should look good and be quick, but the cash register (prices, permissions) sits in the back room where customers can't reach it.
>
> **Use it when:** a change touches a screen, form, component, server action or anything that runs in the browser.
> **You get:** a findings table (problem, fix, how it was checked), blockers first, plus the fixes made.
> **Usually takes:** 15 to 45 minutes per pull request.
> **Phase:** Build

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills set frontend rules (folder layout, which files may run in the browser, a message schema, performance or accessibility targets), follow those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**Not a framework tutorial.** This skill says what to look for, not how the current version of a framework spells it. Before suggesting a framework-specific fix, look up the current API in official docs (for example through the Context7 MCP for React or Next.js, or the MDN MCP for browser APIs). Examples for one popular stack live in `references/stack-notes-nextjs-react.md`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- A pull request or change touches screens, components, forms, server actions, API route handlers, or anything marked to run in the browser.
- Any iframe, popup or cross-window message.
- A new screen, before and after it is built.

Skip it for changes with no screen and no server entry point (a pure database migration, a docs edit). Use `security-check` for a full security pass, `make-it-look-good` for visual design, and `check-accessibility` for a full accessibility pass.

## Workflow

Copy this checklist into the response and tick it off:

```
Frontend review progress:
- [ ] 0. Scope: list changed files; mark each as server, browser or shared
- [ ] 1. Boundaries: nothing secret or server-only reaches the browser
- [ ] 2. Server entry points: authenticate, authorize the record, validate, return little
- [ ] 3. Client values: nothing the browser computed is trusted
- [ ] 4. Cross-window messaging and framing
- [ ] 5. Accessibility basics
- [ ] 6. Performance (Core Web Vitals)
- [ ] 7. State and effects
- [ ] 8. Design: deep modules, no leaked knowledge
- [ ] 9. Findings written; fixes made; re-checked; project's check command passes
```

The full question list for each step is in `references/frontend-review-checklist.md`.

### 1. Boundaries: server vs browser

Code runs in one of two places. Server code can hold secrets and talk to the database. Anything that ends up in the browser bundle can be read by anyone.

Look for:
- Secrets, API keys or private environment variables used in browser code. **Why:** anyone can open dev tools and copy them.
- A browser file importing database, pricing, auth or other server-only modules. Mark those modules as server-only so importing them into browser code fails the build. **Why:** otherwise server logic and secrets quietly ship to every visitor.
- Something about one person stored in a variable **outside** the request in server code. The same running copy answers the next visitor.
- A whole page switched to browser mode to make one button work. Keep the page on the server. Make only the small interactive piece run in the browser.
- Full database rows passed to browser components. Pass a small DTO with only the fields the screen shows. **Why:** every extra field (emails, internal notes, costs) is visible in the browser.

### 2. Server entry points are public doors

Every server action, route handler, API endpoint and webhook can be called directly, skipping your screens. A login check on the page does not protect the actions on it. Inside **each** entry point, in this order:

1. **Authenticate:** who is calling? Reject if nobody.
2. **Authorize this record:** may this user touch this specific row (same owner, same tenant, right role)? Skipping this is an IDOR: a user swaps an ID and reads or edits someone else's data.
3. **Validate input** against a schema (a written description of the allowed shape): types, ranges, lengths, allowed values. Reject unknown fields. URL params, search params, headers and cookies are input too.
4. **Do the work**, ideally through a server-only data access layer (one module that every database call goes through) that repeats the permission check.
5. **Return only what the screen needs**, never a raw row.

### 3. Never trust client values

| Value from the browser | Why it's dangerous | What the server does |
|---|---|---|
| Price, total, discount, tax | Editable in dev tools | Recompute from IDs and server data |
| User ID, tenant ID, role, "isAdmin" | Easy to fake | Read from the session (the server's record of who is logged in) |
| Record ID | May belong to someone else | Check ownership before use |
| Hidden field, disabled button | Only hides things on screen | Enforce the rule on the server |

The browser may show a running estimate. The server saves only what it computed itself.

### 4. Cross-window messages and framing
**Links and text people typed:** allow only `https:` (and `mailto:`) after reading it with the browser's own URL parser, since `javascript:` links run code. Search for the framework's escape hatch by name (`dangerouslySetInnerHTML`, `v-html`, `{@html}`) and ask why each one is there.

Any window can send a message to yours, so treat each one like mail from a stranger.

- **Sending:** always pass the exact target origin, never `"*"`. **Why:** with `"*"`, your data can land in whatever page is loaded in that window, including an attacker's.
- **Receiving:**
  - Compare `event.origin` to an exact allowlist (a list of the only origins you accept). No `includes` or `startsWith`, because `yoursite.com.evil.example` passes those.
  - Check `event.source` is the window you expect.
  - Validate the message shape with a schema.
  - Never pass message content to `innerHTML` or `eval` (that would run an attacker's code).
  - Add no listener at all if you don't expect messages. Remove the listener on cleanup.
- **Content:** messages carry choices (IDs), not computed money or permissions. The receiving server recomputes.
- **Who may frame you** (put your page inside an iframe): send a Content Security Policy (CSP, a header telling the browser what the page may do) `frame-ancestors` rule as an HTTP header. It is ignored in a `<meta>` tag and does not fall back to `default-src`. Use `'none'` for pages that should never be framed, and exact origins for pages that should. Avoid wildcards on shared hosting domains, since strangers can deploy there too. **Why:** a framed page can be overlaid with fake buttons that trick users into clicking (clickjacking).

### 5. Accessibility basics

Accessibility means people using a keyboard, a screen reader (software that reads the page aloud) or other aids can still use the screen.

- **Semantic HTML** (tags that say what something is): `<button>` for actions, `<a>` for navigation, real form controls. No clickable `<div>`, because keyboards and screen readers skip it.
- **Names:** every control has an accessible name. Tie a visible `<label>` to each input. Give meaningful images alt text. Use `aria-label` only when there is no visible text.
- **Keyboard:** every action works with Tab, Enter, Space and Escape, with a visible focus outline.
- **Focus in dialogs:** focus moves into the dialog when it opens, Tab stays inside, Escape closes it, and focus returns to the button that opened it.
- **Errors:** in text, next to the field, saying how to fix it. Never color alone (color-blind users miss it).
- **Check:** Tab through the changed screen once yourself. Automated checkers catch only part of the problems.

### 6. Performance (Core Web Vitals)

Core Web Vitals are Google's three speed scores for real page loads. "Good" targets are measured at the 75th percentile (3 out of 4 visits must be at least this good), mobile and desktop separately. Google changes these now and then, so check web.dev/articles/vitals for today's values.

| Metric | Plain meaning | Good | Common causes when bad |
|---|---|---|---|
| LCP (Largest Contentful Paint) | Main content visible | 2.5 s or less | Slow data before first paint, huge images, big browser bundles |
| INP (Interaction to Next Paint) | Screen reacts to a click or key | 200 ms or less | Heavy work inside click handlers, too much re-rendering |
| CLS (Cumulative Layout Shift) | Things jump around | 0.1 or less | Images or embeds without set sizes, content injected above |

Measure before and after a fix: lab tools like Lighthouse, plus real-user data when available. Don't guess.
Ask once: what does the page do if this script, font or style never arrives? The words and the main button should still be there.

### 7. State and effects

- Store the smallest set of facts. Compute everything else during render (when the component draws itself).
- Effects are an escape hatch for syncing with things outside the framework: subscriptions, browser APIs, message listeners, third-party widgets. Each needs a cleanup (code that undoes it when the component goes away).
- Red flags:
  - An effect that only sets state from other state or props.
  - An effect reacting to a click (put that code in the click handler).
  - Chains of effects triggering each other.
  - Data fetching that ignores stale responses (an old answer arriving late and overwriting a newer one).

### 8. Design: keep modules deep

Three habits that keep screen code easy to change:
- **Deep modules:** lots of work behind a small interface. A component that needs many props and knows business formulas is shallow. Move the knowledge behind one function the component calls.
- **Information leakage:** the same rule or format in two places means two places to change. Put it in one module.
- **Design it twice:** for a new screen or component, sketch two different ways to split it and pick one before coding.

### 9. Check, fix, re-check

1. Write the findings.
2. Fix what is in scope.
3. Run the whole checklist again on the changed files.
4. Run the project's full check command (lint, types, tests, build) and report the result honestly.
5. Repeat until clean, or until only items needing a human remain.

## Output

Use the findings table at the end of `references/frontend-review-checklist.md`: severity, file and line, what's wrong, the fix, and how it was verified. Blockers first.

## Common mistakes

- **Trusting the page's login check to protect its actions.** Each action is its own door. Check inside each one.
- **`postMessage(data, "*")` "just to get it working".** Data can land in the wrong window. Use the exact origin from config.
- **Showing a price and saving that same price.** The display is a hint. The server price is the truth.
- **Marking a big component as browser code for one button.** More JavaScript shipped, and server code drifts toward the browser.
- **Using an effect to keep two state values in sync.** Extra renders and bugs. Compute the second value during render.
- **Treating "an automated checker passed" as accessible.** Tab through it yourself.

## Stays human

Claude reviews and fixes. People decide:
- Which origins are trusted to frame the app or exchange messages.
- UX and layout choices, and what "good enough" looks like for real users.
- Trading polish or performance against shipping sooner.
- Accessibility commitments made to customers (for example a formal conformance report).

## Next step

- Change touches login, permissions, personal data or money → `security-check` for the full security pass.
- Screen works but looks off → `make-it-look-good`.
- Review is clean → `is-it-done`, then `wrap-up` to write the pull request.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
