---
name: ship-it
description: 'Check a change before real users get it. Say "ship it", "deploy", "go live", "is it safe to release". Use automatically before merging to the main branch, a release or a deploy.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: intermediate
---

# Ship it

> **In plain English:** This is the check you run before a change goes live. Think of a theater show: you rehearse at home (local), run a dress rehearsal on the real stage with empty seats (preview or staging), then open to a paying audience (production). An understudy is ready (the rollback plan) and someone watches from the wings (monitoring).
>
> **Use it when:** a change is about to be merged to main or released to real users.
> **You get:** a release checklist with evidence for every box, a written rollback plan, and a named person watching after deploy.
> **Usually takes:** 10 to 20 minutes for a small change, 30 to 60 minutes for one with a migration or a first launch.
> **Phase:** Ship

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a release process, environments, verify command, bake time or rollback method, follow those. This skill fills the gaps.

**Project state:** Read the project state first, if the project has one. When done, update it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before merging anything to the main (production) branch.
- Before a release that real users will see. Be extra careful when it has a database migration, a new environment variable, a new third-party service, or a pricing or permissions change.
- When the user asks "can I ship this?" or "what's the rollback?"

Skip the full gate for changes that never deploy (notes, a docs-only repo). Still run CI.

## The three environments

| Environment | Theater analogy | What it is | Data it may touch |
|---|---|---|---|
| Local | Rehearsing at home | Your laptop | Fake or seed data only |
| Preview or staging | Dress rehearsal on the real stage, empty seats | A deployed copy of the app, built like production | A separate non-production database and keys |
| Production | Opening night | What real users use | Real data, real money |

**Rule 1: preview and staging never hold production keys.** Why: otherwise every test is an experiment on real customers.

**Rule 2: every environment is built and deployed the same way,** from what is in the repo. The only differences are environment variables. Why: a fix made by hand in one environment (a dashboard toggle, a manual SQL change) that never goes back into the repo is how "it worked in staging" turns into a production surprise.

**Rule 3: deploy is not release.** Keep them apart, usually with a feature flag. Then you can:
1. Ship the code quietly (flag off).
2. Turn it on for yourselves first.
3. Turn it on for a few users.
4. Turn it on for everyone.
5. Turn it off in seconds if it misbehaves.

## Workflow

Copy this checklist into the response (or the pull request) and tick it off:

```
Release gate:
- [ ] 1. CI green on the final commit (lint, types, tests); no test deleted or weakened without a note
- [ ] 2. Database changes tested outside production first, and safe with the currently live build
- [ ] 3. Preview or staging opened, changed screens clicked through, no placeholder text left (search for `NEEDS:` and "lorem"), confirmed it points at non-production data
- [ ] 4. Secrets and config set per environment; no secrets in client code or git
- [ ] 5. Rollback plan written (code, config and data); risky features behind a flag
- [ ] 6. Smoke test right after deploy, then a named person watching for a stated time, with a "roll back if" rule
- [ ] 7. Gate re-checked: every box has evidence, not "should be fine"
```

**What Claude may and may not do.** Claude may read deploy status, logs, environment variable names (never values) and migration lists to fill in evidence. Claude does not deploy to production, run production migrations or change production secrets unless the user explicitly asks for that exact action.

### 1. CI green

- Run or read the project's verify command and CI status on the **final** commit, not an earlier one.
- If a test was deleted, skipped or loosened, the pull request must say why. Otherwise stop and ask.
- A pull request too large to review in one sitting is a risk in itself. Suggest splitting it. Why: the bigger the batch of changes in one deploy, the more can go wrong at once, and the harder it is to tell which change caused it.
- If the change adds a feature flag, the tests run with the flag on. The off path must still work too.

### 2. Migrations tested outside production

