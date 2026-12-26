# Words you'll see: Run tests automatically

Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| CI (continuous integration) | Merging small changes often, with a robot running the checks on each one. |
| Pipeline / workflow | The list of steps the robot runs, written in a file in the repo. |
| GitHub Actions | GitHub's built-in robot that runs workflows. |
| Job | One group of steps in a workflow, on its own fresh machine. |
| Required check | A check that must pass before a pull request can merge. |
| Branch protection / ruleset | GitHub settings that enforce rules on a branch, like required checks. |
| Red / green build | Failing / passing checks. |
| Service container | A throwaway database or service started next to the tests in CI. |
| Secret | A password or key stored safely in CI, hidden from logs. |
| Nightly run | A scheduled run of the slow tests, once a day. |
| Shard | Splitting a test suite across several machines to finish faster. |
