---
name: lock-it-down
description: 'Turn on guards that catch security mistakes. Say "lock it down", "set up security", "stop me pushing keys". Use once per repo, before the first real users, or after making a repo public.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: cloud-security-engineer
  level: basic
---

# Lock it down

> **In plain English:** Guards at the door, so a mistake gets stopped before it's live. Like a smoke detector and a door that locks itself: you set them up once and they keep working while you think about other things.
>
> **Use it when:** setting up a repo, before real users arrive, or after a key slipped through.
> **You get:** each guard turned on (or a clear reason it's off), and a one-page guard checklist.
> **Usually takes:** 30 to 60 minutes once.
> **Phase:** Build, before Ship (Lock 2: catch it before it goes live)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Installing gitleaks or pre-commit, or changing GitHub settings, needs the user's OK first. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## The three locks, and where this fits

1. **Lock 1, stop it before it's written:** `hide-my-keys`, `plan-permissions`, `what-could-go-wrong`.
2. **Lock 2, catch it before it goes live:** this skill, plus `security-check` and the `security-guard` agent on each change.
3. **Lock 3, contain it if it gets through:** `lock-my-accounts`, `watch-for-attacks`, `fix-a-leaked-key`, `respond-to-a-hack`, tested backups.

Each lock assumes the one before it will sometimes fail. That's the point.
**Closed until opened.** New tables, files and pages start private, and someone opens them on purpose. And make the safe way the easy way: a ready starter with the locks on beats a rule people have to remember.

## Workflow

Copy this checklist into the response and tick it off:

```
Lock it down progress:
- [ ] 1. Check the DevCrew guard is on
- [ ] 2. Add Claude Code deny rules for secret files
- [ ] 3. Block keys at commit time (gitleaks)
- [ ] 4. Secret scanning: GitHub's (public repo) or in your own checks (private repo)
- [ ] 5. Turn on Dependabot alerts and security updates
- [ ] 6. Code scanning, the same way
- [ ] 7. Protect the main branch
- [ ] 8. Write the guard checklist
```

### 1. The DevCrew guard (on when the plugin is on)

The plugin ships a Claude Code hook (`hooks/guard.js`) that runs before Claude reads, writes or runs anything. It blocks:
- Reading real `.env` files, private keys and service-account files (`.env.example` is fine).
- `rm -rf` on root, home or everything, `curl ... | bash`, plain `git push --force`, `chmod 777`, disk wipes, `DROP DATABASE`, resetting the linked Supabase database, dumping all environment variables.
- Writing text that looks like a real key (AWS, GitHub, Stripe live, OpenAI, Anthropic, Google, Slack, Supabase secret or service_role, a database URL with a password) into any file except `.env*`.

It needs Node.js (any web project already has it). If Node is missing, the guard quietly lets everything through, so check: `node --version`. It's a speed bump, not a wall: patterns miss things, so the next steps still matter. To turn it off, disable the DevCrew plugin.

### 2. Claude Code deny rules (works without the plugin)

In the project's `.claude/settings.json`:

```json
{ "permissions": { "deny": ["Read(./.env)", "Read(./.env.*)", "Read(./**/*.pem)"] } }
```

Commit this file so every session in the repo gets it. Check with `/permissions`.

### 3. Block keys at commit time

gitleaks checks each commit for keys and refuses it if it finds one. Ask before installing anything. Pick one:

| Project already has | Do this |
|---|---|
| Nothing | Install the gitleaks program. Save a two-line file `.githooks/pre-commit` (`#!/bin/sh`, then `gitleaks git --pre-commit --redact --staged --verbose`), run `chmod +x` on it, commit it, and run `git config core.hooksPath .githooks`. The file travels with the project, but each computer has to run that last command once, so put it in the README's setup steps. |
| Python's `pre-commit` tool | Add to `.pre-commit-config.yaml`: repo `https://github.com/gitleaks/gitleaks`, hook id `gitleaks`, then `pre-commit autoupdate` and `pre-commit install`. |
| Husky (JS git hooks) | Add the same gitleaks line to `.husky/pre-commit`. |

Test it: stage a file containing `AKIA` plus 16 capital letters (a fake AWS-shaped key), commit, and confirm it's refused. Then delete the file. Tell the user what the block message means and how to get past a confirmed false alarm: `SKIP=gitleaks git commit ...` with the `pre-commit` tool, or a `gitleaks:allow` note at the end of that one line in any setup. Never `--no-verify` out of habit: it skips every check.

### 4. Secret scanning

Look first: `gh repo view --json visibility`. On a **free personal account** the answer is fixed, so don't send people hunting for a switch that isn't there:

| Repo | What you get |
|---|---|
| **Public** | Free. **Settings → Advanced Security**: turn on secret scanning **and** push protection. GitHub then refuses a push with a known key in it, and warns about keys already there |
| **Private** | **Not available**, and paying for GitHub Pro doesn't add it. Use step 3 on every computer, plus gitleaks in the checks that run on every push (a ready step is in `../run-tests-automatically/references/ci-sketch.md`) |

GitHub also watches your **account**: it stops known keys going to any public repo. That's on by itself. It doesn't watch private ones.

A key found in your checks has already left your computer. Make a new one (`fix-a-leaked-key`), don't only delete the line.

### 5. Dependabot

Same settings page: turn on **Dependabot alerts** (tells you when a package you use has a known hole) and **Dependabot security updates** (opens a pull request with the fix). Both are free, on private repos too, and **off until someone turns them on**. `update-packages` merges and applies the updates; this skill only turns the alarms on. Before adding a new package, use `check-a-package`.

### 6. Code scanning

It reads the code for common holes (injection, XSS, unsafe redirects).

- **Public repo:** turn on **CodeQL default setup** in the same place. Free, runs on each push and pull request.
- **Private personal repo:** not available on any personal plan. Use the linter's security rules in your checks (for example `eslint-plugin-security`, after `check-a-package`), and run `security-check` on risky changes.

A scanner catches known patterns, not logic flaws, so it adds to `security-check`, it doesn't replace it.

### 7. Protect main

Exact commands for both cases, and how to test them: `../set-up-github/references/protect-main.md`.

- **Public repo:** a ruleset. Pull request needed, checks must pass, no force push, no deleting. A solo dev can still bypass in an emergency, through a pull request.
- **Private repo on the free plan:** GitHub doesn't enforce rules there. Use the push guard on each computer, and merge only when the checks are green. Tell them plainly it's a reminder, not a lock.

**Guard the checks themselves.** Whoever can change a file in `.github/workflows/` can read every secret in the repo's settings. Read those changes line by line, whoever sent them. More in `../run-tests-automatically/references/safe-workflows.md`.

### 8. Guard checklist

Fill `references/guard-checklist.md` with each guard: on, off, or not available, and why. Where a guard isn't available, write down the free one you used instead. Save it where the project keeps its docs. Re-check it during `checkup`.

## Common mistakes

- **Treating one guard as enough.** Each catches different things; layers are the point.
- **Turning a guard off because it was noisy**, instead of tuning the rule or marking the false alarm.
- **Alerts nobody reads.** Make sure GitHub emails reach a real inbox.
- **Setting up the pre-commit hook on one laptop** and assuming the team has it. That's why the same check also runs on GitHub: push protection on a public repo, gitleaks in your checks on a private one.

- **Saying "it may need a paid plan".** Check whether the repo is public or private and give the real answer.

## Stays human

- Any paid plan. The free guards above come first.
- Clicking through GitHub settings, when Claude can't change them with `gh`.
- Deciding whether a flagged secret is a real one.

## Next step

- A guard found a real key → `fix-a-leaked-key`.
- Adding a new package → `check-a-package`.
- Accounts on GitHub, the host and the database → `lock-my-accounts`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
