---
name: clean-up-code
description: 'Tidy hard-to-read code in small safe steps. Say "clean this up", "refactor this", "make this readable". Use automatically before changing code that is hard to follow.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: principal-engineer
  level: intermediate
---

# Clean up code

> **In plain English:** Tidy the workbench before the next job, not the whole garage. Small tidy-ups that make the next change easier, done separately from the change itself, so if something breaks you know which one did it.
>
> **Use it when:** the code you're about to change is hard to follow, or a feature works but the code is messy.
> **You get:** small tidy-ups in their own commit or pull request, tests passing after each.
> **Usually takes:** 10 to 60 minutes.
> **Phase:** Build, Maintain

**Project rules win.** Follow the project's style guide, formatter and lint rules. Don't restyle code the formatter owns.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Clean-up progress:
- [ ] 1 Named the next change this tidying makes easier
- [ ] 2 Checked tests cover the code (if not, wrote a few first)
- [ ] 3 Picked tidy-ups from the list, smallest first
- [ ] 4 One tidy-up, run tests, repeat
- [ ] 5 Committed tidy-ups separately from behavior changes
- [ ] 6 Noted bigger messes on the debt list
```

### 1. What is it for?

Say in one plain sentence what this code does. If you can't, understanding it comes first, and the sentence often shows you the better names and pieces.

Tidy only what makes the next change easier. "It's ugly" alone isn't enough. If code will never change again, leave it.

Timing:
- **First:** it pays off right away (the change gets easier, or you understand the code faster), and you know what to tidy and how. If tidying won't make the change any easier, don't.
- **After:** you'll change this area again soon, it's cheaper now while you remember how it works, and the tidying is roughly the size of the change (an hour of change, maybe an hour of tidying; not a week).
- **Later:** a big batch with no immediate payoff. Put it on a "tidy later" list and pick an item when you have a spare hour. Keep it where the project keeps its tickets.
- **Never:** code that won't change again, and nothing to learn from tidying it.

Lean toward tidying first, but don't let tidying become the goal. Shipping the change sooner is worth money too.

### 2. Tests first

Tidying must not change what the code does. Run the tests before you start. If there are none around this code, write a few that pin today's behavior first (`test-first`).

### 3. The tidy-ups (smallest first)

| Tidy-up | What it does |
|---|---|
| Early return (guard clause) | Handle bad cases at the top and return, so the main path isn't nested. Only when the whole rest of the function sits inside the `if`. Seven or eight guards in a row means the function needs a different fix |
| Delete dead code | Remove code nothing calls (version control remembers it). Not sure it's unused? Log when it runs, ship that, wait, then delete. Delete a little at a time so it's easy to undo |
| Same thing, same way | Code that does the same job written three different ways (three styles of "load once and cache") makes readers think they differ. Pick one style; convert one kind at a time |
| New interface, old inside | A function is awkward to call? Write the function you wish existed and have it simply call the old one. Move other callers over later |
| Reading order | Put things in the order a reader needs them. Don't mix this with other tidy-ups |
| Keep related code together (cohesion order) | If a change means editing spots far apart, first move them next to each other: functions in a file, files in a folder |
| Set a variable where you declare it | Move `let x` and its first value together, near where it's used (respecting what depends on what) |
| Explaining variable | Pull part of a long expression into a variable named for what it means (`width`, `height`) |
| Explaining constant | Replace a magic number or repeated string with a named constant (`PAGE_NOT_FOUND = 404`). Same number, different meaning = different constants |
| Explicit parameters | A function quietly reads from a big options object or from environment variables deep inside? Pass what it needs as named parameters |
| Group related lines | Put lines that work together next to each other, with a blank line between groups |
| Extract helper | Move a chunk with one clear job into a small function named for its purpose, not how it works. Use the editor's automatic "extract function". Also good for "always call a() then b()" |
| One pile | Code chopped into so many tiny pieces you can't follow it? Inline it back into one function, understand it, then split it better |
| Explaining comment | Write down the "oh, that's why" moment, or a trap ("change ../foo too if you add a case"). Only what the code can't say |
| Delete useless comments | Remove comments that repeat the code exactly; keep ones that explain why |

Tidy-ups lead to each other (an early return makes a comment redundant; grouping lines shows a helper to extract). That's fine, but stop when the next change is easy. They're like potato chips: the urge to keep going is the main thing to manage.

The best first move is usually a better name. The full list of what "readable" means here is `../set-code-rules/references/readable-code.md`. A comment that labels a section is a hint to make that section a named function. A comment that apologizes for the code means fix the code.

### 4. One at a time

Make one tidy-up, run the tests, then the next. If a test fails, undo the last step rather than debugging a pile. Tidying is minutes, up to about an hour, before the real change. More than that usually means you've lost track of what the change needs (or the area is so messy it belongs on the later list).

### 5. Separate from behavior changes

Tidy-ups go in their own commit, ideally their own small pull request, before or after the feature change. A reviewer can then skim "no behavior change" quickly. If it got tangled, you have three options: ship it as one change (quick, hard to review), split it into separate commits or pull requests (polite, can be work), or throw it away and redo it tidying first (most work, cleanest history, and you often spot something better the second time). Notice the tangle early and the choice matters less.

Tidy-ups are easy to undo (inline a helper you don't like). Changes that are hard to undo (sending emails, changing data, splitting into a separate service, a choice copied into a thousand places) deserve slow, careful review. Don't give both the same level of worry.

### 6. Bigger messes

Anything that needs more than an hour, or touches many files, goes on the debt list.

## Common mistakes

- **Tidying everything.** Big batches cause merge conflicts and hidden behavior changes.
- **Mixing tidying with a feature.** Reviewers can't tell what changed on purpose.
- **Tidying without tests.** You can't tell if you broke something.
- **Changing behavior "while you're in there".** That's a feature change. Separate it.
- **Splitting forever.** If you keep jumping between two pieces to follow one idea, join them again.
- **Tidying "for someday".** Tidy for the next change you can see, not for guesses about the future.

## Stays human

- Merging the pull request.

## Next step

- Back to the feature → `test-first`. Write it up → `wrap-up`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
