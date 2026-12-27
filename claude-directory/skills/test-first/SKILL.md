---
name: test-first
description: 'Write a small failing test, then the code. Say "write tests", "add a test for this". Use automatically when building a feature, fixing a bug, or changing pricing or permission logic. Start this skill first when a request matches.'
---

# Test first

Write a small failing test, just enough code to pass, then tidy. Project rules win. First read `../ask-the-crew/references/plain-talk.md` and any project state.

Use for any feature or fix with logic, anything that can't be undone, and first use of a library or outside service.

Match checks to risk; too many bury the important ones.
- **Tiny** (copy, styling, config typo): skip the loop, run the full check command, then `wrap-up`.
- **Normal feature:** add `test-first`, `is-it-done`; for screens, `plan-screens`, `write-screen-text`, `check-accessibility`.
- **High risk** (login, permissions, personal data, money, who sees what): also `what-could-go-wrong`, `security-check`, `check-database`.

Copy the steps as a checklist and tick them off. For larger changes, or when asked to plan or review tests, first fill `references/test-plan-template.md`.

1. **Find the setup.** Read `CLAUDE.md`, package scripts, CI config and tests for the runner, test location, test database and **full check command**. If none, say so and ask which commands count.
2. **Write the test list** in the response before any code: examples (input, expected), the empty or null case of each new operation, expected clean-ups. Worst and least visible failures first:
   - **Money:** zero, one, fractions, exact halfway rounding, very large totals; reject negatives and non-numbers; ignore client-sent prices.
   - **Permissions:** allowed role works; each disallowed role and signed-out caller is refused.
   - **Data isolation:** user B sees 0 and changes 0 of A's rows; A sees their own; anonymous sees nothing. Assert counts: blocked reads often return empty lists, not errors.
   - **Irreversible:** committed records stay the same when source data changes; a retried create makes one record.
   - **Errors:** outside service fails, times out or returns junk; code fails safely. Use a stand-in that fails on purpose.
   - Then the happy path and the ticket's edge cases. Add new ideas to the list for later.
3. **Red.** Pick one test that teaches something and can pass soon; for a new operation, the simplest or empty case. Write the assert, then its setup. It must fail with the expected message, not a typo or import error. If it passes, stop and explain why.
4. **Green.** Write the code if you know it. If not, return the expected value, then replace it with real logic in steps. Unsure of the rule? Add a second example and generalize. Collections: one item, then many. Test too big? Do a smaller one first. Run it.
5. **Refactor only on green**, using `../set-code-rules/references/readable-code.md`. Remove duplication, including test values hard-coded in code. Pull a part out before changing it; merge code only once identical. Changing storage: write old and new, switch reads, then delete the old. Rerun tests.
6. **Update the list and repeat 3 to 5** until empty.
   - Never write a new test while red.
   - Surprise red: undo to green and take smaller steps. No side fix inside a side fix.
   - Missing test found mid-change: back out, add it, retry.
   - Lost: propose restarting from the last green state.
   - At the end, check names, then spend five minutes trying to break it and add what you find to the list. Record a test as a known limit only if you expected it to fail and it does; if it passes, explain why.
   - Finish open items or move them to a ticket named in the report. Never quietly drop a test that might fail.
7. **Use the lowest level that catches the bug.** Many unit (no network, database or files), fewer integration (real test database: access rules, queries, transactions), few end-to-end (critical journeys). If only a higher test caught a bug, add a lower one.
8. **Run the full check command** and give its real result, or say you couldn't.
9. **Report:** tests added and what each proves, check result, gaps, follow-up tickets, design problems.

**Bug:** write the smallest test that reproduces it, then fix. Keep the test forever and add that kind of case to future lists.
**Untested code:** pin today's behavior with tests before changing it.

## Writing tests

- Assert exact values and the exact error type or message.
- Check outside behavior, not internals or library features. If you must peek inside, note it and replace it later with approval.
- Work out expected answers by hand, never from the code's output.
- Name the rule: "rejects a refund larger than the payment".
- Keep tests short, no `if` or loops. Many examples of one rule: `test.each`.
- Each test creates and cleans up its own data, files and connections, and runs alone in any order. One broken behavior should fail one test.
- Give each different starting state its own `describe`.
- Use distinct values so a swap shows.
- First use of a library call: write a learning test. Rerun it on upgrade; if it breaks, don't trust the app until fixed.
- Where possible, run the same checks on a fake and the real service so the fake can't drift. Record calls only when they are the behavior.
- Painful tests (long setup, slow suite, unrelated breakage) mean tangled code. Report it; don't add setup.

## Hard rules

- **Never delete, skip, disable or weaken a test without asking**: no looser asserts, higher tolerance, retries, "only", commenting out, or expected values changed to match output. It usually caught a real bug. If it looks wrong, stop and explain. Remove only with human approval, when another test gives the same confidence and it tells the reader nothing extra.
- **Never touch production data**: one run can overwrite a customer's records. Local, test or staging only; setup must refuse production.
- **Flaky tests** are fixed, or quarantined outside the main run with ticket, owner and date.
- **Nothing red on a shared branch**; failing tests block the merge. Stopping midway: stay green and name the next test in the handoff note.
- Cover risky and often-changed code before chasing a coverage number. Being behind is no reason to skip tests.
- Passing tests don't prove speed, usability, security or race safety. Use `check-page-speed`, `security-check`, `try-to-break-it` and human review.

**Theirs to decide:** what "correct" means (pricing, rounding), any deleted, skipped or weakened test, quarantine and who fixes it, starting over, whether it's tested enough to ship.

**Next:** for high risk, `security-check`. Otherwise `is-it-done`, then `wrap-up`. Tests not in CI: `run-tests-automatically`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
