---
name: handle-data-requests
description: 'Handle "send me my data" or "delete my data" requests. Say "delete my account feature", "GDPR request". Use when a user emails asking for their data or deletion, or when building account deletion.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: privacy-engineer
  level: intermediate
---

# Handle data requests

> **In plain English:** Someone knocks and says "show me what you know about me" or "forget me". You check it's really them, gather everything from every drawer (including the ones at other companies you use), hand it over or shred it, and note that you did.
>
> **Use it when:** a person asks about their data, or you're building account deletion or export.
> **You get:** the request handled and logged (`references/request-log-template.md`), or a self-serve export and delete feature.
> **Usually takes:** 30 minutes to 2 hours per request; a day or two to build self-serve.
> **Phase:** Live (Lock 3)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Deleting a real person's data can't be undone: confirm the exact account and scope with the user before running any delete. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Data request progress:
- [ ] 1. Log it and note the deadline
- [ ] 2. Check it's really them
- [ ] 3. Find their data everywhere
- [ ] 4. Do the request
- [ ] 5. Tell outside services
- [ ] 6. Reply and close the log
```

### 1. Log and deadline

Write it in the request log: who, what they asked (see, download, fix, delete, opt out), date received. Deadlines depend on the law (checked live 2026-12-14):

| Law | Deadline |
|---|---|
| GDPR (EU) | Answer within one month. If you need longer, or can't do it, tell the person **within that month** (EDPB small-business guide) |
| California (CCPA) | 45 calendar days for know, delete and correct; can extend once by 45 more if you tell them. Opt-out of sale or sharing: as soon as possible, at most 15 business days. People can ask to know up to twice a year, free (California Attorney General) |

`legal-check` confirms which laws apply. Reply quickly that you got it, even if the work takes longer. Log every request in a list that isn't edited afterwards, so you can show what you did if anyone asks.

### 2. Is it them?

The biggest risk is handing someone's data to an impostor: attackers use data requests to take over accounts or steal details. Ask them to make the request from the logged-in account (with their two-step login, if they have it) or the email on file. Before exporting or deleting, look at the account you matched and make sure it's the right one; picking the wrong user is the most common mistake. Don't ask for more personal data than you already hold to verify (no ID scans "just to be safe" unless needed for sensitive data).

### 3. Find it all

Use the data map from `collect-less-data`. Typical places: main database (every table with their user id, including content they created), file storage, logs, analytics, error tracking, email and support tools, payment provider, AI provider logs, search index, caches, backups.

Search by **every id they have used**: user id, every email (including old and alternate ones), phone, and "Sign in with Google/Apple" ids. Some tables only hold one of these.

### 4. Do it

- **See / download:** a readable export (JSON or CSV plus files). Their data only; leave out other people's data in shared records and internal security notes. GDPR also expects a short note with it: why you use the data, how long you keep it, where it came from, and which outside companies get it (the data map has all of this). Send it through a secure link that expires, then delete your copy of the export; it's one more copy of their data.
- **Fix:** update the record; note what changed.
- **Delete:** first check nothing blocks it: an unpaid balance or pending refund, a fraud or ban record, or a legal hold (records a lawyer or authority told you to keep). Then delete or anonymize across every place: profile fields, photos and uploads, **notes written by you or support**, linked Google/Apple logins, alternate emails, anything you inferred about them (tags, scores, segments), saved payment methods (delete at the payment provider), and email lists (unsubscribe them). Keep only what you must by law (for example invoices for tax), and say so in the reply. Backups: don't edit them; let them expire on schedule and make sure a restore doesn't bring the person back (keep a list of deleted ids to re-apply after any restore).
- **Opt out:** stop the sale, sharing or tracking they opted out of, everywhere.

Show the user the exact delete scope and get their OK before running it.

### 5. Outside services

Delete or update at each processor (email tool, analytics, support desk, AI provider) through their delete feature or API.

### 6. Reply and close

Tell the person what you did, what you kept and why, in plain words. Close the log entry with dates.

## Building self-serve

Two features cover most requests and save hours: **Download my data** (a background job builds the export; email a link that expires) and **Delete my account** (re-enter the password or re-login, a short grace period, then a background job that deletes everywhere and logs it).

For the delete job:
- Mark the account "to be deleted" first, then delete in steps (cut links to payments, then account data, then payment data), so a half-finished run can resume.
- Before the final step, re-check the account: if they logged back in or renewed during the grace period, stop.
- Keep a test account and a check that confirms each place really is empty afterwards; fail loudly if not.
- Each part of the app that stores personal data adds its own delete step to the job when it's built, so new features don't get forgotten. `plan-permissions` makes sure only the owner can trigger them.

## Common mistakes

- **Sending data to whoever asks** without checking it's them.
- **Deleting from the main table only.**
- **Forgetting outside services and backups.**
- **Exporting the wrong person's data** after a quick search match.
- **Leaving support notes, old emails or linked social logins** behind after a delete.
- **An old copy bringing it back.** The next import, sync or backup restore can put back what you deleted or undo a correction. Run the list of deleted ids again after any import too, not only after a restore.
- **Forgetting AI memory:** saved chats, summaries and search indexes made from their text.
- **Keeping the export file** on your laptop or in a shared folder after sending it.
- **Missing the deadline** because nobody logged the request.

## Stays human

- Confirming identity in unclear cases.
- What must be kept by law (ask a lawyer).

## Next step

- Map the data first → `collect-less-data`.
- Which laws apply → `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
