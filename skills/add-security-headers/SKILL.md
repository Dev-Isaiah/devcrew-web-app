---
name: add-security-headers
description: 'Turn on the browser''s safety settings for your site. Say "security headers", "CSP", "my site got a bad grade". Use before launch, or when a scan flags missing headers.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-security-engineer
  level: basic
---

# Add security headers

> **In plain English:** Seatbelts for your pages. Each header is a one-line instruction to the browser, like "only ever load me over HTTPS" or "don't let other sites put me in a frame". They cost almost nothing and stop whole families of attacks.
>
> **Use it when:** before launch, after adding a third-party script, or when a scanner flags missing headers.
> **You get:** header config for your framework or host, safe cookie settings, and a before-and-after check.
> **Usually takes:** 30 to 60 minutes, plus a week of watching CSP reports.
> **Phase:** Build, before Ship (Lock 1 and 2)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Security headers progress:
- [ ] 1. Check what the site sends today
- [ ] 2. Add the easy headers
- [ ] 3. Fix cookies
- [ ] 4. Check CORS
- [ ] 5. Add CSP in report-only mode
- [ ] 6. Watch reports, then switch CSP to enforce
- [ ] 7. Check again
```

### 1. Today

Look at the live or preview site's response headers (browser DevTools → Network → the page → Headers, or `curl -sI https://site`). A free grader such as Mozilla's HTTP Observatory gives a quick before score. Note what the host already sends (many add HSTS).

### 2. The easy headers

Recommended values, checked against the OWASP HTTP Headers Cheat Sheet (2026-12-14):

| Header | Value | Stops |
|---|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` (add `preload` only after reading hstspreload.org) | Someone downgrading the visit to plain HTTP |
| `X-Content-Type-Options` | `nosniff` | The browser running an upload as a script |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Leaking full URLs (with tokens or ids) to other sites |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` plus anything else unused | An injected script turning on the camera or mic |
| `X-Frame-Options` | `DENY` (old browsers; CSP `frame-ancestors` below is the modern one) | Clickjacking: your page hidden in a frame on another site |
| `Cross-Origin-Opener-Policy` | `same-origin` (use `same-origin-allow-popups` if login popups like Google sign-in break) | Other windows poking at yours |
| `Cross-Origin-Resource-Policy` | `same-origin` (`same-site` if your subdomains load each other's files; leave off public files meant for other sites) | Other sites loading your private files into their pages |
| Remove `X-Powered-By` and detailed `Server` | | Telling attackers your exact stack |

**Optional extra lock: check where requests come from** (Fetch Metadata). Browsers send `Sec-Fetch-Site`, `Sec-Fetch-Mode` and `Sec-Fetch-Dest` with every request (all major browsers; Safari since 16.4, checked live on MDN 2026-12-15). Server code (middleware) can refuse requests to private API routes when `Sec-Fetch-Site` is `cross-site`, unless it's a plain page navigation. Requests without the headers (old browsers, scripts, your own server calls) must still be allowed, so this adds to CSRF and frame protection; it never replaces them.

Don't add: `X-XSS-Protection` (set to `0` or leave out), `Expect-CT`, `Public-Key-Pins`. They're retired or harmful.

HSTS warning: once a browser sees it, it refuses plain HTTP for that long. Make sure every subdomain has working HTTPS first, or start with `max-age=300` and raise it.

Where to set them: framework config (Next.js `headers()` in `next.config`, SvelteKit `handle` hook, Express `helmet` if already used), or the host (`vercel.json`/`vercel.ts` headers, Netlify `_headers`, Cloudflare rules). Pick one place so they don't fight.

### 3. Cookies

Every login or session cookie: `Secure; HttpOnly; SameSite=Lax` (`Strict` if nothing needs cross-site links to stay logged in), `Path=/`, no `Domain` unless subdomains need it, and an expiry. Use the `__Host-` name prefix where possible. Prefer the auth library's defaults and check them, don't hand-roll.

### 4. CORS

If the API is only used by your own site, don't send `Access-Control-Allow-Origin` at all. If others call it: list exact origins, never `*` with credentials, never allow the `null` origin, and add `Vary: Origin`.

### 5. Content Security Policy (CSP), report-only first

CSP lists where scripts, styles, images and frames may come from. It's the strongest defense against XSS and the easiest to break the site with, so roll it out in two steps.

Start from `references/csp-starter.md`, send it as `Content-Security-Policy-Report-Only`, and include `frame-ancestors 'none'` (or `'self'`). Pick the type:

- **Pages built per request** (server-rendered): nonce-based strict policy (`script-src 'nonce-...' 'strict-dynamic'`), with `Cache-Control: private` on those pages so a CDN never hands the same nonce to everyone.
- **Static or CDN-cached pages**: hash-based strict policy (`'sha256-...'`).
- **Neither possible**: an allowlist of your own origin plus each third-party domain you really use, no wildcards.

Never `'unsafe-inline'` or `'unsafe-eval'` for scripts. Keywords take single quotes (`'self'`). Inline `onclick=` handlers and `javascript:` links stop working under a strict policy; move them to `addEventListener`. Check the policy with Google's CSP Evaluator.

CSP is the safety net, not the fix. Also check the code habits in `references/xss-and-csrf-habits.md` (safe ways to put user text on the page, and blocking forged requests from other sites).

### 6. Watch, then enforce

Browse every main page and flow (login, checkout, uploads, embeds) with DevTools open, and collect violation reports for about a week if there's traffic. Add only sources that are truly needed. Then switch the header name to `Content-Security-Policy`. Every new third-party script means updating the policy.

### 7. Check again

Re-run the grader and DevTools check on preview, then on live after deploy. Record before and after in the pull request. Add the headers to `security-check`'s list for future changes.

## Common mistakes

- **Copying a CSP from a blog** and breaking payments or login on live.
- **Enforcing CSP on day one.**
- **HSTS with `preload` and long max-age** before every subdomain has HTTPS.
- **Headers set in two places** (framework and host) with different values.
- **Error pages without them.** Headers are often added only to normal answers. Load a page that doesn't exist and check it has the same set.
- **`Access-Control-Allow-Origin: *`** on an API that uses cookies or tokens.
- **Nonce pages cached by a CDN**, so every visitor gets the same "secret" nonce.
- **`"self"` in double quotes** (often copied from an example). It silently does nothing; it must be `'self'`.
- **Trusting headers alone.** A page that puts user text in `innerHTML` or changes data on a GET link is still open; see `references/xss-and-csrf-habits.md`.
- **Copying security snippets unchecked.** Some published examples have bugs; check against MDN or OWASP.

## Stays human

- Which third-party scripts the business really needs.
- Submitting the domain to the HSTS preload list (hard to undo).

## Next step

- Bots and abuse on forms and login → `stop-bots-and-spam`.
- Full review of a change → `security-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
