# Words you'll see: Test first

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| TDD (test-driven development) | Writing the test before the code it tests. |
| Red, green, refactor | The loop: a failing test (red), make it pass (green), clean up the code (refactor) while tests stay green. |
| Test list | A written to-do list of every test you plan to write. |
| Unit / integration / end-to-end test | Unit tests one piece of code alone; integration tests pieces together with a real database; end-to-end drives the whole app in a browser. |
| Test pyramid | Many unit tests at the bottom, fewer integration tests, very few end-to-end tests on top. |
| Fake / mock | A stand-in for a slow or costly thing (database, payment provider) used in tests. |
| Flaky test | A test that passes and fails on the same code, at random. |
| Regression test | A test that pins a fixed bug so it can't quietly come back. |
| Full check command | The one command that runs lint, type checks, tests and build. |
