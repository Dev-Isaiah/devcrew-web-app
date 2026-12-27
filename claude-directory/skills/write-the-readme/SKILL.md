---
name: write-the-readme
description: 'Write setup steps that work on a fresh computer. Say "write the readme", "how do I run this". Use automatically when a repo has no README or only the framework default. Start this skill first when a request matches.'
---

# Write the README

A stranger should get the app running in 15 minutes. Project rules win: follow and update any existing README layout, doc folder or setup script. First read `../ask-the-crew/references/plain-talk.md`, `../ask-the-crew/references/sound-human.md` and the project state.

Copy the steps as a checklist and tick them off.

1. **Gather facts, never guess.** Scripts, runtime version, lock file, every setting the code reads, migrations, seeds, test command, docs, `docs/decisions/`. Unconfirmed: write a question.
2. **Write `README.md`.** Replace any framework default. Under two screens for a small app, no empty sections, in this order:
   - Name, then what it is and who it's for in 1 or 2 sentences, as told to a friend.
   - What you need first: runtime, package manager, accounts, versions.
   - Set it up, one path only: numbered, one action each, exact command in a code block, what they should see. Clone, install, `cp .env.example .env` and fill in, migrate and seed, start, open the URL. Put a Warning before steps that delete data or can't be undone.
   - Run the tests. Where things live (folder table).
   - Common problems: exact error, then fix or workaround.
   - More: all links, none mid-step (changelog, `docs/how-it-works.md`, decisions, other options). History and design go to `save-a-decision`, architecture to `explain-my-code`.
   - License, or "Private, all rights reserved".
3. **Write `.env.example`.** Every setting, blank or fake, with a comment: what it is, where to get it, required or optional. Give defaults so newcomers fill in two or three. Put common commands in project scripts. Never put a real key, password or token here or in the README: bots find leaks in minutes. Real value in a tracked file: stop, run `fix-a-leaked-key` first. Check `.env` is in `.gitignore`.
4. **Test in a clean copy.** Ask before running anything. Clone to a fresh temp folder or, better, a container or new user account. Follow the README literally. Log goal, OS and versions, then each action: expected, happened, felt (easy, unsure, stuck), plus every guess, error and missing step. Product faults become tickets, not workaround text. Add hidden needs (such as C build tools) to prerequisites. Mark unrun steps "not tested" and say why.
5. **Fix** the biggest gaps first and re-run those parts. Add errors hit to Common problems. Ask reviewers for specific fixes and new joiners for early surprises; keep what helps the reader.
6. **Strip what goes stale:** app version, people's names, dates, numbers that live in code, wiki links. Link `package.json` or releases, the team, the file or test instead. Changes go in `CHANGELOG.md` (`write-release-notes`). Edit with `references/clear-words.md`.

**Report:** "Tested in a clean copy: steps 1 to 6. Not tested: step 7 (needs a real Stripe key). Problems found and fixed: 3."

**Theirs to decide:** app name, public description, whether the repo is public, approving the draft.

**Next:** `explain-my-code` once others will change the code.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
