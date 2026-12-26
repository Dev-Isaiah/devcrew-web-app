---
name: set-code-rules
description: 'Write the few code rules that matter and enforce them. Say "make the code consistent", "coding standards". Use automatically when starting a project, or after organize-the-code.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: principal-engineer
  level: intermediate
---

# Set code rules

> **In plain English:** House rules work when the house enforces them: a lock on the door beats a note saying "please lock the door". Write down the few rules that matter, then let tools check them on every change, so neither you nor the AI can forget.
>
> **Use it when:** starting a project, after laying out the folders, or when the same mistake keeps coming back.
> **You get:** a short code rules section for `CLAUDE.md` and a table of automatic checks.
> **Usually takes:** 30 to 60 minutes.
> **Phase:** Plan, Build, Maintain

**Project rules win.** Start from the project's existing formatter, linter and `CLAUDE.md`. Add to them; don't replace them.

**Never install without asking.** Suggest any new tool or package with its name and why. Install only after the person says yes.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Check, don't recall.** Look up current docs for lint and boundary rule syntax before writing config.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## Workflow

```
Code rules progress:
- [ ] 1 Found the existing tools and rules
- [ ] 2 Collected the rules that matter (10 or fewer)
- [ ] 3 Decided how each one is checked
- [ ] 4 Wrote the config for tools already installed
- [ ] 5 Suggested any missing tools (asked first)
- [ ] 6 Added the rules to CLAUDE.md
```

### 1. What exists

Look for formatter and linter config, type checking, pre-commit hooks, CI steps, and any rules in `CLAUDE.md` or a contributing guide.

### 2. The rules that matter

Ten or fewer. Pick from:
- Folder boundaries from `organize-the-code` (no reaching into another area's inner files, no import loops).
- Names use the area's own words.
- One way to handle errors and one error shape (`plan-the-api`).
- No secrets, keys or personal data in code or logs.
- Money in whole cents; dates stored in UTC.
- Keep functions small and simple (a complexity limit; under 10 branches is a common ceiling, lower is better).
- Every bug fix adds a test.
- Project-specific rules that keep coming up in review.

**Always include the readable code rules** (`references/readable-code.md`: ten short lines on names, size, one way per job, and notes). They go into `CLAUDE.md` once, and Claude follows them while writing, so there is no extra clean-up pass later.

A rule has to earn its place: say the reason beside it, keep "must" apart from "nice to have", and prefer what's easier to **read** over what's quicker to write.

Skip anything the formatter already handles (spacing, quotes, line length).

### 3. How each is checked

| Check | Catches |
|---|---|
| Formatter | Style. Never argue about it again |
| Linter rule | Banned patterns, complexity, unused code |
| Type checker | Wrong shapes of data |
| Boundary check (import rules) | One area reaching into another, import loops |
| Secret scanner | Keys committed by mistake |
| Test | Behavior rules (money stays in cents) |
| Review checklist | What no tool can check |

Checks that guard the app's structure are called fitness functions. They run in the test suite or CI and fail the build when a rule breaks.

### 4. Config for existing tools

Write the rules into tools already installed. Run them once; fix or list what fails. Turn a rule on as a warning first if existing code breaks it badly, then make it an error once fixed. On old messy code, be strict only about new and changed lines.

Keep an automatic check only if its message is clear, says how to fix the problem, and is right at least 9 times in 10. A check people learn to ignore is worse than none.

### 5. Missing tools

Name the tool, what it checks, and that it adds a dev dependency. Wait for a yes.

### 6. CLAUDE.md

Add a short "Code rules" section: each rule in one line, with its check. Claude reads `CLAUDE.md` every session, so AI-written code follows the same rules. Template: `references/code-rules-template.md`. Also name **one real file as "copy this style"**, and say what is not good about it. People and Claude copy examples faster than they read rules.

## Common mistakes

- **Too many rules.** Fifty rules get ignored; ten get followed.
- **Rules only in a document.** If no tool checks it, it will drift.
- **Turning everything to error at once.** The build goes red and people disable the checker.

## Stays human

- Adding any new tool or dependency. Which rules block a merge.

## Next step

- Run checks before merging → `ship-it`. Tidy what fails → `clean-up-code`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
