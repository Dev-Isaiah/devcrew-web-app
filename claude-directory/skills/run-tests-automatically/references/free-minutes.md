# Free minutes

December 2026 numbers; recheck. Public repos are free. Private on a free account: $12 a month, about 2,000 Linux, 1,200 Windows or 190 Mac minutes, each job rounded up to a minute. With no card, checks then stop until next month; with one, extra use can be billed. See **Settings > Billing and licensing > Usage**.

Save, biggest first:
1. Cancel replaced runs (`concurrency`), never deploys.
2. Run on `pull_request`, and `push` only for main.
3. `timeout-minutes` on every job, public too; a stuck one runs 6 hours.
4. Fewer, fuller jobs; cheap checks first.
5. Cache downloads, never secrets.
6. Skip unchanged: `paths:` for optional checks, job `if:` for required.
7. Linux only, unless you ship for Windows or Mac.
8. `ubuntu-slim` for tiny jobs: a third of the cost, no Docker.
9. No unread nightly runs or browser jobs on draft PRs (add `ready_for_review` to the default `types:`).

Storage is a separate 500 MB: save files only on failure.

Ran out: run the full check locally before each merge and say so in the PR. Self-hosted runner: private repo, everyone trusted. Adding a card is their decision; first set a budget with **Stop usage when budget limit is reached** ticked. Never go public or open a second account for minutes.
