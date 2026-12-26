# Words you'll see: Lock it down

Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Hook | A small script that runs automatically at a set moment, like before a commit or before Claude uses a tool. |
| Pre-commit hook | A check that runs when you commit and can refuse the commit. |
| gitleaks | A free tool that finds keys in files and git history. |
| Push protection | GitHub refusing a push that contains a key. |
| Secret scanning | GitHub searching the repo for keys and alerting you. |
| Dependabot | GitHub's robot that warns about vulnerable packages and opens fix pull requests. |
| Code scanning / CodeQL | GitHub's tool that reads code for common security holes. |
| SAST | Static analysis: reading code for holes without running it. |
| Ruleset / branch protection | Rules that stop anyone pushing straight to main. |
| False alarm (false positive) | A guard flagging something that isn't really a problem. |
