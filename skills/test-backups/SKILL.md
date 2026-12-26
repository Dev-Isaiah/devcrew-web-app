---
name: test-backups
description: 'Prove your backups really restore. Say "do our backups work", "how much data could we lose". Use automatically when backups are first set up, or before a launch or the first real customers.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: database-engineer
  level: advanced
---

# Test backups

> **In plain English:** Prove you can get your data back before the day you need it. A backup you've never restored is like a spare tire you've never checked: it might be flat, the jack might be missing, and you find out on the side of the highway at night. This skill runs a practice restore (a drill) into a throwaway copy and times it.
>
> **Use it when:** backups are new, something about the database changed, before launch, or every quarter.
> **You get:** a drill record with your real "how much could we lose" and "how long to recover" numbers, gaps found, and tickets.
> **Usually takes:** 1 to 3 hours for a first drill; under an hour once it's routine.
> **Phase:** Ship, Maintain

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills set recovery targets, a drill schedule, a restore method or a place to record results, use those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. When done, update it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Backups were just set up, or the database host, plan or region changed.
- Before a launch, a first paying customer, or a big data migration.
- On the drill schedule (default: every quarter; the project may set its own).
- The user asks how much data could be lost, or how long recovery would take.

Skip it only if the project stores nothing that can't be regenerated from code and seed files. Write that down as a decision.

## The two numbers

| Term | Plain English | Example |
|---|---|---|
| **Recovery point objective (RPO)** | The most recent work you can afford to lose. Set by how old your newest good backup can be. | Daily backup at 2 am, failure at 3 pm: you lose up to 13 hours of work. |
| **Recovery time objective (RTO)** | How long you can afford to be down, from the moment service breaks to "people can work again". The drill starts its clock at "we decided to restore", so also record how long noticing and deciding took (or estimate it). | Target 4 hours; the drill measured 90 minutes. |

Targets are business decisions, and people choose them. The drill measures the **actual** numbers and compares.

## What you are protecting against

Data loss comes in different shapes. A plan that handles one can be useless for another:

| Question | Range |
|---|---|
| What caused it? | A user, an operator, an app bug, the host, a region outage |
| How much? | Everything, or a few rows for one customer |
| How fast? | All at once (a bad migration), or slowly over weeks (a bug quietly deleting or corrupting records) |

The most common real case: a software bug deletes or corrupts some records, and nobody notices for weeks. A basic drill misses two things this case needs:
1. Backups kept longer than the time it usually takes to notice.
2. A **partial restore**: pull one customer's rows from an older point in time and put them back into live data, without undoing everyone else's work.

## Workflow

Copy this checklist into the response and tick it off:

```
Restore drill:
- [ ] 1. Know what backups exist (type, frequency, retention, what is NOT included)
- [ ] 2. Targets written: RPO ___ and RTO ___ (set by a person)
- [ ] 3. Scenario and restore method chosen that never touch production; recovery dependencies checked
- [ ] 4. Known facts recorded from production (read-only) to check against
- [ ] 5. Restore run into a separate environment, clock started and stopped
- [ ] 6. Restored data verified (not empty, counts, a known record, sign-in, access rules, schema version)
- [ ] 7. Gaps listed (what did not come back, and whether the repo can rebuild it) and actual RPO/RTO recorded
- [ ] 8. Cleaned up, follow-ups ticketed, next drill scheduled
```

### 1. Know what you have

- **What kind of backup?** Daily snapshots, point-in-time recovery, or only manual exports?
- **Replicas are not backups.** A read replica or a synced copy copies a bad delete or a corrupt row within seconds. Only a copy you can go back in time with counts.
- **Backup or archive?** A backup can be loaded back into the running app within your RTO. An export kept for records that cannot be loaded back quickly is an archive. Useful, but not your recovery plan.
- **How long are backups kept, and who can start a restore?** Is retention longer than the time a slow, quiet data bug would take to notice? Example: if backups last 7 days and such a bug would be spotted in a month, the clean copy is gone before anyone looks.
- **Where do backups live?** If they sit with the same provider and account as the database, one account lockout, billing problem or provider incident takes both. An extra copy somewhere else is a human decision about cost.
- **Can the app itself delete them?** It shouldn't be able to. The app's own login has no right to touch backups, and a deleted backup should really go only after about 14 days.
- **Do the small tables come too?** Who may edit what, which file belongs to whom. After the restore, open a few uploaded files from inside the app: a photo without its row, or a row without its photo, both count as lost.
- **What is not in the database backup?** Commonly missing: uploaded files in object storage, serverless functions, auth provider settings, API keys, scheduled jobs and some extension settings. Example: Supabase database backups don't include Storage objects. Its "restore to a new project" doesn't copy Storage, Edge Functions, auth settings or API keys.
- Read the host's current docs; plans and retention change. Note the page and date in the drill record.

### 2. Targets

Ask the user for RPO and RTO targets if none exist. Offer examples in plain terms ("could you live with losing a day of quotes?"). Record them. If the current backup type can't meet the RPO, say so. Choosing a more frequent backup or a paid add-on is a human decision.

### 3. Scenario, method and dependencies (never production)

