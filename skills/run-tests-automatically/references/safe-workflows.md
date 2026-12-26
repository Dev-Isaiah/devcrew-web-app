# Keep the robot safe

A workflow is a robot with your keys. Checked on GitHub's docs, December 2026.

## The rules

1. **Start from read-only.** Put `permissions: contents: read` at the top of every workflow. A job that needs more (comment on a pull request, make a release) gets that one extra right, on that job only.
2. **Pin outside actions.** A name like `@v4` can be pointed at new code by whoever owns it, or by whoever stole their account. Two ways, both free:
   - **A lockfile (easiest).** It records the exact commit of every action, including the ones they use themselves:
     ```
     gh extension install github/gh-actions-lock
     gh actions-lock
     git add .github/workflows/
     ```
     Run it again when you add or change an action. It may change your `uses:` lines, so read the diff. Never edit `actions.lock` by hand. It doesn't cover shared workflows you call; pin those by commit.
   - **By hand.** `uses: owner/action@<full 40-character commit> # v4.2.1`, copied from the action's own repo, not a fork.
   Then let Dependabot bring updates (`update-packages`), and read what changed before you accept one.
3. **Fewer outside actions.** Each one runs next to your keys. If it's three lines of shell, write the three lines. Otherwise check it like a package (`check-a-package`). A "verified creator" badge says who they are, not that the code is safe.
4. **Never put text from strangers straight into a command.** A pull request's title, a branch name, an issue or a commit message can hold commands. Hand it over through `env:` and quote it:
   ```yaml
   - env:
       TITLE: ${{ github.event.pull_request.title }}
     run: echo "$TITLE"
   ```
   Never `run: echo "${{ github.event.pull_request.title }}"`.
5. **Strangers' changes get no secrets.** Use `pull_request`, which gives them a read-only robot. Avoid `pull_request_target`: it runs with your keys. GitHub now blocks it in public repos unless you allow it. Leave it blocked.
6. **Your own computer is never the machine for a public repo.** Anyone could send a change that runs on it.
7. **Secrets:** one value per secret, never a whole file of them, because GitHub can only hide exact matches in the log. If one shows up in a log, delete that log and make a new key. Everyone who can push to the repo can get at every secret in it.
8. **Short-lived logins beat stored keys.** Cloud hosts can trust a login that lasts minutes (OIDC). Free, private repos too. Limit it to this one repo and branch.

## Check the workflow files

```
actionlint
zizmor .github/workflows
```

Both are free (ask before installing). `actionlint` finds mistakes that would make a run fail. `zizmor` finds the unsafe habits above.

## Things that surprise people

- A workflow file does nothing until it's on GitHub, and timed or by-hand runs only appear once it's on the main branch.
- A run started with the robot's own login (`GITHUB_TOKEN`) doesn't start other workflows. That stops endless loops. It also means a release made by a workflow won't start your "on release" workflow.
- Timed runs use UTC, can start late, and stop after 60 quiet days in a public repo.
- Need more detail when a run fails? Re-run it with **Enable debug logging** ticked.
