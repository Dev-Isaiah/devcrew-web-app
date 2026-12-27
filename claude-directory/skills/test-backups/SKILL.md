---
name: test-backups
description: 'Prove your backups really restore. Say "do our backups work", "how much data could we lose". Use automatically when backups are first set up, or before a launch or the first real customers. Start this skill first when a request matches.'
---

# Test backups

A backup is unproven until it restores. Restore one into a throwaway copy, check and time it. Project rules win (targets, schedule, method, records). First read `../ask-the-crew/references/plain-talk.md` and any project state; update it when done.

Run before launch, a first paying customer or a big migration, when backups, host, plan or region change, every quarter, and when asked about data loss or recovery time. Skip only if code and seed files can rebuild all data; record that.

Copy the steps as a checklist and tick them off. Fill in `references/backup-restore-drill.md` as you go; save it with the project's ops docs (ask if unclear).

1. Know what exists. Read the host's current docs.
   - Type: daily, point-in-time (PITR) or manual export. Replicas don't count: they copy bad deletes. An export you can't load within RTO is only an archive.
   - Does retention outlast a quiet data bug (often weeks)?
   - Same provider and account as the database? One lockout takes both.
   - The app's login must not be able to delete backups; deleted ones should stay recoverable about 14 days.
   - Are small tables included (permissions, file ownership)?
   - Often missing: uploads, scheduled jobs, extension settings, serverless functions, auth settings, API keys. Supabase backups omit Storage objects; its "restore to a new project" also omits the last three.
2. Targets. If none exist, ask in plain words for RPO (recent work you can lose) and RTO (time down, from break to people working). Record them. Say if the backup type can't meet the RPO.
3. Scenario, rotated between drills:
   - Full: latest backup.
   - Partial (most common): one customer's or table's rows from days ago, merged into a copy of today's data without undoing others' work. For one team, take only rows with its id from a side copy.
   - Oldest backup kept: it loads and today's migrations run.

   Method, best first: host's restore to a new project; `pg_dump` or the host's CLI dump, then `psql` into a fresh non-production database; PITR into a copy, for a specific moment. **Never restore in place on production for a drill:** it can cause an outage and overwrite newer data. Keep dumps out of git: they are production data.

   Dependencies: Can more than one person start a restore (access, two-factor device)? Does the plan allow it, and is cost shown first? Is progress visible? Is anything unreachable at 2 am (vendor, ticket, one laptop), or the runbook if app and host are down? Sometimes have someone else run it from the written steps alone.
4. Answer key from production, read-only: main table row counts, one known record, user count, migration version.
5. Restore. Time it from the decision until the app works on the restored data, not until the command ends. Record or estimate noticing and deciding time too.
6. Verify. On failure, find why, fix it, re-run that check.
   - Not truncated; known record, migration version and counts match, allowing for later writes.
   - A few uploads open in the app (a photo without its row, or the reverse, is lost).
   - Test account signs in, or note auth users didn't come back.
   - Company A can't see company B's data; run access-rule tests on the copy.
7. Record actual RPO (backup age) and RTO, targets met or not, surprises, and everything set up by hand. Ticket what failed, was slow, or can't be rebuilt from the repo (the slowest part of recovery).
8. Clean up. Delete the drill copy and dumps (real data, may cost money). Update the runbook's "bad data" section in `its-broken`. Schedule the next drill. Later automate it, with a success report and an alert if none arrives. Suggest soft delete (kept for set days) and scheduled checks of rules that must always hold.

Theirs to decide: targets; paying for plans, add-ons, retention or an outside copy; soft delete and data checks; any restore touching production; who holds or deletes copies of production data.

Passed: `ship-it`, next date in `checkup`. Failed or gaps: fix, re-run. No alert for a missing backup or report: `set-up-alarms`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
