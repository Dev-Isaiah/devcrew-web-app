# Safe workflows

- `permissions: contents: read` at the top; extra rights per job.
- Use few actions; vet with `check-a-package`. Pin to a full commit: `gh extension install github/gh-actions-lock`, then `gh actions-lock`. Rerun on changes, read the diff, never hand-edit `actions.lock`. Pin shared workflows yourself. Dependabot brings updates (`update-packages`).
- Never put PR titles, branch names, issues or commit messages straight into `run:`. Pass through `env:` and quote.
- Strangers' changes: `pull_request`, never `pull_request_target` (it runs with your keys).
- Never a self-hosted runner on a public repo.
- One value per secret. Everyone who can push can reach them all. Leaked in a log: delete it, make a new key. Prefer OIDC, limited to this repo and branch.
- Timed runs need the file on main; public repos stop them after 60 quiet days.
- Run `actionlint` and `zizmor` (ask before installing).
