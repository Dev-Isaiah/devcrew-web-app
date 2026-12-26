# Guard checklist

Repo: ______  Public or private: ______  Checked on: ______  By: ______

| Guard | Lock | Public repo, free account | Private repo, free account | Status (on / off / not available) | Notes |
|---|---|---|---|---|---|
| DevCrew guard hook (Node present?) | 2 | Yes | Yes | | |
| Claude Code deny rules for `.env*` | 2 | Yes | Yes | | |
| gitleaks pre-commit (tested with a fake key?) | 2 | Yes | Yes, the main guard | | |
| gitleaks in the checks on every push | 2 | Good to have | Yes, the backup guard | | |
| GitHub secret scanning | 2 | Yes | Not available | | |
| GitHub push protection | 2 | Yes | Not available | | |
| Dependabot alerts | 2 | Yes | Yes | | |
| Dependabot security updates | 2 | Yes | Yes | | |
| Code scanning (CodeQL) | 2 | Yes | Not available: linter security rules | | |
| Main branch: PR required, checks required, no force push | 2 | Ruleset | Not enforced: push guard, merge on green | | |
| Outside actions pinned, checks' own rights set to read | 2 | Yes | Yes | | |
| Alerts reach a real inbox | 3 | Yes | Yes | | |
