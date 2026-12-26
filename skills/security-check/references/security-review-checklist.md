# Security review checklist

The full question list behind the `security-check` skill, one section per area, each with the attack it stops. Use it during a review, then report with the format at the end.

## Contents
- How to use this list
- 1. Access control and tenant isolation
- 2. Injection
- 3. Output encoding
- 4. Input validation and file uploads
- 5. Authentication and sessions
- 6. Secrets
- 7. Dependencies and supply chain
- 8. Cross-window messaging
- 9. Security logging
- 10. Errors and failure states
- 11. Server-side requests, redirects and parsing
- 12. Security configuration and attack surface
- Confirming findings and turning them into tests
- Findings report format

## How to use this list

Walk only the areas the diff touches, but say which ones you skipped and why. Each question has the attack it stops in *italics*. A "no" is a finding unless the project documents an accepted risk.

For every place that needs a control, the three questions are: is there one, is it the right kind for this context, is it configured correctly. A control that exists but is the wrong kind (a denylist, which blocks known-bad values, where an allowlist, which accepts only known-good values, belongs; HTML encoding inside a JavaScript string) is still a finding.

## 1. Access control and tenant isolation

*Stops: one user or company reading or changing another's data; a normal user doing admin things.*

- [ ] Is every new route, server action, API handler and webhook checked for "who is calling" and "may they do this", on the server?
- [ ] Is access denied by default, with explicit allows?
- [ ] Is ownership checked for the specific record (this invoice belongs to this company), not just the record type?
- [ ] Does the code take the user or company ID from the verified session, never from the request body, URL or a hidden field?
- [ ] Is permission re-checked on every request and page load, not just once at login or on the first screen?
- [ ] Do internal calls (service to service, API to API, background jobs) authenticate and check permission too, rather than trusting anything "inside the network"?
- [ ] Are new tables covered by database-level access rules where the stack supports them (for example, Postgres row-level security), with a test using two different users or companies (one allowed, one denied)?
- [ ] Are admin-only actions checked for the admin role on the server, not just hidden in the UI? Are admin functions kept in their own routes or module, apart from normal user features?
- [ ] Are authorization checks centralized (one helper or policy layer) rather than hand-written per route, where drift creeps in?
- [ ] Are server-only keys that bypass access rules used only where the code does its own permission check?
- [ ] Are sensitive actions rate-limited (login, password reset, invites, anything that sends email or costs money)?

## 2. Injection

*Stops: input that changes the meaning of a query or command (SQL injection, command injection).*

- [ ] Are all database queries parameterized or built with a query builder or ORM, with no string concatenation of user input?
- [ ] If raw SQL is used, are values passed as parameters, not interpolated?
- [ ] Is user input ever passed to a shell command, `eval`, `new Function`, a template compiler or a dynamic `import`? If yes, it's a finding.
- [ ] Are dynamic column or table names picked from a fixed list, never taken from input?

## 3. Output encoding

*Stops: cross-site scripting (XSS), where attacker text runs as code in another user's browser.*

- [ ] Is output rendered through the framework's normal escaping?
- [ ] Is data read from your own database or from an API encoded on the way out too? Stored XSS is attacker text that was saved earlier and served later.
- [ ] Any `innerHTML`, `outerHTML`, `document.write`, `dangerouslySetInnerHTML`, `v-html`, `bypassSecurityTrust*` or "unsafe HTML" helper? Each needs a reason and a maintained sanitizer (a library that strips dangerous HTML; OWASP recommends DOMPurify), applied last, with no edits after sanitizing.
- [ ] Are user-supplied URLs checked to be `https:` (or an allowlist) before going in `href` or `src`, so `javascript:` links can't run?
- [ ] Is text going into a different context (HTML attribute, JavaScript, CSS, URL) encoded for that context? Nested contexts (user text inside a JavaScript string inside an HTML event handler) need both layers; better to avoid them.
- [ ] If an error message echoes the user's input back, is that echo encoded?

