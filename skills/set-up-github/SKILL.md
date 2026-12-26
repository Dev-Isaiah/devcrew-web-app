---
name: set-up-github
description: 'Set up or check your GitHub project the right way on the free plan. Say "set up GitHub", "make a repo", "public or private", "is my repo set up right".'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: basic
---

# Set up GitHub

> **In plain English:** GitHub is a website that keeps a copy of your project and its whole history. This gives your project a good home there: the right people can see it, the working version can't be broken by accident, and you never get a surprise bill.
>
> **Use it when:** a project has no GitHub copy yet, or it has one and nobody ever checked the settings.
> **You get:** a private or public repo (project folder on GitHub) with safe settings, and a short list of what's on, off, or not part of the free plan.
> **Usually takes:** 10 to 20 minutes.
> **Phase:** Plan, Build (once per project)

**Project rules win.** If the project already names a host, a branch style or repo settings, use those.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Check, don't recall.** What's free changes. `references/github-free-plan.md` holds the facts and the date they were checked. If a setting isn't where this page says, read GitHub's docs instead of guessing.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Assume the free plan

Unless they say they pay, plan for a **free personal account**. Never suggest a paid plan as the fix when a free way does the job. If something truly needs paying for, say so in one line, give the free next-best, and carry on.

The one fact behind most surprises: **a private repo on the free plan can't make GitHub enforce rules.** Branch protection, rulesets, required reviews, code owners, auto-merge, environments, Pages and wikis need a public repo or a paid plan. Private repos still get unlimited people, issues, projects, pull requests, checks and Dependabot. So protect a private repo from your own computer instead (step 6).

## Workflow

```
GitHub setup progress:
- [ ] 1 Looked at what's there
- [ ] 2 Public or private decided
- [ ] 3 Checked for secrets and huge files before the first push
- [ ] 4 Repo made and pushed
- [ ] 5 Merge settings
- [ ] 6 Main protected (the public way or the private way)
- [ ] 7 Update alerts on
- [ ] 8 Forms and labels, if other people use it
- [ ] 9 Can't be charged by surprise
- [ ] 10 Checked it works, wrote down what's on
```

Show the list of settings you'd change, get **one yes for the whole list**, then do them. Ask again only for: making anything public, deleting, or adding a person.

### 1. Look first

Only reading, nothing changes:

```
gh auth status
git status && git remote -v
gh repo view --json nameWithOwner,visibility,defaultBranchRef,licenseInfo,squashMergeAllowed,mergeCommitAllowed,rebaseMergeAllowed,deleteBranchOnMerge
gh ruleset list
gh pr list --state merged --limit 100 --json headRefName
```

Look at what the project is, too: does it have packages, tests or a build? Who pushes to `main`, people or a script?

- `gh` missing or signed out? They run `gh auth login`, choose HTTPS, and say yes to using it for Git. They sign in, never you.
- Already set up? Skip to the steps that are missing. Don't redo what works.
- **"Upgrade to GitHub Pro or make this repository public"** in an answer is normal on a free private repo. It's the proof that rules can't be enforced here, not an error to fix.
- **Couldn't look at a setting?** Cloud sessions often block some of them. Say "I couldn't check this one" and give the click path. Never list it as off.
- **Only suggest what does something here.** No packages means Dependabot has nothing to watch. No tests or build means there's no check to run. Leave those out and say why in a few words.

### 2. Public or private?

| Choose | When |
|---|---|
| **Private** (the default) | An app you'll sell, a client's work, anything with customer details, or you're not sure |
| **Public** | You want people to use, learn from or help with the code, or it's a portfolio piece |

Private to public is easy later, but it shows **everything, including old versions**. Before that move, search the whole history for keys and private details. If you find any, start a clean repo instead. Going back doesn't pull back copies people already made.

Don't make an app public only to unlock free settings. Say what they'd gain, and let them choose.

**A helper on a private personal repo can always change the code.** There's no "read only" person. Need that? Make a free organization and move the repo there.

### 3. Before the first push

Once it's pushed, treat it as seen.

- `.gitignore` in place before the first save: secret files (`.env*`, keys), packages, build output, logs. Start from GitHub's template for the stack.
- Search for keys: `hide-my-keys` says what counts. Found one? Move it out and make a new one before pushing.
- **Files over 100 MB are refused**, and over 50 MB get a warning. Videos, data dumps and installers don't belong in Git: put them in storage, or attach them to a release.
- Hide your email if you like: GitHub **Settings → Emails → Keep my email addresses private**, and **Block command line pushes that expose my email**. Then set the address it shows you with `git config --global user.email`. Why: your email is stamped on every save and can be read by anyone if the repo is ever public.

