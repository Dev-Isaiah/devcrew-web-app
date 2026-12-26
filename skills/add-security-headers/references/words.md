# Words you'll see: Add security headers

Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Header | A short note the server sends with every page, telling the browser how to behave. |
| HSTS | Tells the browser: only ever visit this site over HTTPS. |
| CSP (Content Security Policy) | A list of where scripts, images and frames may come from. Blocks injected scripts. |
| Report-only | Test mode: the browser reports what it would block but blocks nothing. |
| Nonce | A random one-time value that marks scripts as yours. |
| Clickjacking | Hiding your page in an invisible frame so people click things without knowing. |
| XSS | Cross-site scripting: an attacker's script running on your page. |
| CORS | Rules for which other websites may call your API from a browser. |
| SameSite / HttpOnly / Secure | Cookie settings: not sent from other sites, not readable by scripts, only over HTTPS. |
