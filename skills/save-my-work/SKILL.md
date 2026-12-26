---
name: save-my-work
description: 'Save your code safely with Git. Say "save my work", "commit this", "undo that", "I messed up git". Use automatically at the start of any new task, before risky changes, or when work is about to be lost.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: basic
---

# Save my work

> **In plain English:** Git is a save system with checkpoints. A branch is a separate save slot for one task, a commit is a checkpoint, and pushing copies your checkpoints to GitHub so they survive if your laptop dies. Done right, every mistake is undoable.
>
> **Use it when:** you start a task, finish a small step, are about to try something risky, or something went wrong.
> **You get:** your work committed and pushed, the commands that ran, and how to undo the last step.
> **Usually takes:** 1 to 5 minutes.
> **Phase:** Build (every day)

**Project rules win.** If the project's `CLAUDE.md` or `CONTRIBUTING.md` names a branch style, commit format or merge method, use it.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Save by itself, then say so

A finished step that isn't saved is one crash away from gone, and people who are new to this don't know when to ask. So:

| Do it, then say it in one line | Ask first, every time |
|---|---|
| Save a checkpoint (commit) on the task's own branch when a step works | Merging into `main` |
| Copy it to GitHub (push), once they've said yes to keeping a private copy there | The very first copy to GitHub, and public or private |
| Make a branch for a new task | Anything that puts the app online or changes what real users see |
| Save a checkpoint before a risky change | Undoing or throwing away saved work, or changing history |

If `main` puts the app online by itself, merging is going live. Say that in the question.

**Off switch:** the project's `CLAUDE.md` says `Auto-save: off`, or the person says "don't save by yourself". Then ask each time.

**Say it plainly.** "I saved a checkpoint, and your private copy on GitHub is up to date. To go back to it, say 'undo the last step'." Asking about the first copy? Name the place: "Should I keep a private copy in your GitHub account (a website that stores projects)? If this computer breaks, you'd still have it. It's free, and only you can see it."

**Words they'll hear:** *save* (commit) is a checkpoint on this computer. *Back up* (push) copies the checkpoints to GitHub. *Merge* makes the finished work part of the main version of the app. It doesn't delete anything.

## Workflow

```
Save progress:
- [ ] 1 Checked where we are (git status, current branch)
- [ ] 2 On a task branch, not main
- [ ] 3 Small commit with a clear message
- [ ] 4 Pushed to the remote
- [ ] 5 Pull request opened when the task is done
- [ ] 6 After merge: back to main, pulled, old branch deleted
```

### 1. Look before you touch

Run `git status` and `git branch --show-current` first (`status` only reads, so run it before any other Git command). Say in one line what you see: branch, unsaved files, ahead or behind GitHub. No repo yet? `git init`, add a `.gitignore` for the stack, first commit, then create the GitHub repo (private by default) and push: `gh repo create <name> --private --source=. --push`. `set-up-github` does the full setup, and checks an old one.

**Your copy and GitHub's copy don't know about each other.** `git status` says "ahead" or "behind" only as of the last `git fetch`. Run `git fetch -p` first when you need the real picture (`-p` also forgets branches deleted on GitHub). `git branch -vv` shows each branch and what it tracks; `git branch -a` shows GitHub's branches too.

**One-time setup (check on a new machine):**
- Git 2.23 or newer (`git --version`). `git switch` and `git restore` don't exist before that.
- Name and email: `git config --global user.name "..."` and `user.email`. The email is stamped on every save and shows if the repo is ever public. GitHub gives you a hidden one under **Settings → Emails**; use that if you'd rather.
- An editor Git opens for messages: `git config --global core.editor "code -w"` (VS Code waits until you close the tab). Without it Git opens Vim; to get out, press Esc, type `:wq`, press Enter.
- **Signing in to GitHub:** GitHub no longer accepts your account password for Git. Run `gh auth login`, choose HTTPS, and say yes to using it for Git; it stores the login for you. Git Credential Manager does the same. Without either, Git asks for a password and you paste a personal access token (fine-grained if you can). Why: a token can be limited to one repo and revoked on its own, so a leaked one does far less damage than a leaked password.

**Big files don't go in Git.** GitHub warns at 50 MB and refuses 100 MB, and a big file stays in the history after you delete it. Videos, exports and installers go in storage. Already saved one but not pushed? Undo that save (below), ignore the file, save again.

**Never commit secrets.** Check `.gitignore` covers `.env`, keys and local config before the first commit. Commit the `.gitignore` itself so everyone shares it. It only stops files Git isn't tracking yet; a folder needs a trailing slash (`logs/`). Already committed something that should be ignored? `git rm --cached <file>` (keeps your copy), add it to `.gitignore`, commit. If it was a secret, see Common mistakes. Why: anything pushed to GitHub stays in its history even after you delete it, and bots scan public repos for keys within minutes.

### 2. One branch per task

`main` is the version that works. Every task gets its own branch from an up-to-date `main`:

```
git switch main && git pull
git switch -c <type>/<short-name>     e.g. feat/add-login, fix/cart-total
```

