# Protect main, free

## Public: ruleset

Save as `ruleset.json`, don't commit it. Use the real check job names. No checks yet: drop the last rule, or it blocks every merge; add it after `run-tests-automatically`. Repo filled only by a script, never by hand (built copy, published site): keep only the first two rules; checks belong in the source repo.

```json
{"name":"Protect main","target":"branch","enforcement":"active",
"conditions":{"ref_name":{"include":["~DEFAULT_BRANCH"],"exclude":[]}},
"bypass_actors":[{"actor_id":5,"actor_type":"RepositoryRole","bypass_mode":"pull_request"}],
"rules":[{"type":"deletion"},{"type":"non_fast_forward"},
{"type":"pull_request","parameters":{"required_approving_review_count":0,"dismiss_stale_reviews_on_push":true,"require_code_owner_review":false,"require_last_push_approval":false,"required_review_thread_resolution":true,"allowed_merge_methods":["squash"]}},
{"type":"required_status_checks","parameters":{"strict_required_status_checks_policy":true,"required_status_checks":[{"context":"checks"}]}}]}
```

Run `gh api -X POST repos/<owner>/<repo>/rulesets --input ruleset.json`, then `gh ruleset check main`. By hand: Settings > Rules > Rulesets, set Active.

- Approvals: `0` alone (you can't approve your own PR), `1` for two people.
- Many PRs a day: set strict to `false`.
- `5` is the admin role; if refused, add the bypass by hand.

## Free private: guard

1. After the very first push, save as `.githooks/pre-push`:

```sh
#!/bin/sh
if grep -q " refs/heads/main "; then
  echo "Stopped: this would push straight to main. Make a branch and open a pull request." >&2
  exit 1
fi
```

It works only in this project, once turned on. After a yes: `chmod +x .githooks/pre-push` and `git config core.hooksPath .githooks`. Put both in the README setup steps, with how to turn it off: `git config --unset core.hooksPath`. Husky or similar: use its `pre-push` file. The `lock-it-down` secret check goes in `.githooks/pre-commit`. `--no-verify` only in an emergency, when the person says so.

2. Merge only with `gh pr checks --watch --fail-fast && gh pr merge --squash --delete-branch`. It fails with no checks: set them up, or say so and merge by hand.
3. Add to `CONTRIBUTING.md`: "Never push to `main`. Merge only with green checks and a yes from the owner." Optional: run checks on pushes to `main` too, so a slip emails you.

## Test

On `main`: `git commit --allow-empty -m "test: should be refused"`. Private: `git push --dry-run`. Public: `git push`. Refused is a pass: then `git reset --soft HEAD~1`. If a real push went through, leave the empty commit, say so, fix the setup.
