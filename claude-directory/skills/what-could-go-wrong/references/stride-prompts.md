# STRIDE prompts

The element is the victim, not the attacker. Add other risks (privacy, free-account abuse).

Letters that apply: external entity S R; process all six; data store T I D (R for logs); data flow T I D.

- **Spoofing:** replayed tokens, reused links. Fix: proven auth provider, independent MFA for staff and admins, signed webhooks, short-lived tokens, re-auth for sensitive changes.
- **Tampering:** client-set price, ID or role; swapped scripts or packages; change between check and use. Fix: recompute on server, allowlist schema, HTTPS, lockfile, SRI.
- **Repudiation:** no proof of who or when, log flooding or injection. Fix: append-only log the actor can't edit (sign-ins, permissions, exports, money); allowlist fields; treat log content as data.
- **Information disclosure:** cross-tenant reads; leaks via errors, logs, URLs, account existence, backups, git history. Fix: database denies by default, a test per policy, reference IDs in errors, secret scanning.
- **Denial of service:** small request, big work; disk, quota or money running out; dependency down. Fix: authenticate before costly work, rate and size limits, timeouts, quotas.
- **Elevation:** direct calls to admin endpoints, input run as code. Fix: authorize in every server entry point, least privilege, parameterized queries.

**postMessage:** exact target origin, never `*`. Match `event.origin` exactly, no `includes` or `startsWith`. Validate shape; never `innerHTML` or `eval`. Send IDs, not prices or permissions.

**Accounts** ("no" or "don't know" needs a fix or accepted reason):
- Every creation path known, default passwords changed, shared and fake accounts handled? Plan if the SSO provider is compromised or dropped?
- Email or phone changes notify old and new, and raise the risk level for a while? Security events notify the owner on every channel, in wording phishers can't easily copy?
- Logins throttled per account and source, errors worded on purpose?
- No security questions, no forced expiry unless compliance requires?
- Recovery resets, never reveals, can wait after a recent login, re-confirms saved payment details, re-checks contacts over time?
- Closing ends sessions, tokens, keys, jobs, forwarding, recovery? Reused names give no old access?

**APIs:** copy input, validate the copy, use only that. Constant-time secret comparison. Access quickly revocable.

**Cloud and vendors:** what can host staff see, who holds keys? Shared domains, console audit logs, compliance, legal orders for data, evidence after an incident? Review community templates and plugins. List every browser script; each can read the page.

**Bypass:** other endpoint, recovery, old API version, admin tool? Can the control be disabled, spoofed, flooded or starved?
