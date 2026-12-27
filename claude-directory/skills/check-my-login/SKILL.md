---
name: check-my-login
description: 'Check an existing login against real attacks. Say "is my login secure", "check my auth". Use after building or changing login (add-login builds it, this checks it), or before launch. Start this skill first when a request matches.'
---

# Check my login

Project rules win. Ask before adding packages, services or paid tools. Read `../ask-the-crew/references/plain-talk.md` and the project state. Copy the steps as a checklist and tick them off.

Hand-rolled: first finding is "consider moving to a provider". With a provider: check its settings, as defaults aren't always safe.

1. Ways in: sign-up, login, magic link, social, SSO, reset, email change, invites, API tokens, admin.
2. Passwords: 15+ characters, 8+ with required MFA; allow 64+, any character, paste. No symbol rules; force changes only after a suspected leak. Check breach lists (Supabase "leaked password protection" or Have I Been Pwned). Hash only with Argon2id (19 MiB, 2 iterations, 1 thread), scrypt, bcrypt (cost 10+, 72-byte limit) or PBKDF2-HMAC-SHA256 600,000+ for FIPS.
3. Guessing: growing delays per account and IP, not lockouts (attackers abuse them). CAPTCHA on sign-up, reset, repeated failures (`stop-bots-and-spam`). Alert on spikes (`watch-for-attacks`).
4. No account hints: "Email or password is wrong"; "If that email can be used, we've sent a link." Sign-up with a known email: send "you already have an account", show no error. Same timing (hash a dummy password).
5. Reset and changes: tokens single use, 1 hour max, voided by newer ones; reset ends all sessions. Links use the site URL setting, never the Host header. Email, password, payment and admin changes need the current password or fresh login; the first two notify the old email. A new phone or email alone can't unlock the account.
6. Sessions: new id at login. All ids and tokens: 160+ bits from `crypto.randomBytes(20)`, not UUIDs. Store tokens hashed, delete expired ones on a schedule, compare in constant time. Session ids in cookies, API tokens in `Authorization: Bearer`, never URLs.
   - Cookies: `__Host-`, `HttpOnly; SameSite=Lax`, CSRF protection (`add-security-headers`, `xss-and-csrf-habits.md`).
   - Idle and absolute timeouts, shorter for money and admin. Logout ends the server session; offer "log out everywhere". Role changes apply at once. "Remember me" only for low-risk actions.
   - JWTs: short expiry, revocation (`jti` allowlist or per-user cutoff on password change), single-use refresh tokens, no `localStorage` if cookies work. Fix one algorithm per key server-side; ignore the token's `alg`, `jku`, `jwk`, `x5u`. Check `iss`, `aud`, `exp` every request. No unencrypted secrets or private data. Never paste live tokens online.
7. MFA: offer to all; require for admins and access to money or others' data. Best first: passkeys, TOTP, SMS. Recovery no easier than login; codes hashed, shown once.
8. Social and SSO: only code flow with PKCE (S256), `state` or `nonce`, exact redirect URLs, no open redirects (`?next=`). No ID tokens for API calls; check `acr`/`amr`/`auth_time` before trusting MFA or fresh login. APIs check access token signature, scope and type (`at+jwt`), or introspect; one token per API. Link accounts only on a provider-verified email. Note whether business customers get SAML/OIDC SSO to cut off leavers instantly.
9. Report, worst first: app, provider, date, then `Item | Pass/Fail/N/A | Fix | Test` per check. Tests: 10 wrong passwords delayed; reused reset link and logged-out cookie refused.

The user decides session length and MFA for all.

Next: `add-login` to build or fix, `lock-my-accounts` for your own tools.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