- Order: apply the migration locally → then to staging → then test the app against staging. Never try a migration for the first time on production.
- **Backward compatible (old code still works after the change):** the build that is live right now must still work after the migration runs. Why: rolling back code usually does not roll back the database. A migration that breaks the old build leaves you with no clean way back.
- **Use two phases (expand, then contract):**
  1. Expand: add the new column or table, plus code that can read both the old and new shape.
  2. Contract: later, in a separate release, remove the old one once nothing uses it.
- Destructive steps (drop, rename, change type) go in a later release, after the code stops using the old shape.
- Try it on realistic data size, and time it. Why: a migration that finishes instantly on seed data can lock a large production table for minutes. Use a staging copy with production-like volume, or ask what the largest table holds.

### 3. Preview or staging checked

- Open the deployed preview, not just the local build. Click through every changed screen. If the main money or data path was touched, walk through it too.
- Check that the preview's database and API settings point at non-production. Read the setting; do not assume.
- Confirm the preview was built by the same pipeline (the automated build-and-deploy steps) that builds production. If anything in production was changed by hand, get it into the repo (or the written config list) before this release.

### 4. Secrets per environment

- Each environment gets its own values for keys and connection strings. Production values live only in the production scope.
- Server-only secrets never go in client code or in variables the framework exposes to the browser. These are keys that bypass access rules, for example a Supabase secret key.
- No secret values in the diff, the pull request text, logs or screenshots.
- On many hosts, changing an environment variable only takes effect on the next deploy (true on Vercel). Plan a redeploy.

### 5. Written rollback plan

Write answers to three questions in the pull request:

| Question | Typical answer |
|---|---|
| How do we put the old code back? | The host's rollback to deployment X, or revert the commit and redeploy |
| What does that NOT undo? | Database changes, environment variables and data written in the meantime. Example: Vercel's Instant Rollback serves an earlier build. That build keeps the environment variable values it was built with, and the database is not touched. So if a leaked key was rotated, rolling back can bring the old key back. Check before you roll back. |
| How do we fix data if needed? | A written data fix, or "restore to a separate copy and copy back rows" (see `test-backups`) |

Note any platform quirk that affects the next step. Example: after a Vercel Instant Rollback, new pushes do not go live until the rollback is undone.

List the ways back in order, least risky first, and say which apply:

1. **Turn off the flag.** No deploy, seconds to do. Only possible if the feature is behind one. So for anything risky (new checkout step, new pricing rule, new permission check), suggest a flag that starts off.
2. **Roll back** to the previous deployment.
3. **Fix forward.** Only safe when tests are fast, deploys are quick and monitoring can confirm the fix within minutes. Why: otherwise you stack a second untested change on top of the first.

**Always tell the person how undo works, in one or two plain lines,** even when the answer is "not ready yet" or the app isn't online: "If an update goes wrong, we put yesterday's version back from <host>. It takes about a minute. It doesn't undo changes to saved data."

### 6. Smoke test, then someone watching

**Smoke test (right after the deploy finishes).**
1. Prove the new build can reach everything it depends on: the database, any external service or API it calls, and file storage.
2. Push one harmless test action through the main path. Example: sign in as a test account and load a record, or create and delete a test draft.
3. If it fails, roll back. Do not debug on live traffic.

Why: this catches a wrong connection string or a missing environment variable, which no test in CI can see.

**Watching.**
- Name the person and the time window (the bake period) before merging.
- A change is not done when the deploy finishes. It is done when it works as intended in production.
- The watcher looks at what users feel: errors, slowness, traffic drops, the main business action (save, checkout, submit), and the numbers for the feature just shipped (is anyone using it, is it succeeding).
- Write down the exact deploy time. Why: any jump in a graph can then be lined up with it. Most production problems start with a change, so "what changed, and when" is the first question in any investigation.
- Agree the trigger in advance: "if the error rate rises or the main action fails, turn off the flag or roll back first, investigate second." If it becomes an incident, use `its-broken`.
- Do not release right before the only person who can roll back goes offline. Do not release when the business can least afford trouble (month-end billing, a busy season, a customer demo, an audit).
- For who watches, which dashboards and alerts exist, and how they reach a person, see `set-up-alarms`. If nothing would tell you this feature is failing, set that up before a release to real users.

