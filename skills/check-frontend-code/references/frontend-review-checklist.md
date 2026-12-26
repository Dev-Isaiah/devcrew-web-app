# Frontend review checklist

The full question list behind the `check-frontend-code` skill. Use it during a review to mark each item Pass, Fail or N/A, then fill in the findings table at the end.

## Contents
- How to use this list
- 1. Boundaries (server vs browser)
- 2. Server entry points
- 3. Client values
- 4. Cross-window messaging and framing
- 5. Accessibility basics
- 6. Performance
- 7. State and effects
- 8. Design
- 9. Before calling it done
- Findings report

## How to use this list

Go through each section for the files in scope. Mark each item Pass, Fail, or N/A. Every Fail becomes a row in the findings report. Look things up in the code; don't assume.

## 1. Boundaries (server vs browser)

- [ ] No secret, API key or private environment variable is referenced in any file that runs in the browser.
- [ ] Only variables meant to be public use the framework's public prefix (for example `NEXT_PUBLIC_` in Next.js). Nothing secret has that prefix.
- [ ] Modules that touch the database, pricing, auth or secrets are marked server-only so importing them into browser code breaks the build.
- [ ] Browser-side components receive small objects with only the fields they show, not whole database rows or user objects.
- [ ] Only the small interactive pieces run in the browser; pages and layouts stay on the server where the stack allows.
- [ ] Values passed from server to browser components are plain data (serializable: can be turned into text like JSON and back), with no functions or class instances.

## 2. Server entry points

For every server action, route handler, API endpoint and webhook in the change:

- [ ] Checks the session (authentication) inside the entry point itself.
- [ ] Checks this user may act on this specific record (ownership, tenant, role).
- [ ] Parses input with a schema (types, ranges, lengths, allowed values); unknown fields rejected.
- [ ] Treats URL params, search params, headers and cookies as untrusted input.
- [ ] Database access goes through one server-only data access layer, not scattered queries.
- [ ] Returns a small result, not a raw row or full error details.
- [ ] Expensive or abusable actions (sending email, creating records) have a rate limit (a cap on how often one caller can do it) or are noted as a gap.
- [ ] Webhooks (calls another service makes to your app when something happens) verify a signature, not just a secret URL.
- [ ] No mutation (a change to saved data) happens as a side effect of rendering a page or handling a GET request.

## 3. Client values

- [ ] No price, total, discount, tax or quantity-derived amount is read from client input and saved.
- [ ] User ID, tenant ID and role come from the session, never from the request body.
- [ ] Every record ID from the client is checked for ownership before use.
- [ ] Rules shown in the UI (disabled buttons, hidden fields, limits) are also enforced on the server.
- [ ] A test posts a tampered value (for example a lower price) and proves the server ignores it.

## 4. Cross-window messaging and framing

- [ ] Every `postMessage` call names an exact target origin from config, never `"*"`.
- [ ] Every `message` listener compares `event.origin` (the sender's site) to an exact allowlist (strict equality, no `includes` or `startsWith`).
- [ ] Every listener checks `event.source` is the expected window or iframe.
- [ ] Message data is validated against a schema, including a type field and a version field.
- [ ] Message content is never passed to `innerHTML`, `eval` or a URL without validation.
- [ ] Messages carry IDs and choices, not computed money or permissions.
- [ ] Listeners are removed on cleanup (unmount, dialog close).
- [ ] Pages that must not be framed (shown inside another site's iframe) send `Content-Security-Policy: frame-ancestors 'none'` as an HTTP header.
- [ ] Pages that may be framed list exact origins in `frame-ancestors`, with no wildcard on a shared hosting domain.
- [ ] Framing rules were checked on a deployed preview (browser dev tools, response headers), not only in config.

## 5. Accessibility basics

- [ ] Actions are `<button>`; navigation is `<a href>`; inputs are real form controls.
- [ ] No click handler on a non-interactive element (`div`, `span`) without a real control.
- [ ] Every input has a visible label tied to it; every icon button has an accessible name.
- [ ] Meaningful images have alt text; decorative ones have empty alt.
- [ ] Headings form an outline (one main heading, levels in order).
- [ ] Every action works by keyboard alone; focus is always visible.
- [ ] Dialogs: focus moves in on open, Tab stays inside, Escape closes, focus returns to the opener.
- [ ] Form errors appear as text next to the field and say how to fix them; color is never the only signal.
- [ ] Changed screen checked by tabbing through it once; an automated checker run as well.

## 6. Performance

- [ ] Main content does not wait on slow, non-essential data before it can render.
- [ ] Images and embeds have set width and height (or aspect ratio) so nothing jumps.
- [ ] Large images are sized for the screen and compressed.
- [ ] Heavy work is not done inside click or key handlers; long work is split, deferred or moved to the server.
- [ ] No large library added to browser code for a small job.
- [ ] If a metric was the reason for the change, it was measured before and after (numbers in the PR).

## 7. State and effects

- [ ] State holds the minimum facts; totals, counts, labels and filtered lists are computed during render.
- [ ] No effect exists only to copy or transform props or state into other state.
- [ ] Logic caused by a user action lives in the event handler, not an effect.
- [ ] Every effect that subscribes, listens or starts a timer returns a cleanup.
- [ ] Data fetching in the browser ignores or cancels stale responses.

## 8. Design

- [ ] Components call a small interface (for example `getOrderSummary(orderId)`) rather than knowing business formulas.
- [ ] No business rule, formula or format is duplicated between two files.
- [ ] Props lists are short; a long list is a sign the component is shallow.
- [ ] For a new screen, two component splits were considered and one was picked, with a one-line reason.

## 9. Before calling it done

- [ ] Every Fail above is fixed or listed as a finding with an owner.
- [ ] Re-ran this checklist on the changed files after fixes.
- [ ] The project's full check command passes (lint, types, tests, build).

## Findings report

| # | Severity (blocker / should fix / nit) | File:line | What's wrong | Fix | Verified by |
|---|---|---|---|---|---|
| 1 | | | | | |

**Needs a human decision:** trusted origins, UX trade-offs, accessibility commitments.

*See also: Next.js data security guide and Server and Client Components docs; MDN Web Docs (postMessage, CSP frame-ancestors, accessibility); W3C WAI-ARIA Authoring Practices (modal dialog); Google web.dev Web Vitals; React docs ("You Might Not Need an Effect").*
