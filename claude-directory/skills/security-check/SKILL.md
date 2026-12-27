---
name: security-check
description: 'Check a code change for security holes before merging. Say "is this code safe", "security review". Use automatically before merging code that touches data access, login, forms, APIs, uploads, packages or secrets. Start this skill first, before you read code, whenever the user asks if their code or app is safe or secure.'
---

# Security check

Read a change before it merges and look for ways to misuse it. For anything touching data access, login, input, routes, webhooks, uploads, server fetches, redirects, packages, config, headers, secrets or iframes. Styling only: just glance for secrets. Project rules and threat model win. First read `../ask-the-crew/references/plain-talk.md` and the project state. Read `docs/security-reviews.md` if it exists and look only at what changed since.

Touches login, permissions, personal data, money or tenants? Also `what-could-go-wrong` and `check-database`. New trust boundary (public endpoint, integration, iframe, role, new stored data)? Run `what-could-go-wrong` **before** this.

## Steps (copy as a checklist)
1. Read the diff and the code it calls (data layer, auth helpers, receiving route). List its controls and the seams (browser/API, API/database, service/service, logs, third party). For each: is there a control, the right kind, set up correctly? Follow one stranger's input all the way: arriving, changing something, shown, into the database, sent on.
2. Walk the 12 areas. A "no" is a finding unless the risk is accepted in writing. Say which you skipped.
3. Confirm each by reading the code path. Scanner hits are places to look. Vulnerable package: is the bad part reached?
4. Write findings, worst first.
5. After fixes: re-read, re-run tests, add an abuse test per finding (bad input, expect refusal), search for the same mistake elsewhere. Critical and High: try the real attack on the test copy. Medium and Low: the test and one normal try; no fake database or app copy for a small fix. Say first what you'll check and how long (`../ask-the-crew/references/know-when-to-stop.md`).

## The 12 areas
**1. Access control** (someone reads or changes another's data)
- Every route, action, handler, webhook, internal call and job checks who is calling and whether they may, on the server, every request. Deny by default.
- Ownership of the specific record, not the type. User and company ID from the session, never body, URL or hidden field.
- Database rules back it up; a `where team_id` filter isn't a lock. Tested with two users or companies.
- Admin checked on the server, in its own routes. Checks live in one helper. Keys that bypass rules only where code checks itself.
- Rate limits on login, reset, invites, anything that sends email or costs money.

**2. Injection:** parameterized queries only. No input in shell, `eval`, `new Function`, templates or dynamic `import`. Sort columns and table names from a fixed list.

**3. Output (XSS):** framework escaping, also for data from your own database and echoed errors. `innerHTML`, `document.write`, `dangerouslySetInnerHTML`, `v-html` need a reason and a maintained sanitizer (DOMPurify) applied last. User URLs `https:` only, no `javascript:`. Encode for the context.

**4. Input and uploads**
- Server schema first: type, size, format, range, sensible for the business. Reject, don't clean. Headers, cookies, webhooks, API replies and your own rows are input too.
- Prices, totals, discounts and permissions recomputed on the server.
- User JSON: known keys only, never deep-merged; reject `__proto__`, `constructor`, `prototype`.
- Uploads: allowlisted type, size cap, server-made name and path, stored where it can't run, scanned if possible.

**5. Login and sessions**
- Proven provider. Same message for wrong user and password; sign up and reset don't leak it. Slow salted hash (bcrypt, scrypt, Argon2).
- Cookies `Secure`, `HttpOnly`, `SameSite`; no session ID in URLs; new ID after login or role change; idle and absolute expiry; server-side logout.
- Password again before email, password, payment or deletion. MFA available, required for admins and staff if the project says so; security questions don't count.
- No state change on GET. CSRF token on, plus `Origin` check.

**6. Secrets:** none in client code, public-prefixed variables, git, tests, logs or errors. Found one? Search for more. Ever committed? Rotate it (new key, old one revoked); deleting it, even from history, isn't enough. Secret store with limited access; secret scanner on.

**7. Packages:** lockfile committed, `npm ci` in CI. New package: spelling, maintainer, install scripts, needed? Scanner on every build and weekly. Supported framework versions. CDN scripts pinned with `integrity`. Pipeline settings protected.

**8. `postMessage`:** exact target origin, never `*`. Exact `event.origin` match, no `includes` or `startsWith`. Schema-parse; keep out of `innerHTML` and `eval`; recompute what matters on the server.

**9. Security logs:** sign-ins, lockouts, denials, validation failures on sensitive actions, permission, admin and export actions, with who, what, when, where, outcome. No passwords, tokens, keys or personal data. Strip line breaks, cap length. Protected from editing; repeated failures alert.

**10. Errors:** generic message plus reference ID; no stack traces, SQL, paths or versions. Global handler. Fail closed and roll back. Lock or re-check records two requests can change at once (balance, stock, coupons).

**11. Server fetches, redirects, parsing**
- Fetch only allowlisted `https:` hosts; block internal and metadata addresses, after redirects and DNS too. Least access for the caller. Don't echo the response.
- Redirect only to an allowlist. No untrusted serialized objects.
- XML (SVG, DOCX, XLSX, PDF forms, SOAP, XML you build from user values for partners): external entities and DTDs off.

**12. Configuration:** CSP from `default-src 'self'`, no lasting `unsafe-inline`; `frame-ancestors`; HSTS; `nosniff`; `Referrer-Policy`; no `X-Powered-By`; also on error replies, uncached. Unused routes, features and methods removed, not hidden. No sensitive data in hidden fields or URLs. No production data in test.

Easy to miss: a top-level server variable leaking one customer to the next; "it's internal, so it's trusted"; logic flaws no list names.

## Report
```
Security review: <name>
1. [Critical|High|Medium|Low] <file>:<line> - <rule>
   Attack: <who does what, gaining what>
   Fix: <smallest change>
   Verify: <abuse test>
Checked, none found: / Skipped: / False alarms: / Assumptions: / Threat model needed?
```
Critical: easy exposure or takeover. High: serious but needs a condition. Medium: missing backup layer. Low: hygiene. In chat: verdict first, top 1 to 3 fixes in plain words (what a stranger could do today, on which page), what was checked, an honest "Not checked".

Add a dated line to `docs/security-reviews.md` or the tracker: what was reviewed, found, fixed, open, unchecked. No working attacks, keys or customer details; keep it private if the code is public.

**Theirs to decide:** accepting a risk or merging with an open finding (in writing, by a named owner with authority), turning off a check, what data to store (`legal-check`), disclosure.

**Next:** `test-first` for abuse tests; `is-it-done`, `ship-it`; a live leak or exposed key: `its-broken` now.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
