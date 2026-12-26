---
name: check-my-login
description: 'Check an existing login against real attacks. Say "is my login secure", "check my auth". Use after building or changing login (add-login builds it, this checks it), or before launch.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: security-architect
  level: intermediate
---

# Check my login

> **In plain English:** Testing the front door lock after it's fitted. `add-login` puts the door in; this checks it can't be picked, that the spare key under the mat (password reset) isn't too easy to find, and that people who leave get locked out.
>
> **Use it when:** after building login, before launch, or after changing anything about sign-in.
> **You get:** a pass or fail checklist for login, sign-up, reset and sessions, worst first, with fixes and tests.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Build, before Ship (Lock 2)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Start here

**Buy, borrow, build, in that order.** A login provider (Supabase Auth, Clerk, Auth0, the framework's auth library) has been attacked and fixed far more than any hand-written login. If the app hand-rolls login, the first finding is "consider moving to a provider". Then check how the provider is configured, because the defaults aren't always the safe ones.

## Workflow

Copy this checklist into the response and tick it off:

```
Login check progress:
- [ ] 1. Find every way in
- [ ] 2. Password rules and storage
- [ ] 3. Guessing and stuffing
- [ ] 4. No hints about who has an account
- [ ] 5. Password reset and email change
- [ ] 6. Sessions and logout
- [ ] 7. Two-step login and passkeys
- [ ] 8. Social and single sign-on
- [ ] 9. Write results and tests
```

### 1. Every way in

Sign-up, login, magic link, social login, password reset, email change, invite links, API tokens, admin login. Each one is a door.

### 2. Passwords (if the app has them)

- Minimum 15 characters when a password is the only factor, 8 when two-step login is required; allow at least 64; allow spaces, any characters, and paste (password managers).
- No forced "must include a symbol" rules and no forced periodic changes (NIST SP 800-63B). Force a change only after a suspected leak.
- Check new passwords against known-breached lists (Supabase has a "leaked password protection" setting; otherwise the Have I Been Pwned range API).
- A strength meter (like zxcvbn) nudges people better than rules.
- Stored with **Argon2id** (min 19 MiB memory, 2 iterations, 1 thread), or scrypt, or bcrypt (cost 10+, 72-byte input limit), or PBKDF2-HMAC-SHA256 with 600,000+ iterations where FIPS is required. Never plain SHA-256 or MD5, never encrypted, never stored as-is. Providers do this for you; check only if hand-rolled.

### 3. Guessing and credential stuffing

Attackers try leaked email-password pairs from other sites (credential stuffing) or common passwords across many accounts (spraying).
- Rate limit by account **and** by IP, with growing delays. Hard lockout by username lets attackers lock out real users, so prefer delays and a CAPTCHA after a few failures.
- CAPTCHA or bot check on sign-up, login after failures, and password reset (reset and sign-up can be abused to spam inboxes). See `stop-bots-and-spam`.
- Alert on spikes in failed logins (`watch-for-attacks`).

### 4. No hints about accounts (enumeration)

- Login failure: "Email or password is wrong", never "no account with that email".
- Reset and sign-up: "If that email can be used, we've sent a link." An existing user who signs up again gets a "you already have an account" email instead of an error on screen.
- Responses take the same time either way (hash a dummy password when the user doesn't exist).

### 5. Reset and email change

- Reset tokens: long and random, single use, expire within an hour or less, stored hashed, invalidated after use or a new request, and all sessions logged out after a reset.
- Reset links built from your own configured site URL, never from the request's Host header.
- Changing email or password needs the current password or a fresh login, and notifies the **old** email.
- A phone or email added minutes ago is not proof of who someone is. Don't let it unlock the account on its own, or a thief with an open session can lock the owner out for good.

### 6. Sessions

- New session id at login: throw away any session the visitor already had, or an attacker who planted one can ride in on the real login (session fixation). Session ids only in cookies, never in URLs.
- Session ids and API tokens: at least 160 bits from a secure random source (Node: `crypto.randomBytes(20)`; a UUID has only 122 random bits, fine for a CSP nonce but short for a long-lived token), never a database counter, `Math.random()` or a hash of the time or user name.
- Tokens kept in the database are stored hashed (SHA-256 is fine here because tokens are long and random, unlike passwords), so a leaked table can't be used to log in. Expired ones are deleted on a schedule.
- Compare secret tokens with a constant-time compare (Node: `crypto.timingSafeEqual`), not `===`, so timing can't leak them.
- Cookie flags `Secure; HttpOnly; SameSite=Lax`, `Path=/`, no `Domain` (a forgotten subdomain taken over by someone else could then read it). Name it with the `__Host-` prefix so the browser enforces those. Login cookies with no expiry date vanish when the browser closes, which helps on shared computers, but still end sessions on the server (`add-security-headers`).
- Cookie logins need CSRF protection as well as SameSite (`add-security-headers` → `xss-and-csrf-habits.md`).
- Idle timeout and absolute timeout suited to the app (shorter for money and admin).
- Logout ends the session on the server, not just in the browser. A "log out everywhere" option.
- JWTs (signed tokens the server doesn't look up):
  - Short expiry, and a way to cut them off early: keep the token id (`jti`) in the database as an allowlist, or a "logged out before this time" date per user that a password change sets. Revoking is the weak spot of JWTs, so plan it before launch.
  - The server picks the algorithm, never the token's own `alg` header (that is how `alg: none` and key-swap tricks get in). One key, one algorithm.
  - Check `iss` (who made it), `aud` (that it is meant for *this* app or API) and `exp` on every request. A token made for another API must be refused, or it can be replayed against you.
  - Ignore `jku`, `jwk` and `x5u` headers that point at keys elsewhere (they let an attacker supply their own key, or make your server fetch any URL).
  - Anyone can read what's inside a JWT. No secrets or private details in it unless it is encrypted.
  - Use a maintained library, never hand-written checks. Never paste a real (production) token into an online decoder.
  - Refresh tokens rotated (each one works once, so a stolen one shows up), never stored in `localStorage` if a cookie will do.
- `localStorage` tokens can't be used for CSRF but any XSS can read them; `HttpOnly` cookies can't be read by scripts but need CSRF defenses. Either way, an XSS hole lets an attacker act as the user, so fixing XSS comes first.
- Tokens go in the `Authorization: Bearer ...` header, never in URLs (they end up in logs and browser history).
- "Remember me" only for low-risk actions, and ask for the password again before changing email, password, payment or anything admin.
- Role or permission changes take effect without waiting days for a token to expire.

### 7. Two-step login (MFA) and passkeys

- Offer it to everyone; **require** it for admins and anyone who can touch money or other users' data.
- Best: passkeys (WebAuthn). Good: authenticator app (TOTP). Weakest: SMS (SIM-swap attacks, costs money).
- Recovery codes shown once and stored hashed. Recovery must not be easier than the login it protects.

### 8. Social and single sign-on

- OAuth/OpenID Connect through the provider's library: the authorization code flow with PKCE (S256) for every kind of web app, single-page included; `state` or the OIDC `nonce` on as well; exact redirect URLs registered (no wildcards).
- Never the old "implicit" flow (token in the URL) or the "password" grant (the app collects the user's provider password). The OAuth security rules (RFC 9700) forbid the password grant outright.
- No open redirects anywhere on the site (`?next=` pointing to any URL): they can leak login codes.
- **ID token vs access token:** the ID token says *who* signed in and is for your app only. Never send it to an API as a pass; APIs take access tokens. Check the ID token's `iss`, `aud`, `exp` and `nonce`.
- Asking the provider for "two-step login" or a fresh login doesn't prove it happened (the user can edit the request). Check the `acr`, `amr` or `auth_time` values in the ID token before trusting it.
- If your own API accepts access tokens from a login provider: check signature, `iss`, `aud`, `exp` and the scope on every call (with JWT access tokens, also that the type header is `at+jwt`), or ask the provider's check-a-token (introspection) endpoint and cache the answer only briefly. Use one token per API, not one token that opens everything.
- Access tokens go in the `Authorization` header, never in a URL query string.
- Link a social login to an existing account only if the provider says the email is verified.
- Business customers may ask for SAML or OIDC single sign-on so they can cut off leavers instantly; write down whether you offer it.

### 9. Results

Fill `references/login-checklist.md`, worst first. Each fail gets a fix and a test (wrong password 10 times → delayed; reset link used twice → refused; logout → old cookie refused).

## Common mistakes

- **Different error messages** for "no such user" and "wrong password".
- **Reset tokens that never expire** or work twice.
- **Logout that only deletes the cookie** while the session stays valid on the server.
- **Keeping the old session id after login** (session fixation).
- **Guessable token ids** from counters, timestamps or `Math.random()`.
- **MFA available but not required for admins.**
- **Trusting an unverified social email** to merge accounts.
- **Trusting the JWT's own `alg` header**, or not checking `aud`.
- **Using an ID token to call an API.**
- **Implicit or password grant** in a new OAuth setup.

## Stays human

- How long sessions last (security vs convenience).
- Whether to require two-step login for all users.

## Next step

- Build or fix it → `add-login`.
- Accounts on your own tools (GitHub, host, database) → `lock-my-accounts`.
- Bots on login and sign-up → `stop-bots-and-spam`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
