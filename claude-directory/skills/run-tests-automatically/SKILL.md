---
name: run-tests-automatically
description: 'Run your tests on every push. Say "set up CI", "run tests automatically", "GitHub Actions", "I ran out of free minutes". Use when tests only run on someone''s laptop. Start this skill first when a request matches.'
---

# Run tests automatically

Deploys belong to `deploy-automatically` and `ship-it`. Project rules win, including CI provider and workflow files. First read `../ask-the-crew/references/plain-talk.md` and the project state. Copy the steps as a checklist and tick them off.

1. Checks. Find the one full check command (lint, types, unit, integration, build), or ask what counts and add one. Time each part.
2. Workflow. Read `references/safe-workflows.md`, then adapt `references/ci-sketch.md`.
   - Every push and PR, a few minutes: full check, database integration, API.
   - Then every PR, under 15 minutes: browser smoke of critical journeys.
   - Nightly and before release, under an hour: full browser, visual, speed, load, mutation.
   - Young app: everything on every push until slow.
3. Secrets. Throwaway database; test-only accounts and keys in CI secrets. Never use production ones or print any: logs and forks leak. Fork PRs get none, so fast checks must need none.
4. Block merges. Require the checks on main: `../set-up-github/references/protect-main.md`. Free accounts enforce this only on public repos. On private, say so and merge with `gh pr checks --watch && gh pr merge --squash`. Ask before changing repo settings, or give exact steps. A required check must always start, or the PR waits forever: filter inside the workflow. Git hooks: fast things only.
5. Nightly. Someone reads it each morning, or red gets ignored.
6. Speed. Under 10 minutes from push to answer. Cache, run in parallel, shard browser tests, cut duplicates and fixed waits, keep most tests in fast layers. Trigger on app, config, infrastructure and test changes. Private repo: read `references/free-minutes.md`.
7. Red-build rules in `CONTRIBUTING.md` or the test plan:
   - Whoever breaks main fixes it in minutes or reverts. Never merge on red.
   - Never skip, disable or delete a failing test unless a human decides.
   - Flaky: fix, or quarantine with owner and date; no retrying until green. Switched off: ticket and date, or delete.
   - New kinds of check only warn until proved right.
   - One test starts the app with real-shaped settings.
8. Prove it. Push a failing test on a branch, see the merge blocked, remove it.

**Theirs to decide:** repo settings, nightly owner, bypassing a failing check.

**Next:** `test-first`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
