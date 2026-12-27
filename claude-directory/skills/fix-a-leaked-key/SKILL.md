---
name: fix-a-leaked-key
description: 'A key or password got out: do this first. Say "I pushed my API key", "I leaked a key". Use right away when a key, password or token got out. Start this skill first when a request matches.'
---

# Fix a leaked key

**Assume it was used**, even if only maybe seen. Act now: bots find public keys in minutes. Project rules win. First read `../ask-the-crew/references/plain-talk.md` and project state. Copy the steps as a checklist and tick them off.

1. **Size it.** Provider, powers, where seen, earliest time. Customer data or money first.
2. **New key, then switch.** Put it in `.env.local` and host settings everywhere the old one was (preview, laptops), redeploy, test. Abuse now, or downtime is fine: kill the old key first.
3. **Kill the old key** at the provider ("Roll" usually does 2 and 3). Confirm it fails. Restrict the new one. GitHub auto-kills only its own tokens in public repos; otherwise delete in Settings > Developer settings. Unsure which? GitHub's settings can cancel all the account's tokens and keys at once, but everything using them must sign in again.
4. **Check misuse** from leak to kill: usage and AI spikes, logs, bill, unknown IPs, exports, new servers, users or admins. Set a spending cap or alert. Customer data touched: `respond-to-a-hack`. Surprise bill: ask support soon to waive it.
5. **Clean the code.** Use `hide-my-keys`. Git-ignore `.env*`. Deleting the file or commit is not a fix.
6. **Look for more.** Run `gitleaks git -v` on all history (the person installs it) or search key shapes. Rotate every live key. If a check printed one, delete that run's Actions log.
7. **Git history.** Once rotated, cleaning is optional; for private repos just note it. For private details, client files or irreplaceable keys, use `references/clean-the-history.md`. Ask before every rewrite or force push. Never rewrite others' branches.
8. **Write the note**, then add guards with `lock-it-down`.

**Note:** key name (never the value), facts from step 1, how found; new key in, old killed (times), environments; checks and findings; guard added.

**Theirs:** provider logins and bills, whether to report a breach.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
