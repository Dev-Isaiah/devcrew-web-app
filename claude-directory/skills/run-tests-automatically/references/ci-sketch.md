# GitHub Actions sketch

Use the project's full check command and current, pinned actions.

```yaml
on:
 pull_request:
 push: {branches: [main]}
permissions: {contents: read}
concurrency:
 group: ${{ github.workflow }}-${{ github.ref }}
 cancel-in-progress: true
jobs:
 checks:
  runs-on: ubuntu-latest
  timeout-minutes: 10
  services:
   postgres:
    image: postgres:17
    env: {POSTGRES_PASSWORD: postgres}
    ports: ['5432:5432']
    options: --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 10
  env:
   DATABASE_URL: postgres://postgres:postgres@localhost:5432/postgres
  steps:
  - uses: actions/checkout@v7
    with: {persist-credentials: false}
  - uses: actions/setup-node@v7
    with: {node-version-file: .nvmrc, cache: npm}
  - run: npm ci && npm run check
```

`browser-smoke` job: `needs: checks`, 15-minute limit, Chromium with system deps, Playwright `--grep @smoke`. Upload reports, screenshots and traces with `if: failure()`, `retention-days: 5`.

Nightly: `cron: '0 6 * * *'` (UTC) plus `workflow_dispatch:`.

Private repos lack secret scanning: add gitleaks (`--redact`) to `checks`, with `fetch-depth: 0`.
