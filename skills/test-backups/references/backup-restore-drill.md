# Backup restore drill record

A fill-in record for a practice restore: restore a backup into a throwaway copy, check it, time it, and write down what you learned.

*Words used here: RPO (how much recent work you can afford to lose), RTO (how long you can afford to be down), point-in-time recovery (restore to any moment in a window), dump (a file export of the database), schema (the database's structure: tables and columns), migration (a script that changes that structure), soft delete (hide a deleted record and keep it for a while).*

## Contents
- Targets (set by a person)
- Step 1. Prepare (scenario, answer key, recovery dependencies)
- Step 2. Restore (start the clock)
- Step 3. Verify
- Step 4. What did not come back
- Step 5. Results
- Step 6. Clean up and follow up

*A backup you've never restored is a hope, not a backup. This drill restores production data into a separate, throwaway environment, checks it, measures how long it took, and never touches production.*

**Drill date:** ______ **Run by:** ______ **Source (production database):** ______
**Host and plan:** ______ **Backup type:** daily / point-in-time / manual export
**Host docs checked (page and date):** ______

---

## Targets (set by a person)

| Term | Plain English | Target |
|---|---|---|
| **RPO** (recovery point objective) | The most recent work we can afford to lose | ____ hours |
| **RTO** (recovery time objective) | How long we can be down, from the moment service breaks to people working again (the drill clock starts at the restore decision; add detection and decision time) | ____ hours |

Can the current backup type meet the RPO? yes / no. If no, who decides what to change: ______

**Retention:** backups kept for ____ days. How long could a quiet data bug go unnoticed? ____ days. Retention longer than that? yes / no
**Where backups live:** same provider and account as the database / elsewhere: ______ *(replicas and synced copies do not count as backups)*

---

## Step 1. Prepare

- [ ] Scenario (rotate between drills):
  - **Full:** latest backup, whole database.
  - **Partial:** one customer's or one table's rows from a point ____ days ago, compared with and merged into a copy of today's data.
  - **Oldest:** the oldest backup kept, then today's migrations run on it to reach the current schema.
- [ ] Backup to restore: date/time ______ (newest daily, or a point-in-time moment)
- [ ] Restore method:
  - **A. Host's restore-to-new-copy feature** (source untouched). Cost shown before confirming: ______
  - **B. Dump and restore** into a fresh non-production database (for example `pg_dump` or the host's CLI dump, then `psql`). Follow the host's current guide.
- [ ] **Never** use an in-place restore on production for a drill.
- [ ] Answer key from production (read-only):
  - Row counts: table ______: ______ table ______: ______ table ______: ______
  - One known record and a value on it: ______ / ______
  - Number of user accounts: ______
  - Current migration or schema version: ______
- [ ] Dump files (method B) stored outside the repo, marked for deletion.
- [ ] Recovery dependencies:
  - Who can start a restore (access, sign-in, two-factor device)? ______ More than one person? yes / no
  - Plan allows it, cost known? ______
  - Progress visible while it runs? yes / no
  - Anything needed that we don't control or can't reach at night (vendor, support ticket, one laptop)? ______
  - Runbook reachable if the app and host are down? yes / no
- [ ] Run by someone other than the usual person, using only the written steps? yes / no

## Step 2. Restore (start the clock)

- [ ] **Clock start:** ______
- [ ] Restore run.
- [ ] **Restore command finished:** ______

## Step 3. Verify

- [ ] Restore is not empty or truncated.
- [ ] Row counts match the answer key (allowing for writes since the backup time).
- [ ] Partial scenario only: restored rows merged into the copy without overwriting newer rows for other customers.
- [ ] Oldest scenario only: migrations brought it to the current schema: yes / no (if no, how far back can we really go? ______)
- [ ] The known record opens with the same value.
- [ ] A test account can sign in, or noted that auth users did not come back.
- [ ] Access rules hold: a user from company A sees zero rows from company B. Project access tests run against the copy: pass / fail / none exist.
- [ ] Migration or schema version matches production.
- [ ] Anything that failed was fixed and re-checked.
- [ ] **Clock stop (app usable on the restored copy):** ______

## Step 4. What did not come back

*Common gaps: uploaded files in object storage and bucket settings, serverless functions, auth provider settings, API keys, scheduled jobs, some extension settings. Check your host's docs.*

| Missing item | How we'd restore it in a real incident | Rebuildable from the repo, or memory/dashboard only? | Time it would add |
|---|---|---|---|
| | | | |

## Step 5. Results

| Measure | Result |
|---|---|
| Scenario | full / partial / oldest |
| Backup timestamp used | |
| Actual RPO (backup age at drill time) | |
| Actual RTO (clock start to clock stop, plus time for missing items) | |
| Targets met? | yes / no |
| Surprises | |

## Step 6. Clean up and follow up

- [ ] Drill environment deleted (it costs money and holds real data).
- [ ] Local dump files deleted.
- [ ] Tickets created for anything that failed or was slow: ______
- [ ] Incident runbook's "bad data" section updated with what we learned.
- [ ] Next drill date: ______ Next scenario: ______
- [ ] Automated drill (if any) reports success somewhere visible, with an alert when the report is missing.
- [ ] Suggested to a person, if not in place: soft delete for user-facing deletes; a scheduled check of the few data rules that must always hold.

---

*See also: AWS Well-Architected Reliability Pillar, "Disaster recovery (DR) objectives"; Supabase docs "Database Backups", "Restore to a new project" and "Backup and Restore using the CLI" as a host example.*
