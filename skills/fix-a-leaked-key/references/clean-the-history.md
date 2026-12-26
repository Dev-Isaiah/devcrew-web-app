# Clean the history

Checked on GitHub's docs, December 2026: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository

**Is it a key? Stop.** Make a new key, kill the old one, and leave the history alone. This page is for things you can't change, like a person's private details or a client's file.

It rewrites every save after the bad one. Everyone else's copy stops matching. **Get a clear yes first, and say this out loud:** "This rewrites the project's history. Anyone else with a copy has to download it again. Copies people already made can't be pulled back."

## Before

- [ ] Tell everyone who has a copy. They push their work now, then stop.
- [ ] Merge or close open pull requests. They break otherwise.
- [ ] Make a full backup somewhere private: `git clone --mirror <url> backup.git`. It still holds the private thing, so delete it when you're done.
- [ ] Turn off the rule that blocks force pushes, if the repo has one. Put it back after.

## Clean

Install `git-filter-repo` 2.47 or newer (ask first). Work in a **fresh copy**, not your everyday folder:

```
git clone <url> clean && cd clean
```

A whole file, everywhere it ever was (add `--path` again for each old name it had):

```
git filter-repo --sensitive-data-removal --invert-paths --path path/to/file
```

Words inside files, listed one per line in `../words-to-remove.txt`:

```
git filter-repo --sensitive-data-removal --replace-text ../words-to-remove.txt
```

Check it's gone. No output is what you want:

```
git log --all --oneline -- path/to/file
git log --all --oneline -S "the private words"
```

Then replace the copy on GitHub. **The person runs this one themselves.** The DevCrew guard stops Claude from force pushing, on purpose:

```
git push --force --mirror origin
```

GitHub refuses the part that touches old pull requests (`refs/pull/...`). That's expected.

## After

- [ ] Everyone deletes their old copy and clones again. **Nobody merges an old copy in**, or it all comes back.
- [ ] Old pull requests and direct links may still show it. Write to GitHub Support with the repo, how many pull requests are affected, and the "first changed commit" that `filter-repo` printed. They help when it's truly private and a new key can't fix it.
- [ ] Forks keep their own copy. Ask their owners.
- [ ] Turn the force-push rule back on. Delete the backup and the words file.
- [ ] Could strangers see real people's private details? → `respond-to-a-hack` and `legal-check`.
