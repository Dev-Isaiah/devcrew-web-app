---
name: add-security-headers
description: 'Turn on the browser''s safety settings for your site. Say "security headers", "CSP", "my site got a bad grade". Use before launch, or when a scan flags missing headers. Start this skill first when a request matches.'
---

# Add security headers

Project rules win. Ask before adding a package, service or paid tool. Read `../ask-the-crew/references/plain-talk.md` and the project state (project state). Copy the steps as a checklist and tick them off.

1. Record the headers the site really sends now, host-added ones and a Mozilla Observatory score.
2. Set in one place:
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains`. Blocks plain HTTP that long: get HTTPS on every subdomain first, or raise it from `max-age=300`.
   - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()` plus others unused
   - `Cross-Origin-Opener-Policy: same-origin` (`same-origin-allow-popups` if login popups break)
   - `Cross-Origin-Resource-Policy: same-origin` (`same-site` for files subdomains share; omit for other sites)
   - Remove `X-Powered-By`, detailed `Server` and obsolete headers.
   - Optional: private APIs refuse `Sec-Fetch-Site: cross-site` except navigations, allow it missing, keep CSRF and frame protection.
3. Session cookies: `Secure; HttpOnly; SameSite=Lax; Path=/` (`Strict` if cross-site links needn't stay logged in), an expiry, and a `__Host-` prefix unless subdomains need `Domain`. Check the auth library's defaults.
4. CORS: none for own site only. Otherwise exact origins with `Vary: Origin`; never `null`, or `*` with credentials.
5. CSP, first as `Content-Security-Policy-Report-Only` (not `<meta>`):

```
default-src 'self'; script-src 'nonce-{RANDOM}' 'strict-dynamic'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://YOUR-API; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'; upgrade-insecure-requests; report-to csp; report-uri /csp-reports
```

   Send `Reporting-Endpoints: csp="https://YOUR-SITE/csp-reports"`.
   - Per-request pages: new nonce per response, only on your template's scripts, with `Cache-Control: private` so CDNs can't share it.
   - Static or cached: swap only the nonce for each script's `'sha256-...'`, plus matching `integrity="sha256-..."` on every `<script src>`, rebuilt on change.
   - Neither: `script-src 'self'` plus exact third-party domains (also `frame-src`, `connect-src`), no wildcards.
   - No `onclick=` or `javascript:`. Scripts never get `'unsafe-inline'`, nor the `unsafe-` keyword that lets text run as code. Unquoted keywords silently fail. Run CSP Evaluator.
6. Try every main page and flow with DevTools open; with traffic, collect reports about a week. Allow only what's needed, then drop `-Report-Only`. Update it for new third-party scripts.
7. Recheck preview, then live, including a 404. Put before and after in the PR. Add the headers to `security-check`'s list.

Also fix the code:
- User text: `textContent`, not `innerHTML`; sanitize HTML and SVG (DOMPurify). No user-uploaded CSS (`url(...)` can leak data). Never in scripts, styles, URLs or anything that runs text as code.
- User links: only `https:`, `http:`, `mailto:`.
- CDN scripts: `integrity` and `crossorigin`. Risky widgets: `<iframe sandbox>`.
- GET never changes data. Cookie logins: check `Origin` or a CSRF token on every change.

**Theirs to decide:** third-party scripts kept; HSTS `preload` (hard to undo).

**Next:** `stop-bots-and-spam`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
