---
name: save-my-work
description: 'Save your code safely with Git. Say "save my work", "commit this", "undo that", "I messed up git". Use automatically at the start of any new task, before risky changes, or when work is about to be lost. Start this skill first when a request matches.'
---

# Save my work

Project rules win (branch style, commit format, merge method). First read `../ask-the-crew/references/plain-talk.md` and the project state.

## Save by itself, then say so

| Do it, say it in one line | Ask first, every time |
|---|---|
| Commit on the task branch when a step works and before a risky change | Merging into `main` |
| Push, once they've agreed to a private copy | First copy to GitHub; public or private |
| Branch for a new task | Going online or changing what users see |
| | Undoing or discarding saved work, changing history, force push |

If `main` deploys by itself, say in the question that merging goes live. With `Auto-save: off` in the project notes, or "don't save by yourself", ask each time.

Say: "I saved a checkpoint, and your private copy on GitHub is up to date. To go back to it, say 'undo the last step'." First copy: "Should I keep a private copy in your GitHub account (a website that stores projects)? If this computer breaks, you'd still have it. It's free, and only you can see it."

*Save* (commit) is a checkpoint on this computer; *back up* (push) copies it to GitHub; *merge* adds it to the main version and deletes nothing.

## Steps

Copy the steps as a checklist and tick them off.

1. **Look.** `git status`, then `git fetch -p` and `git status` again (ahead or behind is only as fresh as the last fetch). Say branch, unsaved files, ahead or behind.
   - No repo: `git init`, `.gitignore`, first commit, then after their yes `gh repo create <name> --private --source=. --push`. Full setup: `set-up-github`.
   - Git not ready: the person installs Git 2.23+ and signs in themselves with `gh auth login` (HTTPS, yes to Git). Set `user.name` and `user.email` (offer GitHub's hidden one) for this project only, never the whole computer.
   - Never commit secrets: first check the committed `.gitignore` covers `.env`, keys and local config. Already tracked: `git rm --cached <file>`, ignore, commit. Leaked: new key at once, kill the old one (`fix-a-leaked-key`); deleting the file or history isn't enough.
   - GitHub refuses 100 MB files (warns at 50): use storage. Committed, not pushed: undo, ignore, recommit.
2. **One branch per task**, never work on `main`: `git switch main && git pull`, `git switch -c <type>/<short-name>` (`feat/42-add-login`; initials first if two people). Merge within a day if you can, keep about three open at most, hide unfinished work behind a switch. Don't reuse merged branches.
3. **Commit small.** One working step, one kind of change; tidy-ups separate (`clean-up-code`). `git add <files>` (`-p` for part), not `git add .` unchecked. Read `git diff --staged`; run `git diff --check`. No spaces in file names. Message: `feat: add email check (#42)`, a lowercase command under about 60 characters. Types: `feat`, `fix`, `docs`, `test`, `refactor`, `chore`. Body if needed: why, links, how tested.
4. **Push,** only to the private copy they agreed to: `git push -u origin <branch>`, then `git push`, at least every session end, even half-done. Rejected: `git fetch`, read `git log HEAD..origin/<branch>`, `git merge origin/<branch>`, test, push.
5. **Pull request.** First `git fetch`, `git merge origin/main`, test, push. Split above about 400 changed lines; `--draft` for early eyes; `Closes #12` for an issue. Text: `wrap-up`. Review, even alone: `review-my-code`. After their yes, only on green: `gh pr checks --watch && gh pr merge --squash --delete-branch`.
6. **After merge.** `git switch main && git pull`, `git branch -d <branch>`. Refused? Pull again; `-D` only when the work is surely on GitHub. Release: `git tag -a v1.0.0 -m "..."`, `git push origin v1.0.0`.

## Fix trouble

Gentlest fix first. Unsure: `git branch backup-<date>`.

- Drop edits: `git restore <file>` (gone for good: confirm).
- Not pushed: `git commit --amend` (includes anything staged) or `git reset HEAD~1` (keeps edits; avoid `--hard`). Pushed: `git revert <commit>`.
- Worked on `main` by mistake, not pushed: commit everything first, then `git switch -c <new>`, `git switch main`, `git reset --hard origin/main`.
- Wrong branch: `git stash`, switch, `git stash pop`; not for storage.
- Lost work: `git reflog` (about 90 days, this machine), `git branch rescue <id>`.
- Urgent fix on `main`: small branch and PR; last resort `git cherry-pick <id>`.
- Conflict: fix, test, `git add`, `git commit`; or `git merge --abort`.
- Everything broke: branch from the last good commit.
- Find the breaking commit: `git bisect`, then always `git bisect reset`.
- Old version: `git checkout <id>` only to look; `git switch -c <new>` before changes.

Merge, don't rebase. **Never** force push shared branches, or rebase, amend or `reset --hard` pushed commits: others' work can vanish. Never delete `.git`: it holds all history.

**Report:** what was committed and pushed, commands run, how to undo the last step.

**Next:** once a ticket is saved, suggest a new session with "Start ticket <number>".

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
