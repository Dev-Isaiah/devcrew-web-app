---
name: fix-a-leaked-key
description: 'A key or password got out: do this first. Say "I pushed my API key", "I leaked a key". Use right away when a key, password or token got out.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: incident-responder
  level: basic
---

# Fix a leaked key

> **In plain English:** If you drop your house key in the street, you change the lock; you don't just pick the key up. A leaked key works for anyone who saw it until you kill it, and deleting the file doesn't kill it.
>
> **Use it when:** any key, password or token was seen by someone who shouldn't have it, or might have been.
> **You get:** the key replaced and killed, a check of whether it was misused, the code cleaned, and a short note of what happened.
> **Usually takes:** 15 to 60 minutes per key.
> **Phase:** Any time (Lock 3: contain it)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Rewriting git history and force-pushing need the user's OK every time. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Rule one

**Assume it was used.** Bots find keys on public GitHub within minutes. Rotating takes minutes; being wrong costs money or data. Don't wait to "see if anything happens".

## Workflow

Copy this checklist into the response and tick it off:

```
Leaked key progress:
- [ ] 1. Name the key, what it unlocks, and when it leaked
- [ ] 2. Make a new key and switch the app to it
- [ ] 3. Kill the old key
- [ ] 4. Check the provider's logs and bill for misuse
- [ ] 5. Take the key out of the code
- [ ] 6. Look for other leaked keys
- [ ] 7. Decide whether to clean git history
- [ ] 8. Write the short note; stop it happening again
```

### 1. What, how bad, since when

Which provider, what the key can do (read data? charge cards? spend AI credits? delete things?), where it was seen (public repo, private repo, chat, screenshot, log) and the earliest time it could have been seen. A key that can touch customer data or money goes first.

### 2. New key first, then switch

The order avoids downtime: create a new key at the provider, put it in `.env.local` and the host's settings for **each** environment that used the old one, redeploy, and check the app works. If the app can afford a few minutes of downtime, or the key is being abused right now, kill the old one first and fix the app after.

### 3. Kill the old key

Revoke or delete it at the provider. "Roll" or "regenerate" buttons usually do steps 2 and 3 together. Confirm the old key now fails. Where the provider supports it, make the new key narrower than the old one (restricted, read-only, domain-locked).

**A GitHub token leaked?** GitHub kills its own tokens by itself when they land in a **public** repo. In a private repo, a chat or a screenshot, nothing happens until you do it: **Settings → Developer settings → Personal access tokens → Delete**. Not sure which one? GitHub's settings can cancel all of your account's tokens and keys at once; everything that uses them has to sign in again.

### 4. Check for misuse

From the leak time until the kill time, look at the provider's usage page, logs and bill: unknown IPs, unusual volume, new resources (cloud servers spun up for crypto mining are common), new users or admins, data exports, AI usage spikes. Turn on a spending cap or alert if the provider has one.

- **Signs of use against customer data** → this is now a breach: go to `respond-to-a-hack`.
- **A surprise bill** → contact the provider's support; many waive charges for a reported leak, sooner is better.

### 5. Out of the code

Replace the literal with an environment variable read (`hide-my-keys`). Make sure `.env*` is git-ignored.

### 6. Look for more

**Was it printed by a check?** Delete that run's log too, on the Actions tab.

One leaked key usually means others. Run `gitleaks git -v` over the whole history (ask before installing), or search for common key shapes. Rotate every live one found.

### 7. Git history: clean or not?

| Situation | What to do |
|---|---|
| Repo is or was public | The key is burned whatever you do. Rotation is the fix. Cleaning history is optional tidying. |
| Private repo, key already rotated | Usually leave history alone; note it. |
| Something that can't be changed: a person's private details, a client's file, or (rarely) a key nobody can replace | Clean the history. Follow `references/clean-the-history.md`. |

History rewrites are destructive and break teammates' copies: **ask first, every time**. Never rewrite history on someone else's branch. On GitHub, old pull requests, forks and direct links can still show the old commit. GitHub's support removes those only when making a new key can't fix it.

### 8. Note and guard

Write `references/leak-note-template.md` (5 lines). Then turn on the guards that would have caught it: `lock-it-down` (pre-commit secret check, GitHub push protection).

## Common mistakes

- **Deleting the file or commit and calling it fixed.**
- **Rotating only the live key** when the same key was also in preview or a teammate's laptop.
- **Killing the old key before the app has the new one**, when there was no rush.
- **Not checking the bill and logs.** The leak may already have been used.
- **Blaming the person.** Fix the process that let it through (blameless).

## Stays human

- Logging into each provider to rotate keys and read bills.
- Approving any history rewrite or force push.
- Deciding whether misuse counts as a breach you must report.

## Next step

- Misuse touched customer data → `respond-to-a-hack`.
- Stop the next one → `lock-it-down`, `hide-my-keys`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