**Scenario.** Rotate these across drills so each gets practiced:

| Scenario | What it proves |
|---|---|
| Full restore of the latest backup | The basic path works, and how long it takes |
| Partial restore: one customer's (or one table's) rows from a point days ago, compared and merged into a copy of today's data | You can fix a quiet bug without wiping everyone's recent work |
| One team asks for last Tuesday back (apps with teams) | You can restore to a side copy and bring back only the rows with that team's id. Undoing the whole database would undo everyone else's week |
| Oldest backup you keep | It still loads, and today's migrations can bring it up to the current schema (old backups can become unusable after schema changes) |

**Method.** Pick one, in this order of preference:

| Method | When |
|---|---|
| Host's "restore to a new project or instance" | Available on your plan; leaves the source untouched |
| Dump and restore into a fresh non-production database | Any plan. Example: `pg_dump` or the host's CLI dump, then `psql` into a throwaway database |
| Restore from point-in-time recovery into a copy | When PITR is on and you want to test a specific moment |

**Never** use an in-place restore on production for a drill. Why: it can take production offline and overwrite everything since the backup.

Treat dump files as production data: keep them out of git and delete them after.

**Recovery dependencies.** Check these before you start. Why: in a real outage, any of them can be the thing that stops you.
- Who has the access and sign-in (including any two-factor device) to start a restore? Is it only one person?
- Does the plan allow it (feature available, limits, cost shown before confirming)?
- Can you watch its progress, or is it a black box until it finishes?
- Does it depend on anything you do not control and cannot reach at 2 am (a support ticket, a vendor, one laptop)?
- Is the runbook reachable if the app and its host are down?

Every so often, have someone other than the usual person run the drill using only the written steps. Why: that tests the instructions, not one person's memory.

### 4. Record known facts first

From production, read-only, write down your answer key:
- row counts of the main tables,
- one known record and a value on it (for example an order and its total),
- the number of user accounts,
- the current migration version.

### 5. Restore, with a clock

1. Write the start time.
2. Run the restore.
3. Write the finish time.

The clock stops when the app works against the restored data, not when the command finishes.

### 6. Verify (check, fix, re-check)

- [ ] The restore is not empty or truncated. (A "successful" restore of an empty or partial backup is a known trap.)
- [ ] Row counts match the answer key, allowing for writes since the backup time.
- [ ] The known record opens with the same values.
- [ ] A test account can sign in (or note that auth users did not come back).
- [ ] Access rules still hold: a user from company A still can't see company B's data. Run the project's access-rule tests against the copy if it has them.
- [ ] Schema or migration version matches production.

If a check fails, find out why, fix the drill steps or the backup setup, and re-run that check.

### 7. Record results

Fill in `references/backup-restore-drill.md`:
- scenario and backup timestamp used,
- actual RPO (age of the backup),
- actual RTO (clock start to app usable),
- targets met or not,
- every surprise.

List what had to be set up by hand. For each item, say whether the repo can rebuild it, or it lives only in someone's memory or a dashboard. Memory-only settings are the slowest part of a real recovery, so ticket getting them written down or into the repo.

### 8. Clean up and follow up

- Delete the drill environment and local dump files. They hold real data and may cost money.
- Ticket anything that failed or was slow.
- Update the incident runbook's "bad data" section (in `its-broken`) with what you learned.
- Put the next drill on the calendar.
- Over time, automate the drill so it runs often without anyone remembering. Make it report success somewhere a person sees. Alert when the success report does not arrive. Why: a silent drill that stopped running looks exactly like a passing one.
- Suggest (for a person to decide) the cheaper defenses that come before a restore:
  - **Soft delete:** deleted records are hidden and kept for a set number of days, so an accidental delete is an undo rather than a restore.
  - **A scheduled data check** of a few rules that must always hold (for example every order has a customer, every quote total equals its lines).
  - Why: the sooner bad data is noticed, the smaller and easier the restore.

## Output

Use `references/backup-restore-drill.md`. Save the filled-in record where the project keeps ops docs (ask if unclear).

## Common mistakes

- **"We have backups."** Until a restore succeeds, you don't know that.
- **Drilling on production.** The drill becomes the incident.
- **Forgetting files and settings.** The database comes back; the uploaded photos and API keys don't.
- **Measuring only the restore command.** RTO ends when people can work, not when the progress bar ends.
- **Leaving the drill copy running.** It's a second copy of real customer data with nobody watching it.
- **"We have replication."** Replicas copy mistakes instantly. They protect against a dead server, not a bad delete.
- **Only ever drilling a full restore.** The common real case is a few customers' records damaged weeks ago, which needs a partial, point-in-time restore.

## Stays human

Claude plans, checks and records; people decide:
- RPO and RTO targets.
- Paying for a plan, add-on or longer retention.
- Starting any restore that touches production, ever.
- Who may hold copies of production data, and deleting them.

## Next step

- Drill passed → `ship-it` for the release, and add the next drill date to `checkup`.
- Drill failed or found gaps → ticket the fixes, then re-run this drill.
- No alert for a missing backup or drill report → `set-up-alarms`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
