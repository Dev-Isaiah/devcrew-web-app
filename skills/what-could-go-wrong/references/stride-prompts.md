# STRIDE question bank

Questions to ask for each STRIDE threat type, used in step Q2 of `what-could-go-wrong`. STRIDE stands for Spoofing (pretending to be someone), Tampering (changing data), Repudiation (denying you did something), Information disclosure (data leaking), Denial of service (making it unavailable) and Elevation of privilege (gaining powers you weren't given).

## Contents
- Which letters apply to which element (and the exit check)
- Questions per letter, with common web-app mitigations
- Cross-window messaging (iframes, popups)
- Accounts and identity (sign-up, login, recovery, termination)
- APIs: what the trusted side must do
- Cloud, hosting and third-party services
- Bypass pass: threats against your mitigations

## Which letters apply to which element

Microsoft's "STRIDE per element" idea: not every threat applies to every kind of element. The element in the row is the **victim**, not the attacker. Spoofing someone's network connection is a spoof of the endpoint process, so it goes on the process's row.

| Element | S | T | R | I | D | E |
|---|---|---|---|---|---|---|
| External entity (user, other system) | yes | | yes | | | |
| Process (your code, a function, an API route) | yes | yes | yes | yes | yes | yes |
| Data store (database, bucket, cache, log) | | yes | sometimes (logs) | yes | yes | |
| Data flow (a request, a message, a webhook) | | yes | | yes | yes | |

**Exit check:** at least one threat per "yes" box for every element in the diagram. That works out to roughly five threats per element on average. Fewer means you're not done; reaching it doesn't prove completeness. The table is a starting point: if your system has a kind of risk it doesn't prompt for (privacy, abuse of free accounts), add a row or column.

## Spoofing (authentication)
- How does this element know who is calling? Could someone replay a token, forge a webhook or reuse a link?
- Are webhooks and service-to-service calls signed or authenticated, not just "secret URL"?
- Could someone pretend to be **your** site or service to your users (look-alike domain, fake security email)? Do you use one consistent domain and HTTPS everywhere?
- Is the client making security decisions the server trusts? A modified client, or a script with no browser at all, can say anything.
- Can the account recovery or "change email/phone" path be used to take over an account? It is a second login door.
- Mitigations: a proven auth provider (never home-made), multi-factor for staff and admins with truly independent factors, signed webhooks, short-lived tokens, re-authentication before sensitive changes.

## Tampering (integrity)
- Can a client change a value the server trusts: price, total, quantity, user ID, company ID, role?
- Can someone alter data in transit or at rest? Can third-party code (CDN scripts, packages, remotely included files) be swapped, including by breaking into the third party?
- Does the code check a value and then use it later, after the caller had a chance to change it (time of check, time of use, often written TOCTOU)? Copy the input in, validate the copy, use the copy.
- Can caches, links or redirects be altered so users get the wrong content?
- Mitigations: recompute on the server, validate every input against an allowlist schema, parameterized queries, HTTPS everywhere, pinned dependency versions with a lockfile, Subresource Integrity hashes on CDN scripts, deploys only from source control.

## Repudiation (audit trail)
- If a price, permission or record changes, can you tell who did it and when?
- Could an admin action happen with no trace?
- Think "someone", not only "an attacker": a customer who honestly says "I never ordered that" may be pointing at a confusing screen. What evidence would settle it?
- Can an attacker flood the logs, force them to roll over, or plant text that breaks the log viewer (log injection)?
- Mitigations: append-only audit log of sign-ins, permission changes, data exports and money-affecting edits; logs that the actor cannot edit; a written list of what each log field may contain; log viewers that treat log content as data.

## Information disclosure (confidentiality)
- Can one customer or tenant see another's data? Test it with two real accounts.
- Do errors, logs, analytics or URLs leak personal data, tokens or internal details? Error messages should carry a reference ID for support, not the details.
- Do names and metadata leak on their own: file names, record titles, whether an account or record exists?
- Are secret keys only on the server? Is anything sensitive in front-end code, temp files, backups or the git history?
- Mitigations: deny-by-default access policies enforced in the database, tests per policy, generic error messages, secret scanning in CI, least data collected, protected backups.

## Denial of service (availability)
- Can one user or bot flood an endpoint, an email sender or an expensive query? Can free or anonymous accounts craft requests that are slow on purpose?
- Where can a small request make you do a lot of work (a multiplier, also called amplification)? Make the caller authenticate, or do their share of the work, before you do the expensive part.
- What runs out: connections, memory, disk, database rows, email quota, money? Which attacks last only while the attacker is active, and which persist (a full disk or database stays full)?
- What happens when a dependency (database, email provider, third-party API) is down?
- Mitigations: rate limits, request size limits, timeouts, pagination, quotas, queues for slow work, elastic capacity, clear failure messages.

## Elevation of privilege (authorization)
- Can a normal user reach an admin action by calling the endpoint directly?
- Is the permission check on the server for every action, or only hidden in the UI? Is any path missing the check, and is any check buggy? Centralized checks are easier to get right than scattered ones.
- Does attacker data travel past the first function that validates it? Follow it to every place it's used (query, template, shell, file path).
- Where could data be treated as code (SQL, HTML, shell, templates)? Prefer tools that keep them separate, and validate input rather than trying to clean it.
- Mitigations: authorization checked inside every server entry point, roles stored server-side, least-privilege service accounts and keys, parameterized queries, framework escaping.

## Cross-window messaging (iframes, popups, `postMessage`)
- Sender: always name the exact target origin, never `*`.
- Receiver: compare `event.origin` against an exact allowlist (no `includes` or `startsWith`; `yourapp.com.evil.site` passes those).
- Treat every message as untrusted input: validate its shape with a schema, never pass it to `innerHTML` or `eval`.
- Send choices (IDs), never computed money or permissions; the receiving server recomputes.

## Accounts and identity

Walk the account life cycle and the login door. For each question, a "no" or "don't know" needs either a fix or a stated, accepted reason.

- **Creation:** Is there a list of every way an account gets created (sign-up, invite, admin, single sign-on, seed or default accounts)? Do default or factory accounts force a password change? If sign-in is federated (single sign-on: logging in with another company's account, like Google), what happens if that provider or the user's account there is compromised, or the user stops using it?
- **One person per account?** If accounts are shared (a team login, a family), what happens when one person should lose access? Can one person create many fake accounts to look like a crowd?
- **Maintenance:** Can every field be updated? Does changing a contact detail used for login or recovery (email, phone) notify the old and the new address, and raise the risk level for a while?
- **Notification:** Do security events (new login method, email change, recovery started) notify the real owner by every channel you have, in wording that phishers can't easily copy?
- **Login failures:** Is there throttling or growing delays per account and per source? Is the login error message a deliberate choice (hiding whether the account exists only helps if sign-up and reset don't reveal it anyway)?
- **Factors:** Are multi-factor options truly independent (a phone that syncs with the laptop is weaker as a second factor)? Are security questions avoided?
- **Password storage:** Slow, salted hashing with a maintained library; no plaintext or reversible storage anywhere, including password history. No forced periodic expiry unless a compliance rule requires it (it pushes people to predictable patterns).
- **Recovery:** Does recovery restore access (a reset) rather than reveal the old password? Can recovery be disabled or delayed right after a recent login? Are recovery contact details re-checked over time, since they go stale? After recovery, is risky stored data (saved payment details) cleared or re-confirmed?
- **Termination:** Does ending an account also end sessions, tokens, API keys, email forwarding, scheduled jobs and recovery paths? What happens to the data it owns? Can the username or email be reused by someone else, and would that grant old access?

## APIs: what the trusted side must do

Every API has a less-trusted caller. Across the internet, both sides treat each other as untrusted.

1. Do every security check on the trusted side of the boundary. Checks in the caller are for convenience only.
2. Copy input in before validating, then use only the validated copy.
3. Validate for the purpose the data will be used for (an email field is checked as an email, an ID as an ID the caller may access).
4. Make errors useful for support (type of error, a reference ID) without leaking secrets or internals.
5. Document what the API checks and what callers must check themselves. If callers keep getting it wrong, treat that as a design flaw in the API.
6. Keep crypto comparisons constant-time (taking the same time whether the values match early or late, so timing doesn't leak the secret) and keys on the trusted side only.
7. Handle authentication, authorization and revocation (can access be taken back quickly?) for every networked endpoint.

## Cloud, hosting and third-party services
- **Provider insiders** (the host's own staff): hosting on someone else's platform adds a trust boundary with their staff inside it. What data could they see, and is anything encrypted with keys you hold?
- **Co-tenants:** you may share a domain suffix, network edge or firewall with strangers. What do shared preview or default domains allow (cookies, reputation, phishing look-alikes)?
- **Audit and compliance:** does the provider log who changed settings, keys and accounts in its console and API, and can you get those logs? Does the whole stack meet the compliance rules you are under?
- **Legal and forensic:** could the provider be ordered to hand over your data without telling you? After an incident, can you capture what you need (logs, snapshots) before resources disappear?
- **Community images, templates and plugins:** treat anything published by strangers as untrusted until reviewed.
- **Your own platform's users** (if you offer accounts or free tiers): sign-up fraud with stolen details, spam and abuse that gets your IPs or domain blocklisted. Limits that grow with account age help.
- **Client-side dependencies:** list every third-party script the browser loads (analytics, ads, chat widgets, payment scripts); each can read the page.

## Bypass pass: threats against your mitigations

For each planned control, ask the next move:
- If this check blocks the direct path, what's the next easiest path (another endpoint, the recovery flow, an older API version, the admin tool)?
- Can the control itself be disabled, spoofed, flooded or starved (cut the alarm wire, fill the log, exhaust the rate limit for a real user)?
- Handle every first-order threat before going deep on bypasses, but don't skip the bypass pass.
