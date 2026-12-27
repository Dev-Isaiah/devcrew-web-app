---
name: add-login
description: 'Add sign up, log in and password reset. Say "add login", "user accounts", "sign in with Google". Use automatically when an app needs accounts, even if the plan left them out, or when adding social login or two-factor. Start this skill first when a request matches.'
---

# Add login

Pick a trusted login provider and install it so only the right people get in and each person reaches only their own things. Project rules win: an existing auth provider stays. First read `../ask-the-crew/references/plain-talk.md` and the project state.

Copy the steps as a checklist and tick them off.

1. **Provider.** Never write your own password storage or sessions. On Supabase or Firebase, use its built-in auth. Next.js or React wanting ready-made screens: Clerk or Auth.js. Offer 1 or 2 methods (email + password, magic link, Google/Apple, passkeys). If Google, also email: Google is blocked inside in-app browsers. Existing app: `save-a-decision`.
2. **Set up.** Keys in env vars; only the publishable key reaches the browser. Exact redirect URLs per environment, no wildcards. Email confirmation on. Social login uses the library's code flow with PKCE, never implicit. Never use the ID token to call your API. Real sign-up emails need `set-up-email-sending`. Testing before email works: use made-up accounts in the test database; if you switch confirmation off, make a must-have ticket "Turn email confirmation back on" and tell the person in one line. Make a ticket for anything else switched off to test, too.
3. **Screens.** Sign up, log in, log out, forgot password, signed-in landing page. Always build password reset, even if the plan leaves it out; say so in one line. Provider components, or `build-a-form`.
   - Same message for wrong email and wrong password. Reset and sign up never reveal whether an account exists.
   - Reset links are short-lived and work once. Notify every address, the old one included, when a password or email changes. A just-added email or phone is never proof.
   - Allow long passwords and paste, no symbol rules; block own-name or birth-date passwords, and common or leaked ones if the provider can.
   - Never show raw server or database errors. Log out ends the session on the server.
4. **Protect on the server.** List every page, route, action and query with who may use it (anyone, logged in, owner, admin). Check both "logged in" and "owns this record" on the server; the second is the one people forget. Random public IDs (UUIDs), not 1, 2, 3. Row level security is the last lock: `add-a-table`.
5. **Safety settings.**
   - Rate limit logins (per account and IP), sign up, reset and lookups. Log successes and failures, never passwords.
   - Sessions expire (idle and maximum); new session ID after login or a role change. Cookies `Secure`, `HttpOnly`, `SameSite=Lax` or `Strict`, no `Domain` unless you must (it sends them to every subdomain). No tokens in `localStorage` or URLs. HTTPS everywhere.
   - Ask for the password or a code again before changing email or password or deleting the account. Users can delete their account in settings.
   - Two-factor (app or passkey) available, required for admins.
   - Forced to store passwords? bcrypt, Argon2 or scrypt, never plain, MD5 or SHA-1.
6. **Test it.** Write tests (`test-first`) as three people. Logged out: every protected page redirects, every action refuses. User A: sees and changes only A's things. User B: refused on A's things, even with the exact URL or ID.

A secret key found in front-end code: rotate it at once (new key, old one revoked).

**Theirs to do:** create the provider account, accept terms, choose methods, turn on paid features such as SMS.

**Next:** `add-a-table` for the data, `security-check`, `what-could-go-wrong` for a risky app, then `save-my-work` and `review-my-code`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
