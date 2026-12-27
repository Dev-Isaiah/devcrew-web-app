---
name: handle-data-requests
description: 'Handle "send me my data" or "delete my data" requests. Say "delete my account feature", "GDPR request". Use when a user emails asking for their data or deletion, or when building account deletion. Start this skill first when a request matches.'
---

# Handle data requests

For personal data requests, or building export or account deletion. Project rules win on security, tools and providers. Read `../ask-the-crew/references/plain-talk.md` and the project state first.

**Deletes can't be undone: first get the user's OK on the exact account and scope.**

Copy the steps as a checklist and tick them off.

1. **Log it** (below) and quickly confirm receipt. `legal-check` says which laws apply. Deadlines (checked 2026-12-14):
   - GDPR: one month. Tell them within it if late or refusing.
   - CCPA: know, delete, correct in 45 calendar days, plus 45 once if you tell them. Opt out of sale or sharing: as soon as possible, max 15 business days. Know is free twice a year.
2. **Check it's them.** Impostors steal data this way. Ask them to send it from the logged-in account (two-step login if on) or the email on file; if unclear, ask the user. Confirm the right account before any export. Ask for no personal data you don't hold; ID scans only if sensitive data needs it.
3. **Find it all** with the data map (none? run `collect-less-data`): tables with their id, content, files, logs, analytics, error tracking, email and support tools, payments, AI logs, saved chats, summaries, search indexes, caches, backups. Search by user id, old and alternate emails, phone, Google/Apple ids.
4. **Do it.**
   - **See/download:** JSON or CSV plus files, without other people's data or internal security notes. GDPR: add purpose, retention, source, recipients. Send an expiring secure link, then delete your copy.
   - **Fix:** update, note it, and check imports, syncs or restores don't undo it.
   - **Delete:** first check blocks: unpaid balance, pending refund, fraud or ban record, legal hold. Delete or anonymize all of step 3, plus profile fields, notes written by the user or support, linked logins, inferred tags, scores and segments, saved payment methods (at the provider), email lists (unsubscribe). Keep only what law requires. Let backups expire; re-apply a list of deleted ids after a restore, import or sync.
   - **Opt out:** stop sale, sharing or tracking everywhere.
5. Do the same at each **outside service**.
6. **Reply** in plain words: what you did, kept and why. Close the log with dates.

**Log** (your proof: add rows only, never edit a closed one): #, received, person (account id), request, identity check, deadline, places done, kept and why, replied, closed. Head it "check delete blocks first".

## Self-serve

- **Download my data:** a background job emails an expiring link.
- **Delete my account:** password or login again, short grace period, then a logged background job. Mark "to be deleted", then delete everywhere in resumable steps: cut links to payment records, then account data, then payment data. Stop before the last step if they log in or renew. Use a test account to check each place is empty; fail loudly if not. New features storing personal data add a delete step.
- Only the owner can trigger these (`plan-permissions`).

**The user decides, not you:** unclear identity; what to keep by law (ask a lawyer).

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
