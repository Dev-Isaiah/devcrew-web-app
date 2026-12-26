# GitHub Actions sketch (tests only)

A starting point to adapt. Check the current GitHub Actions and Playwright docs for action versions before copying. Replace commands with the project's own.

`.github/workflows/tests.yml`
```yaml
name: tests
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read          # the workflow's token can only read the code

concurrency:              # a new push cancels the older run on the same branch
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  checks:
    runs-on: ubuntu-latest
    timeout-minutes: 10      # a stuck job would run for 6 hours
    services:
      postgres:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: postgres
        ports: ['5432:5432']
        options: >-
          --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 10
    env:
      NODE_ENV: test
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/postgres   # throwaway CI database
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false   # don't leave the login on the machine
      - uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test            # unit + integration + API
      - run: npm run build

  browser-smoke:
    needs: checks            # don't pay for browsers when lint fails
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false   # don't leave the login on the machine
      - uses: actions/setup-node@v7
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --grep @smoke
        env:
          E2E_USER_EMAIL: ${{ secrets.E2E_USER_EMAIL }}       # test-only account
          E2E_USER_PASSWORD: ${{ secrets.E2E_USER_PASSWORD }}
      - uses: actions/upload-artifact@v7
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 5  # free storage is 500 MB
```

`.github/workflows/nightly.yml`: same shape with
```yaml
on:
  schedule:
    - cron: '0 6 * * *'   # 06:00 UTC daily
  workflow_dispatch:
```
running the full browser suite, visual checks, Lighthouse CI and the load test.

## Look for keys on every push (private repos need this most)

GitHub's own secret scanning isn't there for private repos on a personal account. Two changes to the `checks` job do the same work for free, with no extra job to pay for:

```yaml
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0       # the whole history, so an old key is found too
          persist-credentials: false
      - name: Look for keys
        run: docker run --rm -v "$PWD:/repo" ghcr.io/gitleaks/gitleaks:v8.30.1 git /repo --redact --verbose
```

Check gitleaks' releases page for the newest version. A big old repo makes this slow: scan the history once by hand, then drop `fetch-depth: 0`, which leaves only the newest save to check.

## Notes on the actions (checked on GitHub, 2026-12-26)
- Latest major versions: `actions/checkout@v7`, `actions/setup-node@v7`, `actions/upload-artifact@v7`. Check the releases pages again before copying; versions move. Then pin them: `gh actions-lock` (see `safe-workflows.md`).
- `setup-node` v5 and later turn on npm caching by themselves when `package.json` has a `packageManager` field (v6 limited this to npm). `cache: npm` above is still fine. Turn it off with `package-manager-cache: false` if a cache causes trouble.
- These versions run on Node 24 inside the runner. GitHub-hosted runners are fine; a self-hosted runner needs version 2.327.1 or later.
- `setup-node` v7 no longer sets a dummy `NODE_AUTH_TOKEN`. If you publish to npm, set the token (or use trusted publishing) yourself.
- `permissions: contents: read` follows GitHub's advice to give the workflow's token only the access it needs. A job that comments on PRs or deploys gets its extra permission on that job only.
- Never run tests from forks with secrets (`pull_request_target`). `checkout` v7 blocks checking out fork code in `pull_request_target` and `workflow_run` workflows by default for this reason.

## Make the checks required (the user does this, or approves it)
Public repo: a ruleset on `main` that needs a pull request and the checks `checks` and `browser-smoke`. Private repo on a free account: GitHub won't enforce it, so use the push guard and merge with `gh pr checks --watch && gh pr merge --squash`. Commands for both: `../../set-up-github/references/protect-main.md`.
