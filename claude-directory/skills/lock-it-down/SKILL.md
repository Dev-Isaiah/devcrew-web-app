---
name: lock-it-down
description: 'Turn on guards that catch security mistakes. Say "lock it down", "set up security", "stop me pushing keys". Use once per repo, before the first real users, or after making a repo public. Start this skill first when a request matches.'
---

# Lock it down

Project rules and security tools win. Read `../ask-the-crew/references/plain-talk.md` and the project state. Ask before installs or GitHub settings changes. New tables, files and pages start private.

`gh repo view --json visibility` decides steps 4, 6, 7. Never answer "it may need a paid plan". Copy the steps as a checklist and tick them off.

1. **Your own rule.** Never open secret files (`.env*`, except `.env.example`), write a key outside them or run a destructive command. This version of DevCrew has no script that blocks these, so do every step.
2. **Deny rules, set by the person.** They type `/permissions` and add deny rules for `Read(./.env)`, `Read(./.env.local)`, `Read(./.env.production)` and `Read(./**/*.pem)`. Give them the lines; never change Claude's settings yourself.
3. **gitleaks on commit.** The person installs gitleaks (github.com/gitleaks/gitleaks). Everything below stays in this project and waits for a yes.
   - No hook tool: commit `.githooks/pre-commit` (`chmod +x`): `#!/bin/sh`, then `gitleaks git --pre-commit --redact --staged --verbose`. README: `git config core.hooksPath .githooks` turns it on for this project.
   - `pre-commit`: add `gitleaks` from `https://github.com/gitleaks/gitleaks` to `.pre-commit-config.yaml`; the person runs `pre-commit install`.
   - Husky: same line in `.husky/pre-commit`.

   Test: a file with `AKIA` plus 16 capitals must fail to commit. Delete it. Tell the user what the block message means and how to pass a confirmed false alarm: end the line with `gitleaks:allow`, or `SKIP=gitleaks git commit` (`pre-commit` only). Never `--no-verify`: it skips all checks.
4. **Secret scanning.** Public: turn on with push protection in Settings > Advanced Security. Private personal: not available, even on Pro; use step 3 and run gitleaks on every push (`../run-tests-automatically/references/ci-sketch.md`). A pushed key has leaked: replace it (`fix-a-leaked-key`), don't just delete it.
5. **Dependabot.** Same page, free on both: alerts and security updates, applied by `update-packages`.
6. **Code scanning.** Public: CodeQL default setup. Private personal: not available; lint for security in checks (e.g. `eslint-plugin-security`, after `check-a-package`). For logic flaws, run `security-check` on risky changes.
7. **Protect main** (`../set-up-github/references/protect-main.md`). Public: ruleset requiring PR and passing checks, no force push or deleting; solo devs can bypass by PR in emergencies. Private free: a reminder, not a lock (say so): push guard per computer, merge only on green. Read `.github/workflows/` changes line by line, whoever sent them: they can read all secrets (`safe-workflows.md` beside `ci-sketch.md`).
8. **Guard checklist.** Save in project docs; re-check in `checkup`. Header: repo, visibility, date, by. Table: guard, status (on/off/not available), why or free replacement. Rows: guards above (fake key tested?), gitleaks on push, outside actions pinned, checks read-only, alerts reach a real inbox.

Tune noisy guards, don't turn them off.

**Their call:** paid plans (free guards first), if a flagged secret is real, clicks `gh` can't do.

**Next:** `check-a-package`, `lock-my-accounts`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
