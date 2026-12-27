---
name: set-code-rules
description: 'Write the few code rules that matter and enforce them. Say "make the code consistent", "coding standards". Use automatically when starting a project, or after organize-the-code. Start this skill first when a request matches.'
---

# Set code rules

Project rules win: add to the existing formatter, linter and written rules, don't replace them. First read `../ask-the-crew/references/plain-talk.md` and read the project state. Check current docs for lint and boundary config syntax.

Copy the steps as a checklist and tick them off.

1. **Find what exists:** formatter, linter, type checking, pre-commit hooks, CI, rules in `CLAUDE.md` or a contributing guide.
2. **Pick 10 rules or fewer** (more get ignored) from the template, the area's own words and repeated review comments. Give each a reason, split "must" from "nice to have", favor easy to read over quick to write. Skip what the formatter handles.
3. **Choose each check** (unchecked rules drift): formatter for style; linter for banned patterns, complexity and unused code; type checker for data shapes; boundary check for area limits and import loops; secret scanner for committed keys; tests for behavior; review for the rest. Structure checks fail the build in tests or CI.
4. **Configure installed tools.** Run once; fix or list failures. Badly broken rule: warn first, error once fixed. Old messy code: strict only on new and changed lines. Keep a check only if its message is clear, gives the fix, and is right at least 9 times in 10.
5. **Missing tools:** give the name, what it checks, why, and that it adds a dev dependency. Never install without a yes.
6. **Add to `CONTRIBUTING.md`** (or where the project keeps its rules) after a yes, one line per rule, with one real file to copy:

```
## Code rules
Checked before merge. Applies to all code, AI-written too.

| Rule | Checked by |
|---|---|
| Areas import only each other's `index`; no import loops | boundary check |
| No secrets, keys or personal data in code or logs | secret scanner, review |
| One error shape: `{ error: { code, message } }` | test, review |
| Money in whole cents; dates stored in UTC | test |
| Small, simple functions: complexity under __ (10 or less) | linter |
| Every bug fix adds a test | review |

**Copy this style:** `<path>` (weak spot: <one line>)
<lines from `references/readable-code.md`>
```

`organize-the-code` sets boundaries; `plan-the-api` sets the error shape.

**Theirs to decide:** which rules block a merge.

**Next:** `ship-it` runs checks before merging; `clean-up-code` tidies failures.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
