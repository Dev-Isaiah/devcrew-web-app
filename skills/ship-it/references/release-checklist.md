# Release checklist

A fill-in checklist that proves a change is safe to go live, with a way back if it is not.

*Words used here: CI (the automated checks that run on every push), migration (a script that changes the database structure), feature flag (an on/off switch for a feature, flipped without a new deploy), smoke test (a quick "does it turn on?" check right after deploy), bake period (how long someone watches production after a deploy).*

*Use section A and B for every merge to the main branch. Add section C before any release that real users or customers will depend on. Paste into the pull request description and tick there. Claude can pre-fill the checks it can see; the human boxes stay human.*

**Release / PR:** ______ **Repo:** ______ **Date:** ______
**Author:** ______ **Who is watching after deploy:** ______ **Until (time):** ______

---

## A. Before merging (every time)

**Code and CI**
- [ ] CI is green on the final commit (lint, type check, tests, database tests if any).
- [ ] The project's verify command passes locally on the final commit.
- [ ] No tests deleted, skipped or loosened without a note explaining why.
- [ ] Small enough to review in one sitting. *(If not, split it.)*
- [ ] Any new feature flag: tests pass with it on, and the off path still works.

**Database**
- [ ] No migration in this change, **or**:
  - [ ] Migration applied to a non-production environment first and the app tested against it.
  - [ ] Backward compatible: the build that is live now still works after the migration runs.
  - [ ] Destructive steps (drop, rename, type change) are split into a later release.
  - [ ] Run and timed on production-like data volume, not only seed data. Time taken: ______
  - [ ] New tables have access rules and a test proving them (see the project's table checklist).
- [ ] The migration list in staging matches what production will have after deploy.

**Preview or staging check**
- [ ] Deployed preview opened and every changed screen clicked through.
- [ ] Preview points at the **non-production** database and keys. *(Read the setting, do not assume.)*
- [ ] Main business path checked if touched (for example: build a sample quote and confirm the total).
- [ ] Preview built by the same pipeline as production; no hand-made production changes missing from the repo.

**Config and secrets**
- [ ] Any new environment variable is set for each environment, with different values for production and preview.
- [ ] No secret values in the code, the pull request, logs or screenshots.
- [ ] Server-only keys are not exposed to the browser.
- [ ] Redeploy planned if the host only applies variable changes to new deployments.

**Rollback plan**
- [ ] Risky feature behind a flag that starts off? yes / no / not risky. Flag name: ______
- [ ] How to put the old code back: ______
- [ ] What that does not undo (database, environment variables, data written since): ______
- [ ] Data fix, if one would be needed: ______
- [ ] Fix forward only if tests, deploy and monitoring can confirm a fix within minutes.

## B. After merge (every time)

- [ ] Production deployment finished successfully. Exact deploy time noted: ______
- [ ] Smoke test on production: the build reaches the database, each external service it calls and file storage; one harmless test action through the main path with a test account (sign in, load a record, or create and delete a test draft). Failure means roll back.
- [ ] Watch errors, slowness, the main business action and the new feature's own numbers for the bake period. *Default: at least 15 minutes for small changes, 30 or more for migrations, pricing or permissions. The project may set its own.*
- [ ] If things get worse: turn off the flag or roll back first, investigate second (see the incident runbook in `its-broken`).
- [ ] Flagged feature: turned on for the team first, then a small group of users, then everyone, watching between each step.
- [ ] If the host paused automatic deploys after a rollback, normal deploys are restored.

## C. Extra, before a release to real users

- [ ] Every item in A and B done.
- [ ] Full end-to-end test suite passed against staging.
- [ ] Security advisors or scanners show no open critical items.
- [ ] A backup restore drill passed recently (see the backup restore drill template in `test-backups`).
- [ ] Incident runbook is current and names who talks to customers.
- [ ] Release notes written in plain language (what's new, what changed, known issues).
- [ ] Customer contact told the date and time. Not late on the last workday before a break, and not during a period the business can least afford trouble (month-end billing, busy season, audit, big demo).
- [ ] Someone who can roll back is available for the rest of that working day.

**Launch readiness (first release to real users, or a new service).** Answer each in a line; a "no" is a conversation, not an automatic stop.
- [ ] Monitoring: would we notice this feature failing before a customer tells us? What would we look at? (See `set-up-alarms`.)
- [ ] Alerts: are they few and meaningful, or would someone start ignoring them?
- [ ] Deploys: can we deploy and roll back the same way every time, without hand steps?
- [ ] Known bugs: listed, with severity, and accepted by a person.
- [ ] Sensitive data: does it store or touch payment details, personal data, or anything a contract or law covers? If yes, a person confirms what applies (see `legal-check`).
- [ ] Could someone other than the builder run and fix this in production using the docs we have?

## Sign-off

| Role | Name | OK? |
|---|---|---|
| Builder | | |
| Customer contact (real-user releases only) | | |

---

*See also: Microsoft ISE Engineering Fundamentals Playbook, "Continuous Integration and Continuous Delivery"; Amazon Builders' Library, "Automating safe, hands-off deployments" (Clare Liguori) and "Ensuring rollback safety during deployments" (Sandeep Pokkunuri); Vercel docs "Instant Rollback" and "Environment variables" as platform examples.*
