# Clean the history

Get a clear yes to: "This rewrites the project's history. Anyone else with a copy has to download it again. Copies people already made can't be pulled back."

**Before:** everyone pushes, then stops. Merge or close PRs. Back up privately: `git clone --mirror <url> backup.git`. Turn off the repo's rule against force pushes, if it has one (never the DevCrew guard).

**Clean** a fresh clone with `git-filter-repo` 2.47+ (ask to install). For a file, one `--path` per old name; for words, one per line. Logs should print nothing.

```
git filter-repo --sensitive-data-removal --invert-paths --path FILE
git filter-repo --sensitive-data-removal --replace-text ../words.txt
git log --all -- FILE
git log --all -S "WORDS"
```

Only the person runs `git push --force --mirror origin` (the guard blocks Claude). Refused `refs/pull/` is expected.

**After:** everyone deletes their copy and reclones; merging an old one brings it back. Forks keep their own copy: ask their owners to remove it. Restore the block. Delete the backup and words file. If old PRs or links still show private data a new key can't fix, send GitHub Support the repo, affected PR count and "first changed commit". Personal details exposed: `respond-to-a-hack`, `legal-check`.
