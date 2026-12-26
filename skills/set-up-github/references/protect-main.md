# Protect the main branch, free

Pick the half that matches the repo. Check with `gh repo view --json visibility`.

## Public repo: let GitHub enforce it

Save as `ruleset.json` (don't commit it), change the check names to the real job names, then run the command. No checks yet? Leave the last rule out and add it once `run-tests-automatically` is done: a check that never runs blocks every merge.

```json
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [
    { "actor_id": 5, "actor_type": "RepositoryRole", "bypass_mode": "pull_request" }
  ],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true,
        "allowed_merge_methods": ["squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [{ "context": "checks" }]
      }
    }
  ]
}
```

```
gh api -X POST repos/<owner>/<repo>/rulesets --input ruleset.json
gh ruleset check main
```

By hand: **Settings → Rules → Rulesets → New branch ruleset**, target the default branch, set enforcement to **Active**.

**A repo that a script fills** (a built copy, a published site): nobody edits it by hand, so a pull request rule only blocks the script. Keep `deletion` and `non_fast_forward`, and take out the other two rules. The checks belong in the repo the copy is built from.

What each part does:

| Part | Why |
|---|---|
| `0` approvals | You can't approve your own pull request. Working alone with `1` set, you'd be locked out. Two people? Use `1` |
| No force push, no deleting | Nobody can wipe the history of the working version |
| Conversations resolved | A comment can't be missed on the way in |
| Up to date with main first ("strict") | Two changes can each pass alone and break together. Many pull requests a day? Set it to `false` to save waiting and machine time |
| Admin bypass, only through a pull request | You can still merge in an emergency, and it leaves a record. Nobody pushes straight in |

The number `5` stands for the repo's admin role. If GitHub refuses it, add the bypass by hand on the settings page.

## Private repo on the free plan: guard it from your side

GitHub shows the ruleset page here, but doesn't enforce the rules. So use three layers.

**1. A guard that travels with the project.** Save as `.githooks/pre-push`:

```sh
#!/bin/sh
# Refuses a push straight to main. Work on a branch and open a pull request.
while read -r _ _ remote_ref _; do
  if [ "$remote_ref" = "refs/heads/main" ]; then
    echo "Stopped: this would push straight to main. Make a branch and open a pull request." >&2
    exit 1
  fi
done
```

Turn it on, on each computer that uses the project:

```
chmod +x .githooks/pre-push
git config core.hooksPath .githooks
```

- Add the `git config` line to the README's setup steps, or to a setup script. A new computer doesn't have the guard until it's run.
- **Set it up after the very first push**, or it will refuse that one too.
- **Already using Husky, or another tool that sets hooks?** It uses the same setting. Put the script in that tool's `pre-push` file instead.
- The secret check from `lock-it-down` goes in the same folder, as `.githooks/pre-commit`.
- `git push --no-verify` skips it. That's for a real emergency, and only when the person says so.

**2. Merge only on green.** The checks run on GitHub either way; nothing stops a merge on red except you. Make this the one way to merge:

```
gh pr checks --watch --fail-fast && gh pr merge --squash --delete-branch
```

The second half runs only if every check passed. No checks set up yet? The first half fails, so nothing merges: set up checks, or say so and merge by hand.

**3. Write it down.** One line in `CLAUDE.md`: "Never push to `main`. Merge only with green checks and a yes from the owner." Every Claude session reads it.

**Add a tripwire (optional):** let the checks run on pushes to `main` too. If something does slip in, you get an email within minutes.

## Test it

Use an empty save, so nothing real is at stake.

```
git switch main && git commit --allow-empty -m "test: this push should be refused"
git push --dry-run      (private: the guard on your computer answers, nothing is sent)
git push                (public: only a real push asks GitHub)
git reset --soft HEAD~1 (only after it was refused: takes the test save away)
```

**Refused is a pass.** If a real push went through, the guard isn't on. The empty save does no harm on `main`, so leave it there, say so, and fix the setup.

## Words from GitHub's pages

A **ruleset** is the newer form of **branch protection**. Both work, and both count at once if you have both. Prefer one ruleset: you can switch it off and on without losing it.
