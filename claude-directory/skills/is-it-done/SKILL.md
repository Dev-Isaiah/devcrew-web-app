---
name: is-it-done
description: 'Check with proof that work is ready or finished. Say "is this done", "can I close this", "ready to merge". Use automatically before starting a ticket, or before closing a ticket or merging a pull request. Start this skill first when a request matches.'
---

# Is it done?

Yes/no gate with proof. Project rules win line by line; `references/definition-of-ready-and-done.md` fills gaps. Read `../ask-the-crew/references/plain-talk.md` and the project state first. Skip spikes and prototypes; say so in the ticket.

Copy the steps as a checklist and tick them off.

1. **Find Definitions** in `CLAUDE.md`, `docs/`, `.github/pull_request_template.md`, `CONTRIBUTING.md`, project skills. None: say you're using the DevCrew default, offer to save it in the repo.
2. **Choose the gate.** Ready, before in progress: can someone start and finish without guessing? Done, before close or merge: could a customer use it today? Milestone, before complete: exit criteria met? At its start, check they exist.
3. **Gather evidence:** ticket, diff, CI, tests, preview, docs, closing comment, who verified. Milestone: also bug triage and changes since the last full test run. Never tick from memory or the ticket. Confirm the checks for the size ran, no more:
   - Tiny (copy, styling, config typo): existing tests, `wrap-up`.
   - Normal: also `test-first`, `is-it-done`; screens: `plan-screens`, `write-screen-text`, `check-accessibility`.
   - Login, permissions, personal data, money, or which customer sees what: also `what-could-go-wrong`, `security-check`, `check-database`.
4. **Mark every line.**
   - Pass: link, path or command result. Fail: what's missing. N/A: a reason. Needs a human: what Claude can't observe.
   - Fail "mostly", no evidence, an unmet criterion, or a fix only its author checked. Green CI alone isn't done.
   - Fix unreadable code this ticket changed (`../set-code-rules/references/readable-code.md`). Bigger messes go on "Later" and don't block.
   - If live, try it there the same day and check numbers or logs.
5. **Fix what's safe** (closing comment draft, docs line), then re-run the whole gate until nothing fails. Never loosen a test, skip CI or fake an N/A.
6. **Verdict** first: "Finished" or "Not finished: 2 things left", named. Then:

```markdown
**Gate:** Done · **Definitions used:** <project file / DevCrew default>
**Verdict:** Not done (1 fail, 1 needs a human)
| # | Check | Result | Evidence or what's missing |
|---|---|---|---|
**To close this:** <ordered list>
```

7. **Only once passed and closed, update the project state** and show the changed lines. Last done: date, result, link; newest first, keep 3 to 5. Next up: 1 to 3 tickets in tracker order with owners; ask if unclear. Last updated: file mode only. Owner's pages, if any: `wrap-up` step 9. Milestone: tick "Finish line"; propose the next, a human says yes.

**Milestone can't pass in time:** a human picks: move the date, cut or defer items to a named milestone, or record an exception (approver, why, follow-up ticket). Never ease the criteria or count on overtime.

**Theirs to decide:** closing with a failed line (record who approved and why), preview click-through, scope, what needs a new candidate, Definitions, exit criteria, final merge, close, sign-off.

**Next:** Ready: build (`test-first` unless tiny). Done: merge, `ship-it` if going live, `whats-next`. Milestone: `plan-the-build`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