With a ticket number, put it in: `feat/42-add-login`. Two people? Start with your initials (`ib/feat/42-add-login`) so `git branch -a` shows who owns what. Pick one pattern and stick to it.

A branch is a sticky note pointing at your latest checkpoint. It's cheap: make one for every task, even tiny ones. Names: no spaces; slashes are fine. Typo in the name? `git branch -m <old> <new>`.

**Keep branches short-lived.** Merge finished pieces the same day if you can, and never have more than about three branches open. Not ready for people to see? Merge it hidden behind a switch instead of keeping a branch open for weeks: the longer it lives, the worse the merge.

**Don't reuse a branch** after its PR merges. Start a fresh one from `main` for the next task, so each branch tells one story.

**Picking up a teammate's branch:** `git fetch`, then `git switch <their-branch>`. Git makes a local branch that tracks GitHub's copy.

### 3. Commit small and often

A commit = one small step that still works. Commit when a test passes, a screen renders, or before you try something risky.

- **Message header:** `type: what it does` written as a command, lowercase, under about 60 characters, ticket number at the end if there is one. `feat: add email check to signup form (#42)`, not `stuff`, `fixes` or `updated things`. Types: `feat` (new feature), `fix` (bug), `docs`, `test`, `refactor` (tidy-up, same behavior), `chore` (setup, packages). This is the Conventional Commits style; it's what GitHub and `git log --oneline` show.
- **Body (when the header isn't enough):** blank line, then *why* you made the change, links, and how you tested it. The code already shows what changed; the message should say why.
- **Can't say it in one sentence?** Then it's two commits.
- **Group by kind, not by size.** Renaming files? Commit. Then the feature. Commit. Then the docs. Commit. Each commit holds one kind of change, so it's easy to read and to undo.
- Stage on purpose: `git add <files>`, then glance at `git diff --staged` (what you're about to commit). Plain `git diff` shows only edits you haven't staged yet, so it goes blank after `git add`; that's normal. Fixed a typo in another file along the way? Stage and commit it separately. Avoid `git add .` until you've checked nothing unwanted is in there. Two kinds of change in one file? `git add -p <file>` lets you pick piece by piece. `git diff --check` finds stray spaces and leftover conflict marks.
- Tidy-ups and feature changes go in separate commits (see `clean-up-code`).
- Deleting or renaming a tracked file: `git rm <file>` or `git mv <old> <new>`, so Git records it as one change. A deleted file is still in history; deleting doesn't hide a secret.
- No message given, or the editor closed empty? Git cancels the commit. Nothing is lost; run it again.

### 4. Push

First push of a branch: `git push -u origin <branch>` (`-u` links it to GitHub's copy so later `git push` and `git status` know where to look). After that, `git push`. Push at least at the end of every session, even half-done work on your task branch: it's your backup. Unpushed work exists only on one laptop.

**Push rejected?** Someone (or you on another machine) pushed first. Don't force it. `git fetch`, `git merge origin/<branch>`, fix any conflicts, run tests, `git push`.

**Fetch then merge, rather than pull.** `git pull` is `git fetch` plus `git merge` in one go. Doing the two steps lets you look first (`git log --oneline HEAD..origin/<branch>`) so a surprise doesn't land in your work unseen. `git pull` is fine on `main` when you haven't changed it.

### 5. Pull request

When the task works, open a pull request (PR) into `main`. Want eyes on it early, or the checks to run? Open it as a draft: `gh pr create --draft`. Started from an issue? `Closes #12` in the description closes it on merge. Keep it under about 400 changed lines; split bigger work into several PRs. Write the description with `wrap-up`, then review it with `review-my-code` before merging, even when working alone.

**Catch up with `main` first.** `main` may have moved while you worked. `git fetch`, `git merge origin/main` into your branch, fix conflicts on your branch, run the tests, push. Then the PR shows only your change, and the final merge is a clean one. The same conflict keeps coming back? `git config --global rerere.enabled true` makes Git remember how you solved it.

**Merge only when the checks are green.** On a free private repo GitHub won't stop you, so let the command do it: `gh pr checks --watch && gh pr merge --squash --delete-branch`. The merge still needs their yes.

**See what the merge will bring:** `git diff main <branch>` (name both branches: with one name Git compares it with your working folder and flips the + and -). A diff can't predict conflicts; only merging shows those.

The best merge is a "fast-forward": `main` hasn't moved, so Git just slides the sticky note forward. Otherwise Git makes a merge commit with two parents, one from each branch.

### 6. After the merge

```
git switch main && git pull
git branch -d <branch>
git fetch -p          (forgets branches deleted on GitHub)
```

If `git branch -d` refuses with "not fully merged", your `main` isn't up to date with GitHub's yet. Pull `main` and try again. Don't reach for `-D` (force delete) unless you're sure the work is on GitHub.

**Mark releases with a tag.** A tag is a sticky note that never moves: `git tag -a v1.0.0 -m "first release"`, then `git push origin v1.0.0`. Use a `v` prefix so a tag never shares a name with a branch.

## Finding things in history

All of these only read; nothing changes.

| Question | Command |
|---|---|
| What happened on every branch? | `git log --oneline --all --graph` (add `--stat` for which files each commit touched) |
| Who last changed each line of this file? | `git blame <file>` (or the Blame button on GitHub). It can't show deleted lines |
| When was this text added or removed? | `git log -S "text" -p --word-diff` |
| When was any line containing this text changed? | `git log -G "text" -p` (accepts patterns) |
| Which commit message mentions this? | `git log --grep "text"` |
| Where in the code is this word? | `git grep -i -n "word"` (tracked files only, so it skips `node_modules`) |
| Which commit broke it? | `git bisect` (below) |

**Find the commit that broke it (`git bisect`).** Git checks out the commit halfway between a good and a bad one; you test and say which it is; it halves again. Ten tries cover about a thousand commits.
```
git bisect start
git bisect bad                 (the current version is broken)
git bisect good <old-id>       (a commit you know worked)
...test, then: git bisect good   or   git bisect bad
git bisect reset               (always finish with this)
```
Reload files in your editor after each step. Have a test that shows the bug? `git bisect run <test command>` does the whole search for you (exit 0 means good, 125 means "can't test this one, skip it").

**Looking at an old version:** `git checkout <id>` puts you in "detached HEAD": you're on no branch. Look only. Want to change something there? `git switch -c <new-branch>` first, or new commits get left behind when you switch away.

## Getting out of trouble

Pick the gentlest fix that works. If unsure, make a backup branch first: `git branch backup-<date>`.

| Situation | Safest fix |
|---|---|
| Undo edits to a file you haven't committed | `git restore <file>` (those edits are gone, so confirm first) |
| Unstage a file | `git restore --staged <file>` |
| Fix the last commit's message, or add a forgotten file, not pushed yet | `git commit --amend` (stage the forgotten file first). Check `git status` first: anything already staged goes into the amended commit too. Only amend the newest commit on the branch |
| Undo a commit that's already pushed | `git revert <commit>` (adds an "anti-commit" that cancels it; history stays honest) |
| Undo the last commit, not pushed, keep the changes | `git reset HEAD~1` (the default `--mixed`: changes come back as unstaged edits). `--soft` keeps them staged. **Avoid `--hard`**: it throws the changes away. `HEAD~1` means "one commit back", `HEAD~2` two |
| Deleted a branch by mistake | Git printed its commit id when you deleted it: `git branch <name> <id>` brings it back |
| Worked on `main` by mistake, not pushed | Commit, `git switch -c <new-branch>` (your work is now safe there), `git switch main`, `git reset --hard origin/main` |
| Edited on the wrong branch, not committed | `git stash`, switch to the right branch, `git stash pop`. Stashes stay on your machine only, so don't use them to store work; use a branch |
| "Lost" a commit after a reset, a deleted branch or detached HEAD | `git reflog` lists every place you've been (kept about 90 days, this machine only). Find the id, then `git branch rescue <id>` |
| A fix on your branch is needed on `main` now, but the branch isn't ready | Best: a small fix branch from `main` and a PR. Last resort: `git switch main`, `git cherry-pick <id>` (copies the commit with a new id; may conflict) |
| Merge conflict | `git status` lists the files. In each, choose: keep yours, keep theirs, keep both, or write a new version. Delete the `<<<<<<< ======= >>>>>>>` markers, run tests, `git add` the files, `git commit`. Want out instead? `git merge --abort` |
| "I broke everything" | `git log --oneline`, find the last good commit, make a new branch from it; nothing is deleted |

**Merge, don't rebase, while you're learning.** Rebase replays your commits on top of another branch and gives them new ids, so never rebase commits someone else already has.

**Never on shared branches:** `git push --force`, `git reset --hard` on pushed commits, or amending pushed commits. Why: it rewrites history other people (or other machines) already have, and their work can vanish. Use `revert` instead.

## Common mistakes

- **Working on `main`.** One bad change and there's no clean version to fall back to.
- **One giant commit at the end of the day.** You can't undo just the bad part.
- **Messages like "wip" or "still broken".** Fine for a minute, useless next week. Fix the last one with `git commit --amend` before pushing.
- **Never pushing.** A dead laptop loses everything.
- **Typing your GitHub password when Git asks.** It's refused. Use `gh auth login` or a token.
- **Force-deleting a branch (`-D`) because `-d` refused.** `-d` refuses for a reason: check the work is on GitHub first.
- **Opening a PR from a branch that's far behind `main`.** Catch up first, or the conflicts land on the reviewer.
- **Spaces in file and folder names.** Every command then needs quotes. Use hyphens.
- **Deleting the `.git` folder.** That deletes the whole history; your files stay, every save point goes.
- **Committing `.env`.** Make a new key at once and kill the old one (`fix-a-leaked-key`). Deleting the file is not enough, and cleaning the history doesn't replace a new key.

## Stays human

- The first yes to a copy on GitHub: creating the repo and deciding public or private.
- Approving any force push or history rewrite.
- Merging the pull request.

## Next step

- Ticket finished and saved → a good moment to close this session. Say: "Start ticket <number>" in a new one.
- Before merging → `review-my-code`. Write the PR text → `wrap-up`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
