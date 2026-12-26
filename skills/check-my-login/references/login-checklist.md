# Login checklist: (app)

Provider: ______  Checked: ______

| # | Item | Pass / Fail / N/A | Fix | Test |
|---|---|---|---|---|
| 1 | Uses a login provider or framework auth | | | |
| 2 | Password length 15+ (or 8+ with required MFA), max 64+, paste allowed, no composition rules | | | |
| 3 | Breached-password check on | | | |
| 4 | Password storage Argon2id/scrypt/bcrypt/PBKDF2 (provider or code) | | | |
| 5 | Rate limit by account and IP, growing delay | | | |
| 6 | Bot check on sign-up, reset, repeated login failures | | | |
| 7 | Same message and timing for unknown users | | | |
| 8 | Reset token random, single use, short expiry, hashed, sessions ended after reset | | | |
| 9 | Email/password change needs re-auth and notifies old email | | | |
| 10 | New session id at login; cookie flags set | | | |
| 11 | Idle and absolute timeouts; server-side logout | | | |
| 12 | MFA offered; required for admins | | | |
| 13 | OAuth auth code + PKCE (S256), state or nonce, exact redirect URLs, verified email before linking | | | |
| 14 | No implicit or password grant; no open redirects | | | |
| 15 | JWTs: server fixes the algorithm; checks iss, aud, exp; a way to revoke early; no secrets inside | | | |
| 16 | ID tokens used only for "who", never to call an API; API checks access token audience and scope | | | |
