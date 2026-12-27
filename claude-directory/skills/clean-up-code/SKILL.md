---
name: clean-up-code
description: 'Tidy hard-to-read code in small safe steps. Say "clean this up", "refactor this", "make this readable". Use automatically before changing code that is hard to follow. Start this skill first when a request matches.'
---

# Clean up code

Small tidy-ups that make the next change easier, kept apart from it. Project rules win: follow its style guide, formatter and lint rules; don't restyle code the formatter owns. First read `../ask-the-crew/references/plain-talk.md`, and read the project state.

Copy the steps as a checklist and tick them off.

1. **Name the next change this helps.** Say in one plain sentence what the code does; if you can't, understand it first. "It's ugly" or "someday" isn't enough. When to tidy:
   - **First (default):** it helps now, and you know what to tidy and how.
   - **After:** you'll be back soon, it's cheaper while fresh or shipping sooner matters, and tidying is about the change's size.
   - **Later:** big batch, no payoff yet. Add it to a "tidy later" list with the project's tickets.
   - **Never:** the code won't change again and tidying teaches nothing.
2. **Tests first.** Tidying must not change behavior. Run tests before starting. If none cover this code, write a few that pin today's behavior (`test-first`).
3. **Pick from the list, smallest first,** usually a better name. `../set-code-rules/references/readable-code.md` defines "readable".
4. **One tidy-up, run tests, repeat.** If a test fails, undo the last step. Stop when the next change is easy. Expect minutes, an hour at most. Past that, you've lost track or it belongs on the later list.
5. **Commit separately from behavior changes,** ideally as a small pull request. Behavior changed "in passing" is a feature change. Already tangled: ship as one (quick, hard to review), split it, or redo it tidying first (most work, cleanest history). Save slow review for what's hard to undo (emails, data changes, service splits, a choice copied everywhere).
6. **Over an hour or many files:** put it on the debt list. Big batches cause merge conflicts and hidden behavior changes.

**Tidy-ups**
- **Early return:** bad cases first, only when the whole rest of the function sits inside the `if`. Seven or eight guards need a different fix.
- **Dead code:** delete a little at a time. If unsure, log when it runs, ship, wait, then delete.
- **Same job, same way:** pick one style, convert one kind at a time.
- **Awkward function:** wrap it in the interface you want; move callers later.
- **Reading order:** what the reader needs first. Do this one alone.
- **Keep together** code that changes together; separate groups with blank lines.
- **Variables:** set where declared, near use.
- **Name for meaning:** parts of long expressions, magic numbers, repeated strings. Same number, different meaning: separate constants.
- **Explicit named parameters,** not hidden reads from options or environment.
- **Extract helper:** one clear job, or "always a() then b()". Name its purpose, not how it works.
- **One pile:** inline too many tiny pieces, understand, split better if needed.
- **Comments:** add the why and hidden traps; delete ones that repeat code. If one apologizes, fix the code.

**Theirs to decide:** merging the pull request.

**Next:** the feature, `test-first`; write it up, `wrap-up`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