### 7. Check, fix, re-check

Go back through the gate. Any box without evidence (a link, a log line, a test run, a screenshot) is not ticked. Fix it and check again.

## Deeper checks (added in 0.11)

Use these on bigger releases, or when the change touches data or settings.

- **Design for the "during" state.** While a zero-downtime deploy runs, old and new code serve users side by side. Ask: can the old code survive the new database? Can the new code read old data? If not, split the release (rule 5 in `deploy-automatically` has the safe order for a database change).
- **Migrations ship on their own.** A migration and the code that needs it in one deploy loses writes made by the old code mid-deploy. Add first, remove last; constraints (NOT NULL, foreign keys) only after all old code is gone.
- **Test migrations on messy data.** Old rows from years ago break migrations that tidy test data never will. Use a scrubbed copy shape or a seed that includes nulls and odd values.
- **Settings changes are releases too.** Config pushes cause about as many outages as code pushes (Google found this in its own outages). Put env var and config changes through this checklist.
- **Deploy is not release.** Ship the code dark behind a flag that defaults off, then release on its own schedule.
- **Working days, people around.** Don't let a rollout finish on a weekend or late at night with nobody watching.
- **One release at a time.** Two overlapping canaries or rollouts make it impossible to tell which one hurt.
- **Is the live site still telling Google to keep out?** The practice copy has a "don't show in search" setting (`noindex`, or a blocked `robots.txt`). Copied to the live site it quietly hides you for weeks. Check it right after every launch.
- **Look at the live app the way your user does, the same day.** Do the changed thing yourself and find it in the numbers.
- **Health route.** A route that reports the version and whether the database answers makes the smoke test and the "did something just ship?" question one click.
- **Bill check for new paid services.** Anything new that charges by use gets an alert before release (`watch-my-bill`).

## Output

**In chat, start with a clear yes or no:** "No, not for real customers yet" or "Yes, it's safe to ship." Then:
1. The **top 1 to 3** things that must be fixed first, one plain line each. The rest go under "Also before launch".
2. How undo works.
3. What wasn't checked.
4. The exact words to say next.

**Look for promises the app can't keep.** Read what the screens tell people to do ("call us to cancel") and check that someone can really do it (can the owner cancel a booking?). A gap here is a must-fix.

"Not yet" is a good result. It means the check worked.

Use `references/release-checklist.md`.
- Paste the short section (A and B) into every pull request to the main branch.
- Use the full version, including the launch-readiness questions in section C, before a release to real users.

After any bad release or incident, add the lesson to the checklist. The checklist is the team's memory of what went wrong before, so the next person does not have to learn it the hard way.
Keep the list for steps people **forget**, not for everything you do. A list nobody reads protects nobody.

## Common mistakes

- **Preview builds using production keys.** Every pull request becomes a live-data experiment.
- **Assuming rollback undoes the database.** It usually rolls back code only.
- **Ticking boxes from memory.** "CI was green yesterday" is not evidence for today's commit.
- **Nobody watching.** Most bad deploys are visible within minutes to someone who is looking.
- **Forgetting to undo a rollback,** so the next fix never goes live.
- **Hand-made fixes in one environment.** Staging and production drift apart, and the next deploy undoes or trips over the fix.
- **Big-bang launches.** Turning a risky feature on for everyone at once, with no flag to turn it off again.

## Stays human

Claude checks and drafts; people decide:
- Merging to main and promoting to production.
- Rolling back, pausing production, or changing production secrets.
- Accepting a release with an unticked box, and why.
- Release timing, and telling customers about a change.
- Paying for a plan, add-on or new environment.

## Next step

- Released → `set-up-alarms` for who watches and how, if it is not already in place.
- Something broke after deploy → `its-broken`.
- Before the first real customers → `test-backups` to prove you can get data back.
- Setting up the pipeline itself → `deploy-automatically`. Risky feature → put it behind a switch and turn it on for a few people first.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
