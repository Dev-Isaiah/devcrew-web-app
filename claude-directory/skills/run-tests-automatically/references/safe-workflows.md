# Safe workflows

- `permissions: contents: read` at the top; extra rights per job.
- Use few actions; vet with `check-a-package`. Pin each one, and shared workflows, to a full commit id with the version in a comment: `uses: actions/checkout@<40-character id> # v7`. Take the id from that release's page. Dependabot brings updates (`update-packages`).
- Never put PR titles, branch names, issues or commit messages straight into `run:`. Pass through `env:` and quote.
- Strangers' changes: `pull_request`, never `pull_request_target` (it runs with your keys).
- Never a self-hosted runner on a public repo.
- One value per secret. Everyone who can push can reach them all. Leaked in a log: delete it, make a new key. Prefer OIDC, limited to this repo and branch.
- Timed runs need the file on main; public repos stop them after 60 quiet days.
- Read each workflow against this list before saving. If the project already has `actionlint` or `zizmor`, run them.