## 4. Input validation and file uploads

*Stops: tampered requests that skip the form, oversized input, values the business logic never expected, and malicious files.*

- [ ] Does every server entry point parse input with a schema that says what IS allowed: type, size, format, range or enum, and whether the value is reasonable for the business (a birth date in the last 120 years, a quantity above zero)? Denylists ("block these characters") don't count as the main check.
- [ ] Is validation the first thing done with the input, before it is used anywhere?
- [ ] Is bad input rejected, with a message saying what format is expected, rather than silently "cleaned"? Sanitizing functions become something everyone relies on, and attackers learn to shape input that passes through them.
- [ ] Is everything from outside the code treated as input: form fields, URL parameters, headers, cookies, hidden fields, API responses, webhook bodies, config the app doesn't own, and rows from your own database?
- [ ] Are browser-side checks treated as user experience only, with the server repeating them? (A proxy tool edits the request after the browser's checks run.)
- [ ] Are prices, totals, discounts and permissions recomputed on the server from trusted data, with the client sending only choices (IDs, quantities)?
- [ ] File uploads: prefer a well-maintained upload component. Is the type checked against a short allowlist of low-risk types, the size capped, the file renamed by the server, the storage path chosen by the server (never by the user), and the file stored where it can't be executed or served as your own page? Is it scanned for malware where the stack allows?
- [ ] Remember: validation reduces risk but is not the main defense against injection or XSS. Sections 2 and 3 still apply.

## 5. Authentication and sessions

*Stops: account guessing, session theft or fixation, and cross-site request forgery (CSRF).*

- [ ] Is authentication handled by a proven provider or library, not home-made?
- [ ] Does a failed login say the same thing whether the user exists or not? Do sign-up and password reset avoid giving the answer away instead? (If they reveal it anyway, the generic login message buys little; note that as a design decision.)
- [ ] Is the current password required before changing email, password or other sensitive account details?
- [ ] Is multi-factor authentication (MFA) available, and required for admins and staff where the project decided so? Are the factors truly different kinds (something you know plus something you have), not a password plus security questions? Security questions are not a factor; their answers are often public.
- [ ] Are passwords stored only with a slow, salted password hash (a one-way scramble with a random extra value per user, so stolen hashes are hard to crack) from a maintained library (for example bcrypt, scrypt or Argon2), never encrypted or plain?
- [ ] Do session cookies set `Secure`, `HttpOnly` and `SameSite` (`Strict` or `Lax`)?
- [ ] Are session IDs kept out of URLs, generated by the framework's random generator, and used only for the session (not reused as account or order IDs)?
- [ ] Is the session ID renewed after login, re-authentication or any privilege change? Does the app refuse a session ID it never issued?
- [ ] Do sessions expire (idle and absolute timeouts), and does logout end the session on the server, not just delete the cookie?
- [ ] Do state-changing actions use POST (or the framework's protected mechanism), never GET? Is the framework's CSRF protection (anti-CSRF token: a secret value the form must send back, which other sites can't know) turned on? As a second layer, does the server check that the request's `Origin` or `Referer` is your own site? For high-value actions (payments, account deletion), is re-authentication required?

## 6. Secrets

*Stops: a leaked key handing an attacker the database, the email account or the cloud bill.*

- [ ] No keys, tokens, passwords or connection strings in the diff, tests, fixtures, comments or docs?
- [ ] If one hard-coded secret or value turns up, has the whole codebase been searched for more? Hard coding is a habit, rarely a one-off.
- [ ] No server secret in client code or in variables the framework exposes to the browser (for example, names with a public prefix)?
- [ ] No secret printed in logs, error messages or analytics events?
- [ ] Are secrets read from the platform's secret store or environment settings, with access to that store limited and logged?
- [ ] Is a secret scanner (for example gitleaks, or the Git host's secret scanning and push protection) running on commits or in CI?
- [ ] If a secret was ever committed: it has been rotated. Removing it from history is not enough.

## 7. Dependencies and supply chain

*Stops: malicious or vulnerable third-party code running in your server or your users' browsers.*

- [ ] Is the lockfile committed and changed only on purpose, and does CI install exactly from it (for example `npm ci`)?
- [ ] For each new package: is the name spelled right (typo-named packages are a known attack), is it maintained, does it run install scripts, and is it really needed? Fewer dependencies means less inherited risk.
- [ ] Does a dependency scanner (software composition analysis, SCA) run on every build and on a schedule (weekly at least)? Code that hasn't changed can still become vulnerable when a new flaw is published.
- [ ] Are new high-severity alerts addressed, after checking whether the code reaches the vulnerable part?
- [ ] Are frameworks and runtimes on a supported, recent version, not an old or abandoned one?
- [ ] Do scripts loaded from a CDN pin an exact version and carry an `integrity` hash with `crossorigin="anonymous"` (Subresource Integrity: the browser refuses the file if it was changed), or are they bundled instead?
- [ ] Are CI and deploy settings protected (who can change the pipeline, where its secrets live)? Is infrastructure-as-code config (server and cloud setup written as files) reviewed and scanned like app code?

## 8. Cross-window messaging (iframes, popups, `postMessage`)

*Stops: another site sending your page fake messages, or reading messages meant for you.*

- [ ] Does every `postMessage` call name an exact target origin, never `*`?
- [ ] Does every message listener compare `event.origin` to an exact allowlist, with no `includes`, `indexOf`, `startsWith` or regex shortcuts?
- [ ] Is every message parsed as data with a schema before use?
- [ ] Is message content kept out of `innerHTML`, `eval` and similar (use `textContent`)?
- [ ] Do messages carry only what's needed (IDs and choices), with the receiving server recomputing anything that matters, like prices?

## 9. Security logging

*Stops: an incident nobody can reconstruct, and forged log entries.*

- [ ] Are these logged: sign-in success and failure, lockouts, access denied, validation failures on sensitive actions, user and permission changes, data exports, key use and rotation, and unexpected errors?
- [ ] Does each security log entry say what happened, when (timestamp), where (route or URL), from where (source IP; if taken from `X-Forwarded-For`, only trusted from your own proxy), the outcome, and who (user ID) where known?
- [ ] Are passwords, session IDs, access tokens, keys, connection strings and personal data kept out of logs? Check combinations too: fields that are harmless alone can identify a person together.
- [ ] Is user-supplied text encoded, stripped of line breaks and other non-printable characters, and capped in length before logging? Logs are read by tools and people, so they are an attack channel too.
- [ ] Are logs access-controlled, protected from editing by the people whose actions they record, sent somewhere central, and actually readable by whoever responds to incidents?
- [ ] Do repeated security failures (many failed logins, many access denials) raise an alert, not just a log line?

## 10. Errors and failure states

*Stops: errors that hand an attacker a map of your system, half-finished transactions, and race conditions.*

- [ ] Do users see a generic error message, with details logged on the server? Can a support person find the details from a reference ID in the message?
- [ ] No stack traces, SQL, file paths, library versions or internal IDs in responses?
- [ ] Is there a global error handler that catches anything the code didn't handle, so the app never lands in an unknown state?
- [ ] Do errors fail closed (deny access, don't complete the action) rather than open?
- [ ] If a multi-step change fails partway, is everything rolled back (a database transaction or an explicit undo), and anything opened closed?
- [ ] Where two requests could change the same record at once (balances, stock, coupon use, "only once" actions), is the record locked, updated atomically, or checked again inside the transaction? Is a step that depends on another step checking that the first one finished?

## 11. Server-side requests, redirects and parsing

*Stops: server-side request forgery (SSRF), open redirects, and code execution through unsafe parsing.*

- [ ] Does the server ever fetch a URL that came from a user, a webhook or an API response (image fetchers, link previews, import-from-URL, webhooks you call)? If yes: is the host checked against an allowlist, the scheme limited to `https:` (no `file:`, `gopher:`, `ftp:`), and internal addresses and cloud metadata endpoints (internal addresses that hand out the server's cloud credentials) blocked, including after redirects and DNS resolution?
- [ ] Are internal calls built from fixed configuration, never from URL parameters the user can edit?
- [ ] Does the service account making outbound calls have only the network and data access it needs, so a successful SSRF reaches little?
- [ ] Is the fetched response validated before use, and never echoed back to the user unchanged?
- [ ] Do redirects and "return to" parameters only go to an allowlist of paths or domains?
- [ ] Is any serialized object (language-native object formats, pickled data; loading them can run code) accepted from an untrusted source? If yes, it's a finding. Parse plain JSON (or similar) with a schema instead. If signed data must be accepted, is the signature checked before parsing?
- [ ] Is user JSON validated against a schema with known keys only, never deep-merged into existing objects, with `__proto__`, `constructor` and `prototype` rejected (prototype pollution)?
- [ ] Does anything parse XML-like input (SVG, DOCX/XLSX, PDF forms, SOAP replies), including XML your server builds from user values for a partner system?
- [ ] Are XML parsers configured with external entities and DTD processing turned off (XML external entities, XXE: XML that tells the parser to read local files or call other servers)?

## 12. Security configuration and attack surface

*Stops: missing browser defenses, forgotten features that were never secured, and admin functions reachable by users.*

- [ ] Is a Content Security Policy set, starting from `default-src 'self'`, with `unsafe-inline` for scripts only as a temporary step? Is `frame-ancestors` (or `X-Frame-Options`) set to limit who can frame the site?
- [ ] Are `Strict-Transport-Security` (HSTS: always use HTTPS), `X-Content-Type-Options: nosniff` and a `Referrer-Policy` (for example `strict-origin-when-cross-origin`) set? Is the deprecated `X-XSS-Protection` left off? Is a version-revealing header (like `X-Powered-By`) removed?
- [ ] Are unfinished, disabled or unused features, routes and endpoints removed from what ships, not just hidden or greyed out?
- [ ] Are unused HTTP methods refused by the server or framework?
- [ ] Is sensitive data kept out of hidden form fields and URL parameters?
- [ ] Is admin functionality separated from user functionality (own routes or app, own checks, ideally MFA)?
- [ ] Is production data kept out of development and test environments (masked or fake data used instead)?

## Confirming findings and turning them into tests

- Scanner and pattern-match hits are hints of where to read. Confirm each by tracing the real code path before reporting it.
- For dependency alerts, check whether the vulnerable function is actually called, and whether other code already blocks the attack.
- Every confirmed finding gets a negative ("abuse") test: copy a normal test, feed it the malicious input (a script tag, a second company's ID, an oversized value, a disallowed URL), and assert it is rejected. That test becomes security regression coverage.
- After fixing, search for the same pattern in the rest of the codebase.

## Findings report format

```
Security review: <PR or change name>

Findings (most severe first)
1. [Critical] <file>:<line> - <rule>
   Attack: <who does what, gaining what>
   Fix: <smallest change>
   Verify: <abuse test or check>

Areas checked, none found: <list>
Areas skipped (not touched by this diff): <list>
Scanner hits dismissed as false positives: <list with one-line reason, or "none">
Assumptions not verified: <list, or "none">
Threat model needed? <yes: new trust boundary at ... / no>
```

---

*See also: OWASP Top 10 (current edition) and OWASP Cheat Sheet Series: Authorization, Query Parameterization, Cross Site Scripting Prevention, Input Validation, File Upload, Authentication, Password Storage, Session Management, Cross-Site Request Forgery Prevention, Server-Side Request Forgery Prevention, Unvalidated Redirects and Forwards, Deserialization, XML External Entity Prevention, Secrets Management, NPM Security, HTML5 Security (Web Messaging), HTTP Headers, Logging, Error Handling; MDN "Subresource Integrity"; GitHub Docs on secret scanning.*
