# Stay inside the free minutes

Numbers checked on GitHub's docs, December 2026. They change: https://docs.github.com/en/billing/concepts/product-billing/github-actions. The full table for a free account is in `../../set-up-github/references/github-free-plan.md`.

**Public repo?** GitHub's normal machines are free. Skip this page, but still set time limits.

**Private repo, free account:** $12 of machine time a month. That's about 2,000 minutes on normal Linux, 1,200 on Windows, or 190 on a Mac.

## See where it goes

GitHub: **Settings → Billing and licensing → Usage** (for the account, not the repo). For one repo: **Insights → Actions usage metrics** if it's there, or list the slow ones:

```
gh run list --limit 50 --json workflowName,event,createdAt,updatedAt,conclusion
```

Quick guess: jobs per run, each rounded up to a whole minute, times runs per day, times 30. Two jobs of 3 minutes each, 10 pushes a day, is 1,800 minutes. That's nearly all of it.

## Save, biggest first

1. **Cancel runs nobody needs.** A new push makes the last run pointless.
   ```yaml
   concurrency:
     group: ${{ github.workflow }}-${{ github.ref }}
     cancel-in-progress: true
   ```
   Not on a workflow that puts things live: stopping halfway can leave it broken.
2. **Run once per change, not twice.** `on: push` for every branch **plus** `on: pull_request` runs everything two times. Use `pull_request`, and `push` only for `main`.
3. **Put a time limit on every job:** `timeout-minutes: 10`. Without one, a stuck job runs for 6 hours. That's 360 minutes gone.
4. **Fewer, fuller jobs.** Lint, types and unit tests at 20 seconds each cost 3 minutes as three jobs and 1 minute as three steps in one job. Split only when a job is long, or when waiting costs more than minutes.
5. **Cheap checks first.** Lint before tests, tests before the browser. Stop at the first failure (`needs:`).
6. **Save the downloads.** `cache: npm` on `setup-node`. Treat it as a nice surprise: the run must still work without it. Never put a secret in a cache.
7. **Skip what didn't change.** For checks that aren't required, use `paths:`. For required ones, let the workflow start and skip the job with an `if:`; a skipped job counts as passed, a skipped workflow blocks the merge.
8. **Linux only,** unless you ship something for Windows or Mac. A Mac minute costs ten times a Linux one. Safari testing works on Linux with Playwright's WebKit.
9. **A smaller machine for tiny jobs:** `runs-on: ubuntu-slim` costs a third. Fine for lint or a script. It can't run Docker, so no database container.
10. **Nightly only if someone reads it.** Weekly is plenty for a young app. Add `workflow_dispatch:` so you can start it by hand before a release.
11. **Draft pull requests:** skip the slow browser job with `if: github.event.pull_request.draft == false`, and add `ready_for_review` to the `types:` that start the workflow.
12. **Push when it's ready,** not after every save. Run the quick checks on your own computer first.

## Storage is a separate 500 MB

Files a check saves (reports, screenshots, videos) share 500 MB with packages.

- Save them **only when something failed**: `if: failure()`.
- Keep them for days, not months: `retention-days: 5`. The normal is 90.
- Old ones pile up? Delete them from the run's page.

## It ran out. Now what?

Checks on private repos stop until the first of the month (the billing page shows the date). In order:

1. Run the full check command on your own computer before each merge, and write in the pull request that you did. Free, works today.
2. Fix the biggest waste from the list above, so it doesn't happen again.
3. **Your own computer as the check machine** (a self-hosted runner) is free of machine charges. Only for a private repo where you trust everyone: it runs whatever the workflow says, on your computer.
4. Adding a card is their decision. If they do, set an Actions budget with **Stop usage when budget limit is reached** ticked **first**. Without the tick it only sends an email.

Don't make a private app public to get free checks. Don't open a second account for more free minutes: GitHub's terms allow one free account per person.
