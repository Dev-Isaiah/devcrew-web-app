---
name: test-first
description: 'Write a small failing test, then the code. Say "write tests", "add a test for this". Use automatically when building a feature, fixing a bug, or changing pricing or permission logic.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: full-stack-engineer
  level: intermediate
---

# Test first

> **In plain English:** Write a small test that says what the code should do, watch it fail, then write just enough code to make it pass, then tidy up. It's the bench test in a repair shop: you don't hand a car back because the lights "looked fine", you power it up and check every function first.
>
> **Use it when:** you build a feature or fix a bug that contains logic, especially money, permissions or data isolation.
> **You get:** code plus tests, the full check command's real result, and a list of what's not covered.
> **Usually takes:** a few minutes per test; a feature is usually 10 to 30 small loops.
> **Phase:** Build

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills name a test framework, folder layout, check command, test database or coverage rules, follow those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Any feature or bug fix that contains logic.
- Before touching money, permissions, tenant isolation (keeping each customer's data separate) or anything that can't be undone.
- The first time the code calls a new library or outside service.
- When asked to write tests, review tests or plan testing for a change.

Skip the red-green loop for pure copy or styling changes, but still run the full check command before saying done.

**Match checks to risk.** Running every skill on every change is itself a problem: it buries the important checks.

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

## Workflow

Copy this checklist into the response and tick it off:

```
Testing-first progress:
- [ ] 1. Find the test setup and the project's full check command
- [ ] 2. Write the test list: cases as examples (input -> expected), riskiest first
- [ ] 3. Red: pick one test, write the assert first, run it, see it fail for the right reason
- [ ] 4. Green: fake it, triangulate or just write it; run it
- [ ] 5. Refactor: remove duplication (including test data copied into code) with tests green
- [ ] 6. Update the list, repeat 3 to 5; nothing left on the list at the end
- [ ] 7. Each test sits at the lowest pyramid level that can catch the bug
- [ ] 8. Full check command passes; nothing deleted, skipped or weakened
- [ ] 9. Report: tests added, what they prove, what is not covered
```

For a larger change, write the plan first with `references/test-plan-template.md`. For the named patterns (starter test, child test, learning test, fake objects and more), see `references/tdd-patterns.md`.

### 1. Find the setup

Read `CLAUDE.md`, the package scripts, the CI config (the automated checks that run on every push) and existing tests. Note:
- The test runner.
- Where tests live.
- How to point tests at a test database.
- The **full check command**. If there is none, say so and ask which commands count.

### 2. Write the test list, riskiest first

Before any code, write the list down in the response. Keeping it written frees your attention for the one test in hand. It holds three kinds of item:
- **Examples** of every behavior the change needs (input -> expected).
- **The empty or null version** of each new operation (no items, zero, missing input).
- **Clean-ups** you already expect to need before the code is tidy.

Order by what hurts most if wrong, and by what is invisible when wrong:

| Area | Cases to include |
|---|---|
| Money | Zero, one, fractional quantities, rounding exactly at the halfway point, very large totals, negative or non-number input rejected, a price sent by the client is ignored |
| Permissions | Allowed role succeeds; each disallowed role is refused; signed-out caller is refused |
| Data isolation | User A sees their rows; user B sees **0** of A's rows and changes **0**; anonymous sees nothing. Assert counts, because blocked reads often return empty lists, not errors |
| Irreversible changes | Committed records don't change when source data changes; a retried create makes one record, not two |
| Error paths | The outside service fails, times out or returns junk; the code fails safely (see "Crash test dummy" in `references/tdd-patterns.md`) |
| Everything else | The happy path (everything goes right), then edge cases the ticket names |

When a new idea comes up mid-loop (another case, a code smell, a side question), add it to the list and go back to the current test. Don't chase it now.

### 3 to 6. Red, green, refactor

1. **Red: pick the next test.**
   - Choose one that will teach you something and that you're confident you can make pass soon.
   - For a brand-new operation, start with the simplest variant (empty input, nothing to do). It settles where the code lives before the hard part.
   - Write the assert (the line that checks the answer) first, then work backward to the setup it needs.
   - Run it. It must fail, and the failure message must be the one you expect (not a typo or import error).
   - If it passes unexpectedly, stop. Either the behavior already exists or the test isn't testing what you think. Find out which before moving on.
2. **Green: make it pass quickly**, with one of three strategies:
   - **Just write it:** you know the code; type it. If it surprises you with a red run, drop to smaller steps.
   - **Fake it:** return the exact expected value, get green, then replace the constant step by step with real logic. Useful when the real logic isn't clear yet.
   - **Triangulate:** when unsure of the general rule, add a second example with different values. Generalize only once both must pass.
3. **Refactor:** remove duplication and tidy names with the tests green, using the ten lines in `../set-code-rules/references/readable-code.md`. Duplication includes a value that appears both in the test and hard-coded in the code (the fingerprint of "fake it"). Run the tests again. Refactor only on green.
4. **Update the list:** cross off the finished test and add anything new you noticed.

**Step size is a steering wheel.** Unsure? Smaller steps. Going well? Bigger ones. When a big step surprises you with red, undo back to green and redo it in small steps; don't patch forward. A quick side fix is fine; a side fix inside a side fix is not (put it on the list).

**Never write a new test while red.** If a change breaks things and you find the tests are missing a case, back out the change to get green, add the missing test, then try the change again.

**Let the tests answer.** If a question ("does it matter which type this returns?") would take ten minutes of thinking and fifteen seconds of running, make the change and run the tests.

**Turn a worry into a test.** "What if two currencies are compared?" or "what if this runs twice?" goes on the list as a concrete example, not into a debate.

**Writing the test itself (the xUnit habits):**
- **Check the exact answer.** `expect(area).toBe(50)`, not "is not zero" or "is truthy". A vague check passes for almost any wrong answer.
- **Check what the code shows to the outside, not its private parts.** Ask "can I see the start date now?" rather than "is the hidden status field set to Running?". If you can only test by peeking inside, that is a design hint: the code is missing a way to show what it did. Peek only as a last resort and leave a note.
- **Expected errors:** assert that the exact error type (or message) is thrown, for example `expect(() => findRate('USD','GBP')).toThrow(MissingRateError)`. A bare "it threw something" also passes on a typo crash.
- **Shared setup** (`beforeEach`): use it when several tests need the same starting objects, but keep each test readable top to bottom. If a reader has to scroll up to understand a test, inline the setup or use a small helper with clear defaults. A different starting state gets its own `describe` block.
- **Clean up after yourself** (`afterEach`): close files, servers and connections, and undo anything a test changed, so the world looks the same after each test as before it.
- **Name tests so a stranger knows why they exist**, for example "rejects a refund larger than the payment". Group them in a short outline (`describe` blocks) that reads like the feature's rules.
- **Work out the expected answer by hand** (paper, a calculator, the business owner), never by running the code and copying what it says.
- **Arrange, act, assert:** set up, do the one thing, check. A blank line between the three parts makes a test easy to scan.
- **Many examples of one rule?** Use a table of input and expected pairs (`test.each` in Jest and Vitest) instead of copying the test. Adding a case is then one line.
- **Keep each test short and straight-line**, with no `if` or loops. If a test grows long, the step is too big; pick a smaller test.

If a test turns out too big (it needs several changes before it can pass), set it aside. Write a smaller test for the broken piece, get that green, then bring the big one back.

If the code has turned into a mess and you're lost, say so. Propose starting the change over from the last green state rather than patching forward.

**Changing code that has no tests** (old code, or code an AI wrote without them)? First write the tests you wish it had, pinning what it does today, and only then refactor or change it. Without them, a mistake in the refactor passes silently.

**For a bug:**
1. Write the smallest test that reproduces it and fails.
2. Fix the bug.
3. Keep that test forever as a regression test.
4. Ask what kind of case would have caught it originally, and add that kind of case to future test lists (step 2).

When the list is empty, take one more look before calling it done: do the names still fit together, and is there duplication you couldn't remove? Leftover duplication usually means a better design is hiding. Then ask what tests are still missing. A test you expect to fail that passes needs explaining; one that really fails is a known limit to record.

The code you touch all the time deserves rock-solid tests. Quiet corners that rarely change can have lighter tests without hurting your confidence.

The loop ends when the list is empty. An item still open at the end is either finished now, or moved to a follow-up ticket that the report names. A test that might fail is never quietly dropped.

### 7. The test pyramid

| Level | How many | What it touches | Good for |
|---|---|---|---|
| Unit | Many | Nothing outside the code (no network, database or files) | Pricing math, validation, pure logic |
| Integration | Fewer | A real local or test database, other real modules | Access rules, queries, transactions |
| End-to-end | Few | The whole app in a browser | A handful of critical user journeys |

- Push each check as low as it can go. Lower tests are faster and less flaky.
- If a higher-level test finds a bug that no lower test caught, add the lower test.
- Test behavior (given these inputs, this output), not internal calls. Tests tied to internals break on every refactor.
- **Test the logic you write** (branches, loops, calculations). Don't re-test a library's own features. But before first relying on a new library call, write a small test that pins how you expect it to behave (a "learning test"), and rerun it when the library is upgraded.
- **Tests are isolated.** Each test sets up its own data and can run alone or in any order. One broken behavior should mean one failing test, not a cascade.
- **Test data is chosen to be read.**
  - Use the simplest values that make the point.
  - Make every difference between values mean something.
  - Don't reuse one value for two roles (if width and height are both 5, a swapped pair goes unnoticed).
  - Where it helps, write the expected value as the calculation from the inputs, so a reader sees why it's right.

### 8. Hard rules

- **Never delete, skip, disable or weaken a test to make it pass without asking.** Weakening includes loosening an assertion, raising a tolerance, adding retries, marking it "only" or "skip", commenting it out, or changing the expected value to match the new output. If a test looks wrong, stop, explain why, and let a human decide. A test is only a candidate for removal when another test gives the same confidence **and** it tells the reader nothing the other doesn't. Even then, a human approves. **Why:** a failing test is usually catching a real bug.
- **Tests never touch production data.** Run against a local or dedicated test or staging database. Test setup refuses to start if the connection points at production. Each test creates and cleans up its own data. **Why:** one test run can overwrite a real customer's records.
- **Fakes stay honest.** A fake can drift from the real thing it replaces. Where possible, run the same small set of tests against both the fake and the real one (in integration), so a mismatch shows up.
- **Flaky tests** get fixed, or quarantined (moved out of the main run) with a ticket, an owner and a date. Never hide them with automatic retries. **Why:** a flaky test teaches everyone to ignore red.
- **Run the full check command before saying done**, and report its real result. If it can't run, say that plainly instead of claiming success.
- **Nothing red is committed to a shared branch, and failing tests block the merge.** If work must stop midway, leave the shared branch green and name the next test on the list in the handoff note.

### 9. Report

Say which tests were added, what each proves, the check command's result, what is still not covered, and any list items moved to follow-up tickets.

## Output

Code and tests in the project's layout. For planning or review, a filled `references/test-plan-template.md`.

## Common mistakes

- **"Fixing" a failing test by changing what it expects.** Hides the bug the test caught. Ask first.
- **Testing access rules by "it didn't throw".** Broken rules return empty lists. Count rows both ways.
- **Pointing browser tests at real data.** One run can overwrite a customer's record. Local or staging only, with a guard.
- **Chasing a coverage number** (the percentage of code lines tests run). You get high coverage of styling while money has one test. Cover the risky logic first.
- **Thinking test-first replaces other testing.** These tests don't check speed, heavy load or whether people can use the screen, and they can't prove code is secure or safe when many things happen at once (race conditions); those need human review too. Those need their own checks (`check-page-speed`, `security-check`, `try-to-break-it`).
- **Wearing one hat.** Building asks "does it work?". Hunting asks "how do I break it?". When the list is empty, switch hats for five minutes and add what you find.
- **Asserting "not null" or "truthy" instead of the exact value.** Almost any bug still passes.
- **Many end-to-end tests, few unit tests** (an upside-down pyramid). Slow, flaky and hard to debug.
- **Writing the code first and the test after, then never seeing it fail.** A test you never saw fail might not test anything.
- **Writing ten tests before making any pass.** You sit on red for a long time, and each extra test makes the design harder to change. One test at a time; the rest live on the list.
- **Ignoring what painful tests say.** Long setup, the same setup copied everywhere, slow suites, and tests that break when unrelated code changes are signs the code is too tangled. Raise it as a design issue; don't just add more setup.
- **Skipping tests "because we're behind".** Less testing means more bugs, which means less time, which means less testing. Break the loop by getting a few tests working again; each passing test is a ratchet tooth that holds.
- **Stopping at "the tests pass" while knowing of a gap.** Refactoring is only safe with respect to the tests that exist. If you know a case isn't covered, write the test.

## Stays human

Claude writes and runs tests. People decide:
- What "correct" means, especially pricing and rounding rules.
- Approving any deleted, skipped or weakened test.
- Quarantining a flaky test, and who fixes it.
- Starting a change over from scratch when it has gone off the rails.
- Whether a change is tested enough to ship.

## Next step

- Tests green and the change touches login, permissions, money or personal data → `security-check`.
- Otherwise → `is-it-done`, then `wrap-up` to write the pull request.
- Tests only run on your computer → `run-tests-automatically`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