### 4. Make it and push

Name: short, lowercase, words joined with hyphens, says what it is (`dog-groomer-booking`, not `project2`).

You already have the code:

```
gh repo create <name> --private --source=. --remote=origin --push
```

Making it on the website instead? Leave it **empty**: no README, no licence, no `.gitignore`. Otherwise GitHub and your computer each have a first save and the push is refused.

Starting from nothing: `gh repo create <name> --private --add-readme --gitignore <template> --clone`.

Always there on day one: a README that says what it is and how to run it (`write-the-readme`), and `.gitignore`. Private repos don't need a licence.

### 5. Merge settings

For one person or a small team, one tidy save per task is easiest to read and to undo:

```
gh repo edit --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false \
  --squash-merge-commit-message pr-title-description --delete-branch-on-merge --allow-update-branch
```

- **Squash** rolls a branch into one save on `main`, named after the pull request.
- **Delete branches after merging** keeps the list short. A deleted branch can be brought back from its pull request.
- **Old project with leftover branches?** List the ones whose pull request was merged and whose newest save is the one that was merged. Offer to delete exactly those, by name. Leave the rest alone.
- Turn off what nobody uses (`--enable-wiki=false`, `--enable-projects=false`).
- **Settings → Actions → General → Workflow permissions:** keep "Read repository contents". A new personal repo starts that way; an older one may not.

### 6. Protect main

Open `references/protect-main.md`. It has the exact commands for both ways, and how to test them.

- **Public repo:** one ruleset. Pull request needed, checks must pass, no force push, no deleting. Does a script fill this repo? Use only the last two, or the rule blocks the script.
- **Private repo on the free plan:** a small guard in the project refuses a push to `main` from your computer, the checks still run on GitHub, and you merge only when they're green. It's a habit with a reminder, not a lock. Say that plainly.

### 7. Update alerts

Free on every repo, private too, but **off until you turn them on**:

```
gh api -X PUT repos/<owner>/<repo>/vulnerability-alerts
gh api -X PUT repos/<owner>/<repo>/automated-security-fixes
```

The first warns you when a package has a known hole. The second opens a pull request with the fix. The rest of the security settings are `lock-it-down`'s job. Regular updates are `update-packages`'s job.

### 8. Forms and labels

Skip this for a project only you touch. Otherwise open `references/track-work.md`: issue forms, a pull request template, a few labels, and a free board.

Want the same forms in all your repos? A public repo named `.github` gives them to every repo you own, private ones too.

### 9. No surprise bill

- **No card on the account:** you can't be charged. When the monthly free amount runs out, checks on private repos stop until next month. Checks on public repos are free.
- **Card on the account:** **Settings → Billing and licensing → Budgets and alerts**. Set an Actions budget with **Stop usage when budget limit is reached** ticked. Without that tick, a budget only emails you.
- How to make the free amount last: `run-tests-automatically`.

### 10. Check it, then write it down

Prove it: push a branch, open a pull request, see the checks run, merge it, see the branch go. Then try a direct push to `main` and see it refused.

Tell them in a short table: on, off, or not part of the free plan (and the free way we use instead). Save it where the project keeps its docs.

## Keep it safe over time

- **GitHub isn't a backup of your account.** Lock the account itself with `lock-my-accounts`. If you lose your second sign-in step and your recovery codes, GitHub can't let you back in.
- **Keep one copy somewhere else**, monthly for anything you'd hate to lose: `git clone --mirror <url>`. That saves the code and its history, not issues or pull requests.
- **Deleted a repo by mistake?** **Settings → Repositories → Deleted repositories** brings most back within 90 days. Forks are the exception.
- **Renamed or moved it?** Old links are sent to the new place. Don't make a new repo with the old name, or that stops.

## Common mistakes

- **Promising a lock that isn't there.** Adding a CODEOWNERS file or rules on a free private repo feels safe and enforces nothing.
- **Making a repo public to get free features** without checking its history first.
- **Making a repo with a README, then pushing a project into it.** Refused. Make it empty.
- **Saving the secret first and adding `.gitignore` after.** It's already in the history.
- **Ten labels, three templates and a board** on a project for one person.
- **Thinking a budget stops the spending.** Only with the stop box ticked.

## Stays human

- Signing in, two-step login, payment details.
- Public or private, and adding people.
- Deleting or renaming a repo.

## Next step

- Checks on every push → `run-tests-automatically`. Security guards → `lock-it-down`. Daily saving → `save-my-work`.
- Accounts and second login step → `lock-my-accounts`. A key got out → `fix-a-leaked-key`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
