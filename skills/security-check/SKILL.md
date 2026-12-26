---
name: security-check
description: 'Check a code change for security holes before merging. Say "is this code safe", "security review". Use automatically before merging code that touches data access, login, forms, APIs, uploads, packages or secrets.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: appsec-engineer
---

# Security check

> **In plain English:** Read a change before it merges and look for the ways an attacker could misuse it. Think of a building inspector walking each room with a checklist: every item on it (outlet covers, fire exits, lock types) is there because a real fire or break-in happened once.
>
> **Use it when:** a change touches data access, login, user input, server routes, uploads, packages, config or secrets.
> **You get:** a findings list, worst first, each with the attack, the fix and a test; plus an "areas checked" line.
> **Usually takes:** 20 to 60 minutes per pull request.
> **Phase:** Build, Ship

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define security rules, a threat model, a data classification or a review checklist, apply those first and use this skill for anything they don't cover.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Any diff that touches who can see or change data, login or sessions, user input, a server route or action, a webhook, a file upload, a server-side fetch of a URL, a redirect, a dependency, config, headers or secrets, or messages between windows or iframes.
- Before merging to the main branch, and when the user asks for a security review.

Skip the full review for pure styling or copy changes. Still glance for secrets in the diff.

**Match checks to risk.** Running every skill on every change is itself a problem: it buries the important checks.

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

**New trust boundary? Threat model first.** If the diff adds a new place where data crosses between different levels of trust (a new public endpoint, a new third-party integration, a new iframe or popup, a new role, a new kind of stored data), run `what-could-go-wrong` before this review. A line-by-line review catches code that doesn't match a good design (a security bug). It does not catch a design that is wrong (a design flaw).

## Workflow

Copy this checklist into the response and tick it off:

```
Security review:
- [ ] 1. Read the diff plus the code it calls; list its security controls and integration points
- [ ] 2. New trust boundary? If yes, run what-could-go-wrong first
- [ ] 3. Walk the 12 areas below using references/security-review-checklist.md
- [ ] 4. Confirm every finding by reading the code path (scanner output is a hint, not a finding)
- [ ] 5. Write each finding: where, rule, concrete attack, severity, fix, how to verify
- [ ] 6. Check, fix, re-check: re-review, re-run tests, add an abuse test per finding
```

### 1. Read enough context, then map the controls

Open the files the diff calls into: the data access layer, the auth helpers, the route that receives the form. Many flaws live in what the new code assumes about old code. Note anything you assumed but couldn't see.

Then list two things before judging anything:
- **Security controls** the change adds or relies on: authentication (who are you), authorization (what may you do), session handling, input validation, output encoding, security config (headers, cookies, crypto settings).
- **Integration points**, where two parts meet: browser to API, API to database, service to service, app to log store, app to third-party API. Controls belong at these seams, so they get the closest look.

