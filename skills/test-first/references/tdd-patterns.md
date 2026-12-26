# TDD patterns (quick reference)

Named moves for the red, green, refactor loop of `test-first`, in plain English. Use them when the main loop in `SKILL.md` gets stuck. TDD (test-driven development) means writing the test before the code: a failing test (red), then code that makes it pass (green), then cleanup (refactor).

## Contents
- Choosing the next test
- Getting to green
- Refactoring safely
- Tests for things you don't control
- When you're stuck
- What painful tests are telling you
- Design moves that tests push you toward

## Choosing the next test

| Pattern | When | What to do |
|---|---|---|
| **Test list** | Start of every session | Write down every example you know you need, the empty version of each new operation, and the clean-ups you expect. New ideas go on the list, not into the current step. |
| **Next small step** | Picking what's next | Pick the item that teaches you something and that you're confident you can make pass soon. If none qualifies, add a smaller item that moves toward the others. |
| **Empty case first** | A brand-new operation | Begin with the variant that does nothing (empty input, zero items). It answers "where does this code live?" before "what's the right answer?". |
| **Assert first** | Writing any test | Write the check at the end first (what is the right answer, how will we see it), then add the setup it needs. It splits one hard question into two easy ones. |
| **Examples, not arguments** | Talking about behavior with people | Ask for and give explanations as concrete examples ("with this input, the answer should be this"). Those examples become tests. |
| **Regression test** | A bug report | Write the smallest test that fails because of the bug, fix it, keep the test. Then ask what kind of case would have caught it at the start and add that kind to future lists. |

## Getting to green

| Pattern | When | What to do |
|---|---|---|
| **Just write it** | You know the code | Type it. If red runs start surprising you, drop to the smaller moves below. |
| **Fake it** | The real logic isn't clear yet | Return the exact expected value. Once green, replace the constant with real logic one small step at a time, keeping green. |
| **Triangulate** | You're unsure what the general rule is | Add a second example with different values. Generalize only when both examples force it. Use sparingly; it's the slowest move. |
| **One to many** | Code that works on a collection | Make it work for a single item first, then widen it to a list, then enrich the test with more items. |

Only use fake it or triangulate as long as they help. The goal is the ability to take tiny steps when things get strange, not to always take tiny steps.

## Refactoring safely

- Refactor only when every test is green, and run them after each small change.
- "Behavior unchanged" only means "the existing tests still pass". If you know of a case the tests don't cover, add the test before relying on the refactor.
- To merge two similar pieces of code, make them more alike in small steps and merge them only once they are identical.
- To change one part of a big function, first pull that part out on its own, then change it.
- To change how data is stored, run old and new side by side for a while: write both, switch reads to the new one, then delete the old one.

## Tests for things you don't control

| Pattern | When | What to do |
|---|---|---|
| **Learning test** | First use of a library or API call | Write a small test that shows the call behaves the way you think. Rerun it on every upgrade of that library; if it breaks, don't trust the app until it's fixed. |
| **Fake object** (a stand-in, often called a mock) | A slow, costly or flaky resource (database, payment provider, email) | Replace it in unit tests with an in-memory stand-in that gives fixed answers. Keep a few integration tests that run the same checks against the real resource so the stand-in can't drift. |
| **A stand-in that fails** | Error paths that rarely happen (disk full, service down, timeout) | Use a stand-in that fails on purpose, and assert the code handles it safely. Untested error handling usually doesn't work. |
| **A stand-in that takes notes** (it records each call it gets) | Checking that one part calls another, or calls things in order | Let the test itself receive the calls and record them in order, then assert on the record. Prefer checking outcomes; use this only when the calls are the behavior. |

## When you're stuck

- **Smaller test first:** the current test needs too many changes at once. Set it aside, write a smaller test for the broken piece, get it green, then return.
- **Break:** tired judgment makes more mistakes and is worse at noticing it. Step away, then check whether the session's goal is still realistic.
- **Start again:** if the code has become a tangle and you're lost, starting over from the last green state is usually faster than untangling. For Claude this is a proposal to the human, not a silent reset.
- **Leaving mid-task:** working alone, a single failing test can mark where to resume. On a shared branch, never leave red: commit green and write the next test's name in the handoff note.

## What painful tests are telling you

| Symptom | Likely design problem |
|---|---|
| A long setup for one small check | The unit under test does too much; split it |
| The same setup copied into many tests | Too many parts are tangled together |
| A suite so slow people stop running it | Pieces can't be tested alone; that is a design issue, not just a speed issue |
| Tests that break when unrelated code changes | One part reaches into another unexpectedly; cut or make explicit the link |

Raise these as design findings in the report instead of adding more setup.

## Design moves that tests push you toward

| Move | When it shows up | What it is |
|---|---|---|
| **Values that never change** (value objects) | Money, dates, measurements, anything that looks like arithmetic | Once made, a value is never edited; every operation returns a new one, and two equal values compare equal. Stops "I changed one price and another changed too" bugs. Worry about the extra copies only if real profiling shows a cost |
| **A stand-in for "nothing"** (null object) | The same `if (x != null)` check repeated in many places | Return a harmless object that does nothing instead of `null`, so callers stop checking. Worth it only if it removes more checks than it adds code |
| **Pull out the variation** (pluggable object) | The same `if`/`else` on the same condition appears a second time | Make one small object per case and call it the same way |
| **No globals** (no singletons) | Shared state that any code can change | Pass things in instead. Globals make tests depend on each other's order |
| **Tests that check internals are scaffolding** | You needed to peek inside to get a step working | Fine for a moment; delete or replace them with an outside-behavior test once the design settles (with the usual human approval) |

Write tests for future readers: build the objects explicitly in the test if that reads more clearly than a clever helper. Expect about as many lines of test as of code.

## How many tests

Keep writing tests until you are no longer worried about the behavior. Always cover the branches, loops and calculations you write. Spend extra tests where a failure would be costly or invisible (money, access, data loss); spend fewer where the code is trivial and a failure is obvious.

