---
name: run-tests-automatically
description: 'Run your tests on every push. Say "set up CI", "run tests automatically", "GitHub Actions", "I ran out of free minutes". Use when tests only run on someone''s laptop.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: sdet
  level: intermediate
---

# Run tests automatically

> **In plain English:** Every time code is pushed, a clean computer runs all the checks and refuses the merge if anything fails. It's the airport security gate: nobody boards because they promise their bag is fine.
>
> **Use it when:** tests only run when someone remembers, or broken code keeps reaching the main branch.
> **You get:** a CI workflow file that runs the checks in the right order, the merge blocked on failure, a nightly run for slow tests, and the team rules for a red build.
> **Usually takes:** 30 to 60 minutes.
> **Phase:** Build

**Scope:** this skill runs tests and blocks merges. Deploying to preview or production, release pipelines and rollbacks belong to `deploy-automatically` and `ship-it`.

**Project rules win.** Use the project's CI provider and existing workflow files. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Teach only when asked or when `CLAUDE.md` says `Teach: on`. Plain meanings are in `references/words.md`.

## Workflow

```
CI progress:
- [ ] 1. Find the full check command and how long each part takes
- [ ] 2. Write the workflow: fast checks first, browser tests after
- [ ] 3. Secrets and test database for CI (no production values)
- [ ] 4. Block merges when checks fail
- [ ] 5. Nightly run for the slow suites
- [ ] 6. Make it fast, and stay inside the free amount
- [ ] 7. Write the red-build rules; prove it by pushing a failing change
```

A GitHub Actions sketch is in `references/ci-sketch.md`. Check current GitHub Actions docs before copying; action versions change. Before a workflow uses a secret, an outside action or runs on strangers' changes, read `references/safe-workflows.md`.

### 1. The checks

Find the one full check command (lint, types, unit, integration, build). If there isn't one, make one in the package scripts and ask which commands count. Time each part.

### 2. Order the jobs (feedback loops)

| Job | Trigger | Runs | Goal |
|---|---|---|---|
| Fast checks | every push and pull request | install, lint, types, unit, integration (with a service-container database), API tests, build | a few minutes |
| Browser smoke | every pull request | the critical journeys (a browser test tool such as Playwright) against a local build or preview URL | under 15 minutes |
| Nightly | schedule (and before release) | full browser suite, visual checks, speed checks, load test, mutation testing | under an hour |

Young apps can run everything on every push until it gets slow. Each job runs in a clean environment, which removes "works on my machine". Upload reports, screenshots and traces when a job fails.

### 3. Secrets and data

- Tests in CI use a **test database** (a service container or a throwaway database) and **test-only accounts and keys** stored as CI secrets. Never production credentials. **Why:** CI logs and forks are less protected than production; a leaked production key is a breach.
- Workflows triggered by pull requests from forks don't get secrets; design the fast checks to need none.
- Don't print secrets in logs.
- **The robot that runs your checks can reach a lot.** Give it the fewest rights that work, a fresh machine each time, and pin outside actions to an exact commit (`references/safe-workflows.md` has the easy way). Someone who gets into it can change what goes live.

### 4. Block merges

Set the checks as **required** on the main branch so a pull request can't merge while they fail (GitHub: a branch ruleset or branch protection with required status checks). On a free account GitHub enforces that only on **public** repos. On a private one, say so and use the free way: `gh pr checks --watch && gh pr merge --squash`, which merges only if every check passed. Both ways are in `../set-up-github/references/protect-main.md`. Changing repository settings is the user's call: give them the exact steps or ask before doing it.

**A required check must always run.** If a filter skips the whole workflow, the pull request waits forever for a check that never starts. Filter inside the workflow instead (`references/free-minutes.md`).

Git hooks on your own machine are only for fast things (formatting). Slow checks belong in CI, where they can't be skipped.

### 5. Nightly

A scheduled workflow for slow suites. Someone reads the results first thing next morning; a nightly run nobody reads trains everyone to ignore red.

### 6. Make it fast

Long feedback tempts people to ignore failures. Cache dependencies, run independent jobs in parallel, shard browser tests, remove duplicate tests across layers, remove fixed waits, keep the pyramid (most checks at the fast layers). Trigger on app code, config, infrastructure and test changes alike.
**Aim for under 10 minutes** from push to answer. Anything slower runs after the merge or at night.

**On a private repo this also uses up money.** A free account gets $12 of machine time a month, about 2,000 Linux minutes, and every job rounds up to a whole minute. With no card on the account, checks stop when it's gone. Public repos are free. `references/free-minutes.md` shows what to change, biggest saving first, and what to do when it has run out.

### 7. Red-build rules

Write these in `CONTRIBUTING.md` or the test plan:
- **Main is always green.** Whoever broke it fixes it within minutes or reverts.
- **Never merge on red** (you can't tell if the new change is broken too).
- **Never skip, disable or delete a failing test to get green** without a human deciding (same rule as `test-first`).
- A flaky test gets fixed or quarantined with an owner and date, not retried until green.
- Commit small and often, with tests in the same commit.
- A switched-off test has a ticket and a date, or it gets deleted.
- A new kind of check starts as a warning. It blocks merges once it has proved it's right.
- Include one test that starts the app with real-shaped settings. Many failed releases are a missing setting, not bad code.

Prove the setup: push a branch with a deliberately failing test, see the check go red and the merge blocked, then remove it.

## Common mistakes

- **CI that only runs on main**, after the merge.
- **Production secrets in CI.**
- **A 40-minute pipeline on every push.** People stop waiting for it.
- **Retrying the whole suite until it passes.**
- **Checks that run but don't block the merge,** with nobody told that they don't.
- **Nightly jobs and Mac machines on a private repo** nobody worked out the cost of.

## Stays human

Changing repository settings; who owns the nightly results; deciding a failing check may be bypassed.

## Next step

- More tests to run → `test-first`.
- Deploying after green → `ship-it`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