For each place that needs a control, ask three questions in order:
1. Is there a control?
2. Is it the right kind for this context?
3. Is it configured correctly?
**Follow one piece of input all the way.** Pick what a stranger can send and ask at each stop: *arriving* (is it what we expect? if not, refuse with a helpful message), *changing something* (check it's really them, and really theirs), *shown on a screen* (is it made harmless?), *going into the database* (sent as a value, not glued in?), *sent to another site* (is that site on our list?).

Use the project's threat model, security requirements or security user stories, if any, to know where controls should be.

### 2. Trust boundary check

Apply the "new trust boundary" test above. If it triggers, pause the review, run `what-could-go-wrong`, then come back.

### 3. The twelve areas

Each rule says the attack it stops. The full question list is in `references/security-review-checklist.md`.

**1. Access control and tenant isolation**
- Rule: deny by default. Check permission on the server for every request and every record, using the signed-in user's identity, never an ID or role sent by the client. Re-check on internal service-to-service calls too. Access rules have a test with two different users or companies.
- Stops: a user changes an ID in the request and reads or edits another customer's records (insecure direct object reference, IDOR).
- **A filter is not a lock.** `where team_id = ...` in every query works until one query forgets it. There must also be a rule that refuses the wrong team's rows, whatever the query says (row rules in the database). Prove it: signed in as team 1, ask for team 2's id, expect nothing.

**2. Injection**
- Rule: build database queries with parameters (placeholders the database fills in safely), never by gluing strings together. Never pass user input to a shell, `eval` or a template compiler.
- Stops: input like `' OR 1=1 --` rewriting your query (SQL injection).
- **The spots parameters can't cover:** a sort column or table name chosen by the visitor. Match it against a short list of allowed names.

**3. Output encoding**
- Rule: let the framework escape output (turn `<` into harmless text), including data read back from your own database. Treat every escape hatch (`innerHTML`, `dangerouslySetInnerHTML`, "unsafe HTML" helpers) as a finding unless the HTML is sanitized with a maintained sanitizer.
- Stops: a comment containing a script runs in other users' browsers and steals their session (cross-site scripting, XSS).

**4. Input validation**
- Rule: validate on the server against an allowlist schema: type, size, format, and whether the value makes business sense. Reject bad input rather than trying to clean it. Headers, cookies, URL values, API responses and your own database count as input. Recompute prices and totals on the server. Uploaded files are renamed, size and type checked, and stored away from the app.
- **JavaScript objects from user JSON**: never deep-merge or copy user-sent JSON straight into an object. Allow only known keys (a schema does this), reject `__proto__`, `constructor` and `prototype`, and use a `Map` or `Object.create(null)` for lookups keyed by user text.
- Stops: someone skips the form and sends a negative quantity, a price of 0.01, or a script disguised as an image straight to the API; or sends `{"__proto__": {"isAdmin": true}}` and every object in the app suddenly has `isAdmin` (prototype pollution).

**5. Authentication and sessions**
- Rule: use a proven auth provider. Same message for "wrong user" and "wrong password". Session cookies are `Secure` (HTTPS only), `HttpOnly` (scripts can't read them) and `SameSite` (not sent from other sites); session IDs never in URLs. New session ID after login or privilege change; sessions expire. Log out on the server. Ask for the password again before changing email or password. No state changes on GET requests.
- Stops: account guessing, session theft or fixation (an attacker plants a session ID before you log in), and a link on another site that silently performs an action as the user (cross-site request forgery, CSRF).

**6. Secrets**
- Rule: no secret in client code, browser-exposed variables, git, logs or error messages. Server-only keys stay on the server, ideally in a secret store. One hard-coded secret means searching the whole codebase for more.
- Stops: anyone opening browser dev tools or the repo history and getting a master key to the database.

**7. Dependencies and supply chain**
- Rule: commit the lockfile (the file pinning exact package versions) and install from it in CI. Review new packages (name spelling, maintainer, install scripts). Run a dependency scanner (software composition analysis, SCA) on every build and on a schedule. Pin third-party scripts, and give CDN scripts an `integrity` hash.
- Stops: a typo-named, hijacked or newly vulnerable package running attacker code on your server or in your users' browsers.

**8. Cross-window messaging**
- Rule: send `postMessage` to an exact origin (site address), never `*`. On receive, compare `event.origin` to an exact allowlist (no "contains" checks). Parse the message as data with a schema; never feed it to `innerHTML` or `eval`.
- Stops: any site that can frame or open your page sending it fake messages, or `yoursite.com.evil.example` passing a loose origin check.

**9. Security logging**
- Rule: log sign-in success and failure, access denied, validation failures on sensitive actions, and permission and admin changes, each with who, what, when, where and outcome. Never log passwords, tokens, session IDs, keys or personal data. Strip line breaks and cap the length of user text before logging.
- Stops: nobody being able to tell what was accessed after an incident, or an attacker forging fake log lines.

**10. Errors and failure states**
- Rule: show users a generic message and log the details on the server. A global error handler catches anything missed. On failure, deny and roll back (fail closed); never leave half-done work. Lock or re-check records that two requests could change at once.
- Stops: error pages handing an attacker your table names; a crash mid-payment leaving an order paid but unrecorded; two fast requests spending the same balance twice (race condition).

**11. Server-side requests, redirects and parsing**
- Rule: fetch only URLs on an allowlist of hosts and schemes; never build internal calls from user-supplied URLs. Redirect only to an allowlist. Don't deserialize objects (rebuild code objects from data) from untrusted sources; parse plain data formats with a schema, and turn off external entities and DTDs in XML parsers. XML hides in more places than it looks: SVG uploads, Word and Excel files, PDF form data, and your own server building XML to send to an older partner system (an accounting, CRM or government SOAP service). Prefer JSON where you have a choice.
- Stops: the server being tricked into calling internal services or cloud metadata for the attacker (server-side request forgery, SSRF); a login link bouncing users to a phishing site (open redirect); an uploaded SVG or XML file telling the parser to read the server's own files and send them back (XML external entities, XXE).

**12. Security configuration and attack surface**
- Rule: security headers set: Content Security Policy (CSP, a header listing where scripts may load from) without a permanent `unsafe-inline`, HSTS (always use HTTPS), `X-Content-Type-Options: nosniff`, and framing limited. Unfinished or unused features, routes and HTTP methods are removed, not just hidden. Admin functions are separated from user functions.
- Stops: injected script loading the rest of its payload from another site; a greyed-out button's half-built endpoint still answering requests.

### 4. Confirm before reporting

Scanners (static analysis, SAST, and dependency alerts) produce many false positives (alarms that aren't real). Treat each hit as a place to read, not a finding. For a vulnerable dependency, check whether the code actually reaches the vulnerable part before rating it. Never hand unconfirmed tool output to the team as findings: false alarms cost their trust.

### 5. Write findings

For each finding give:
- **Where:** file and line.
- **Rule** broken (from the twelve areas).
- **Attack:** one concrete sentence. "A signed-in user from company A sends `companyId=B` to `/api/invoices` and gets company B's invoices" beats "IDOR risk".
- **Severity:** Critical (data exposure or takeover, easy to exploit), High (serious but needs a condition), Medium (defense in depth missing, meaning a backup layer of protection), Low (hygiene).
- **Fix:** the smallest change that closes it.
- **Verify:** the test or check that proves it's closed.

If an area applies and has no findings, say "checked, none found" so the reader knows it was looked at.

### 6. Check, fix, re-check

1. After fixes, re-read the changed lines and re-run the tests.
2. Confirm each "verify" step passes.
3. Turn each finding into an abuse test (a negative test that sends the bad input and expects a rejection), so the bug can't quietly come back.
4. Search the codebase for the same mistake elsewhere. The same pattern is usually repeated.
5. **Size the proof to the finding.** Critical and High: try the real attack against the fix, in the test copy. Medium and Low: the test from step 3 and one normal try in the app are enough. Don't build a pretend database or a second copy of the app for a small fix. Before starting, say what you'll check and about how long (`../ask-the-crew/references/know-when-to-stop.md`).

## Output

A findings list, most severe first, then a short "areas checked" line. Use the structure in `references/security-review-checklist.md` (last section).

**In chat:** the verdict first, then the top 1 to 3 fixes in plain words, what was checked, and an honest "Not checked" list. For each fix say what a stranger could do today, on which page.

**Write down that it happened.** Add a dated line to `docs/security-reviews.md` (or the tracker): what was reviewed (branch or commit), what was found and fixed, what is still open, what wasn't checked. Never put a working attack, a key or a customer's details in it. If the code is public, keep this list somewhere private instead: open holes are a map for attackers. Why: the next session can't see this chat, so it would either repeat the review or wrongly think it never happened. Read that file at the start of a review, and look only at what changed since.

## Common mistakes

- **Reviewing only the diff lines.** The flaw is often in the helper the new code trusts.
- **"It's internal, so it's trusted."** Internal APIs, your own database and other services are input too. An attacker with one foothold uses the unchecked internal path.
- **Something about one person kept outside the request.** On hosts that reuse a running copy, a variable at the top of a server file can show one customer's data to the next.
- **Forgetting that error answers need protection too:** same headers, no caching, no details.
- **"The table has access rules, so it's fine."** A wrong rule fails silently. Ask for the two-user test.
- **Trusting anything from the browser:** IDs, roles, prices, "isAdmin", hidden fields.
- **Using the OWASP Top 10 as the whole checklist.** It's an awareness list of common risks, not a standard. Logic flaws and anything not on it still count.
- **Letting a scanner be the review, or forwarding its raw output.** Tools catch known patterns, not logic like "the client decides the price", and they raise false alarms.
- **Vague findings.** "Possible XSS" gets ignored; a concrete attack gets fixed.

## Stays human

Claude reviews and explains. People decide:
- Accepting a risk or merging with an open finding, and who owns it (in writing, by someone with the authority to accept it).
- Turning off a security check, rule or scanner.
- What customer data may be stored (see `legal-check`).
- Whether and how a weakness or incident is disclosed.

## Next step

- Findings need abuse tests → `test-first`.
- Review clean → `is-it-done`, then `ship-it` before release.
- A real leak or exposed key found in production → `its-broken` now.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
