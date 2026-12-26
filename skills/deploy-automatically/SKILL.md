---
name: deploy-automatically
description: 'Put merged changes live by themselves, with an undo. Say "auto deploy", "deploy on merge", "CI/CD". Use when deploys are done by hand or from a laptop, or when setting up CI/CD.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: devops-engineer
  level: intermediate
---

# Deploy automatically

> **In plain English:** A car goes fast safely because it has good brakes. This skill builds the brakes first (tests, previews, a rollback button) and then lets every merged change drive itself to production.
>
> **Use it when:** you deploy by hand, from your laptop, or are scared to deploy.
> **You get:** a pipeline plan wired to your host and CI, a tested rollback, and a short list of what to fix before going fully automatic.
> **Usually takes:** 1 to 3 hours the first time.
> **Phase:** Build, before Ship

**Project rules win.** If the project's `CLAUDE.md` or docs name a host, CI system or branch rules, use those. Don't add a paid CI service, deploy tool or new account without asking. `run-tests-automatically` owns *which* tests run and blocking merges; this skill owns what happens *after* they pass.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Why small and often beats big and rare

Undeployed code is unfinished stock: it has unknown bugs until real users see it. Rare deploys get big, big deploys break more, broken deploys tempt people to add review gates, which make deploys rarer and bigger still. The way out is to deploy small things often. Small changes are cheaper to roll back and easier to understand when they break.

## The pipeline (a funnel looking for reasons to say no)

```
merge to main
  → checks (tests, lint, type check, security scan)      [run-tests-automatically]
  → build once
  → preview deploy of that exact build
  → database changes applied on their own, backward compatible
  → promote the same build to production
  → smoke test (home page, login, one key action)
  → watch alarms for a set time                            [set-up-alarms]
  → if bad: roll back (one click or one command)
```

Rules, each with its why:
1. **Build once, promote the same build.** Rebuilding for production can pull in a different package version: you'd be shipping something nobody tested.
2. **Deploy only from the pipeline, never a laptop.** Laptops have uncommitted code and the wrong settings, and a laptop with production rights is a big target.
3. **Short-lived credentials over stored keys.** Most CI systems can log in to the host with OIDC (a token that lasts minutes) instead of a long-lived key pasted into settings. Where a key is unavoidable, `hide-my-keys` says how to store it.
4. **Few people can change the pipeline.** Whoever can edit the workflow file can deploy anything. Protect it like production (Security: `lock-it-down` covers branch rules). **On a free GitHub account, approval buttons and separate secrets per environment only work on public repos.** On a private one, keep the live keys in the host's own settings, not in GitHub, and use the host's promote button as the approval.
5. **Database changes ship separately and stay backward compatible.** During any zero-downtime deploy, old and new code run side by side for a while. A migration that the old code can't handle loses writes. So go in steps: add the new column or table, make the code write to both, copy the old data over, switch reading to the new one, and remove the old one in a later release.
6. **Rollback is designed, not improvised.** Know before the first deploy exactly what "undo" is, and try it once on purpose.
7. **The urgent fix takes the same road.** If the normal way is too slow for an emergency, make it faster (aim for under 30 minutes from merge to live). A secret shortcut is where the next outage starts.
8. **Every build carries its version,** shown on the health route and written in each log line, so "since when?" has an answer.
9. **Old pages stay open in people's tabs.** Keep the last few versions' script files on the server, or those tabs break the moment you deploy.

## Readiness check (before letting every merge go live)

Turning on automatic production deploys is a choice, not a default. Answer each with yes or no:

| Question | Why it matters |
|---|---|
| Are changes small and merged within a day? | Long-lived branches make big, risky merges |
| Does a person or a pair review each change? | Review is the last human check left |
| Do automated tests cover login, money, saving data and permissions? | Those are the bugs users can't forgive |
| Does a broken test block the merge? | Otherwise the pipeline happily ships red |
| Are deploys zero-downtime (old and new can run together)? | Users never see "we're updating" |
| Is there an uptime check and an error alarm? | Someone must notice a bad deploy before users do |
| Has rollback been tried once? | An untried undo fails when you need it |

All yes: turn on auto-deploy to production. Any no: keep a **manual "promote" button** for production (still automatic up to preview) and fix the gaps. Both are fine, as long as someone who may press the button is reachable at 2 a.m.

Legacy app with few tests? Add a few outside-in tests of the main pages first (a browser test tool such as Playwright), then come back.

## Workflow

```
Deploy pipeline progress:
- [ ] 1. Readiness check (table above)
- [ ] 2. Map the current path from merge to live
- [ ] 3. Wire host and CI (previews, promote, protections)
- [ ] 4. Separate migration step
- [ ] 5. Smoke test after deploy
- [ ] 6. Rollback written and tried
- [ ] 7. Auto-deploy on, or a promote button
- [ ] 8. Record it in the project state
```

### 3. Wire it to the host

Most web hosts already do the hard part. On Vercel, Netlify or Render: connect the repo, every pull request gets a preview, merging to main deploys production, and the previous build stays ready for instant rollback. Then decide: let the host deploy on merge, or have CI deploy (useful when tests must pass first and the host can't wait for them). Read the host's current docs for the switch that waits for checks; don't guess menu names. On Vercel, Rolling Releases (Pro) can send a slice of traffic first.

### 4. Migrations

Run them as their own step, before the code that needs them, and only changes the running code can live with (add, don't rename or drop). Test them on preview first (`ship-it`).

### 5. Smoke test

Three to five checks that take under a minute: home page loads, login works, the main action works, a health route returns the version. A good health route reports the version and whether the database answers. If the smoke test fails, the pipeline rolls back by itself if the host allows, or alerts you.

### 6. Rollback

Write the exact steps (host's rollback button or command, how to undo a flag, what to do if a migration already ran). Then do it once on purpose on a quiet day. Remember that a rolled-back build usually keeps the settings it was built with, and that database changes don't roll back with code.

## Output

The pipeline diagram filled in for this project, the readiness table with answers, the rollback steps and when they were last tried, and what's left before full auto-deploy.

## Common mistakes

- "Deploy on push" switched on before any tests exist.
- Rebuilding for production instead of promoting the tested build.
- Shipping a migration and the code that needs it in one deploy.
- A rollback nobody has ever tried.
- Deploying late on a Friday with nobody watching.

## Stays human

Turning on automatic production deploys, granting CI access to production, and anything that changes who can deploy.

## Next step

- `ship-it` before each bigger release.
- `set-up-alarms` so a bad deploy is noticed in minutes.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
