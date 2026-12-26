---
name: add-login
description: 'Add sign up, log in and password reset. Say "add login", "user accounts", "sign in with Google". Use automatically when an app needs accounts, even if the plan left them out, or when adding social login or two-factor.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: backend-engineer
  level: basic
---

# Add login

> **In plain English:** Login is the front door lock. You don't build your own lock from scratch; you buy a good one and install it properly. This skill picks a trusted provider and installs it so only the right people get in, and each person only reaches their own stuff.
>
> **Use it when:** your app needs accounts, or you're adding a new way to sign in.
> **You get:** working sign up, log in, log out and reset; protected pages; tests that prove strangers stay out.
> **Usually takes:** 1 to 3 hours.
> **Phase:** Build

**Project rules win.** If the project already has an auth provider, use it. Don't add a second one.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Login progress:
- [ ] 1 Picked the provider and login methods
- [ ] 2 Set up the provider (keys in env vars, redirect URLs)
- [ ] 3 Built sign up, log in, log out, reset
- [ ] 4 Protected pages and actions on the server
- [ ] 5 Safety settings checked
- [ ] 6 Tests: logged out, user A, user B
- [ ] 7 Tickets made for anything switched off to test (such as email confirmation)
```

### 1. Pick the provider and methods

**Use a proven provider. Never write your own password storage or session code.** Why: home-made login is the most common way small apps get broken into, and providers already handle hashing, leaks and attacks.

| Your stack | Usual pick |
|---|---|
| Already on Supabase or Firebase | Its built-in auth |
| Next.js or React, want ready-made screens | Clerk or Auth.js |

Methods, simplest to strongest: email + password, magic link, "Sign in with Google/Apple", passkeys. Offer 1 or 2. If you offer Google, offer email too: Google blocks its sign-in inside the small browsers that Instagram and similar apps open links in. If it is an existing app, record the choice with `save-a-decision`.

### 2. Set up the provider

- Keys go in environment variables. Only the public (publishable) key may reach the browser. The secret key stays on the server. Why: anyone can read what ships to the browser.
- Add exact redirect URLs for local, preview and production. No wildcards.
- Turn on email confirmation for email sign up.
- Social login ("Sign in with Google") uses the provider library's authorization code flow with PKCE. Never the old implicit flow, and never a page of yours that collects someone's Google password.
- The ID token tells *your app* who logged in. It is not a pass for calling your API; send the access token or session for that.

**While you're still building, email may not work yet.** Real sign-up emails need `set-up-email-sending`. Until then:
- Test with made-up accounts in the test copy of the database, and say that's what you did.
- If you turn "confirm email" off to test, make a ticket right away, "Turn email confirmation back on", marked must-have before real users. Tell the person in one line. Why: a setting switched off "for now" is easy to forget, and then anyone can sign up with someone else's email.

### 3. The screens

**Password reset is part of this skill, always.** If the plan leaves it out or calls it nice-to-have, say so in one line and build it here: "Your plan doesn't have a password reset. Without it, someone who forgets their password can't get back in, so I'll add it."

Sign up, log in, log out, forgot password, and a signed-in landing page. Use the provider's components if they fit the design; otherwise `build-a-form`.
**Getting back in is a login too.** The reset link works once and for a short time. Send the "your password was changed" note to every address you have, the old one included, and never accept something that was only just added (a new email, a new phone) as proof.

- **Same error for wrong email and wrong password:** "Email or password is incorrect." Same for reset: "If that email has an account, we sent a link." Why: different messages let attackers find out who has an account.
- Allow long passwords and paste (password managers). No rules like "must contain a symbol"; what makes a password weak is a guessable pattern, not a missing symbol. Block common and known-leaked passwords if the provider can, and passwords containing the user's own name or birth date.
- **Errors everywhere stay generic.** Never show raw server or database errors to users; map them to a short list of plain messages. Why: a detailed error can leak someone's data or how your app is built.
- Log out ends the session on the server, not just in the browser.

### 4. Protect on the server

Hiding a button is not protection. **Every protected page, API route, server action and database query checks the user on the server.** Why: anyone can call your server directly, skipping your screens.

- Make a list: each page and action, who may use it (anyone, logged in, owner only, admin).
- Check "is logged in" and "owns this record". The second one is the one people forget.
- Don't use counting-up numbers (1, 2, 3) as public IDs for users or private records; use random IDs (UUIDs). Why: with counting IDs, anyone can try the next number and learn how many users you have, or worse.
- Database rules (row level security) are the last lock: see `add-a-table`.

### 5. Safety settings

Check these in the provider dashboard or code (details in `references/login-checklist.md`):
- Limit repeated failed logins (rate limit or slow down). Also rate limit sign up, reset and "does this exist" lookups; set the limit just above what a real person would ever need.
- Sessions expire; new session after login; cookies are `Secure` (HTTPS only), `HttpOnly` (scripts can't read them) and `SameSite=Lax` or `Strict` (not sent from other sites). Don't set the cookie `Domain` unless you must: it sends the cookie to every subdomain too.
- HTTPS everywhere, no exceptions (hosts like Vercel do this for you).
- Ask for the password again (or a code) before changing email, password or deleting the account.
- Two-factor available for admins at least. An authenticator app or passkey is far safer than none; with it, a stolen password alone can't get in.
- **If you ever must store passwords yourself** (you shouldn't): a slow, salted hash made for passwords (bcrypt, or Argon2/scrypt/PBKDF2 per OWASP), never plain text, never MD5 or SHA-1. Why: when (not if) a database leaks, slow hashes keep the passwords safe.
- Keep login tokens out of `localStorage`. Use the provider's cookie setup. Why: any bad script on the page can read `localStorage`.

### 6. Test it

Write tests (`test-first`) as three people:
- **Logged out:** every protected page redirects; every protected action refuses.
- **User A:** can see and change only A's things.
- **User B:** gets "not found" or "not allowed" on A's things, even with the exact URL or ID.

## Common mistakes

- **Building your own login.** Use the provider.
- **Checking login only in the browser.** The server must check too.
- **Checking "logged in" but not "owns this".** Any user can then read any record by changing an ID in the URL.
- **Secret key in front-end code.** Rotate it at once.
- **"User does not exist" vs "wrong password".** That difference lets attackers build a list of real accounts.
- **Counting-up user IDs in URLs.**

## Stays human

- Creating the provider account and accepting its terms.
- Choosing which login methods to offer.
- Turning on paid features (SMS codes cost money per message).

## Next step

- Protect the data → `add-a-table`. Full security pass → `security-check`. Threats for a risky app → `what-could-go-wrong`. Ship it → `save-my-work` and `review-my-code`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
