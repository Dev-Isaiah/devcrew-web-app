---
name: set-up-github
description: 'Set up or check your GitHub project the right way on the free plan. Say "set up GitHub", "make a repo", "public or private", "is my repo set up right". Start this skill first when a request matches.'
---

# Set up GitHub

Project rules win. First read `../ask-the-crew/references/plain-talk.md` and the project state. Limits and free swaps: `references/github-free-plan.md`. Setting moved? Check GitHub's docs.

Assume a free personal account. Never suggest paying when a free way works. If only paid works, say so in one line and use the free next-best.

Copy the steps as a checklist and tick them off. List every setting you'd change and get **one yes**. Ask again only before going public, adding people, deleting or renaming. Signing in, two-step login and payment are theirs.

1. Look first, read only: `gh auth status`, `git status`, `git remote -v`, `gh repo view --json` (visibility, default branch, merge settings), `gh ruleset list`, merged PRs, packages, tests, build, who or what pushes to `main`.
   - Signed out: they run `gh auth login` (HTTPS, yes to Git), never you.
   - Do only what's missing and useful; say why you left the rest.
   - "Upgrade to GitHub Pro" is normal on free private, not an error.
   - Can't read a setting: say "I couldn't check this one", give the click path, never list it as off.
2. Public or private? Private for apps to sell, client work, customer details or if unsure. Public for sharing, outside help or a portfolio. Going public shows all history and can't be fully undone: search it all first for keys and private details; if found, start a clean repo. Don't go public only for free settings; say what they'd gain, let them choose. Helpers on a private personal repo can always write; read-only needs a free organization.
3. Before the first push (once pushed, treat it as seen):
   - `.gitignore` before the first commit, from GitHub's template: `.env*`, keys, packages, build output, logs. Check for huge files: over 50 MB warns, over 100 MB is refused; use storage or a release.
   - Search for keys (`hide-my-keys`). If found, move it out and make a new one.
   - Optional: in Settings > Emails, keep your email private and block pushes that expose it. Set the address shown for this project only, with `git config user.email`.
4. Make and push: `gh repo create <name> --private --source=. --remote=origin --push`. From nothing: `--private --add-readme --gitignore <template> --clone`. Needs a README (`write-the-readme`); private needs no licence.
5. Merge settings: `gh repo edit --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false --squash-merge-commit-message pr-title-description --delete-branch-on-merge --allow-update-branch`. Turn off unused wiki and projects. Settings > Actions > General: keep "Read repository contents". Offer to delete old branches, by name, only if the PR merged and the newest commit is the merged one.
6. Protect main: follow `references/protect-main.md`. GitHub enforces no rules on free private, CODEOWNERS included: say it's a reminder, not a lock.
7. Update alerts, off by default: `gh api -X PUT repos/<owner>/<repo>/vulnerability-alerts`, then the same with `automated-security-fixes`.
8. Forms and labels, only if others use it and work is tracked on GitHub: bug form (steps, expected, actual, all required; "cover private details"), PR template (what changed, why with `Closes #`, how checked, how to undo), 4 or 5 labels. `Closes` needs the default branch. A board only past about ten issues. No keys or customer details in issues. Security problems go to `SECURITY.md` (`take-security-reports`).
9. No surprise bill. No card: private checks just stop until next month when the free amount runs out. Card: Settings > Billing and licensing > Budgets and alerts, Actions budget with **Stop usage when budget limit is reached** ticked, or it only emails.
10. Prove it: push a branch, open a PR, see checks run, merge, see the branch go, then run the test in `protect-main.md`. Report a short table (on, off, not on the free plan and the free way used) and save it with the project's docs.

Later: GitHub isn't a backup: monthly `git clone --mirror <url>` elsewhere (no issues or PRs). Losing second step and recovery codes locks you out for good (`lock-my-accounts`). Settings > Repositories > Deleted repositories restores most for 90 days, not forks. Never reuse a renamed repo's old name; it breaks redirects.

Next: `run-tests-automatically`, `lock-it-down`, `save-my-work`, `update-packages`. Key got out: `fix-a-leaked-key`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
