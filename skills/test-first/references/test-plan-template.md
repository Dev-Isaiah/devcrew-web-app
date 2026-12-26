# Test plan: <feature, fix or change>

*Fill-in template used by `test-first` for a larger change: list the risks, then the tests that cover each one, before writing code. Unit tests check one piece of code alone; integration tests use a real test database; e2e (end-to-end) tests drive the whole app in a browser.*

**Author:** <name> · **Ticket:** <link> · **Date:** <yyyy-mm-dd> · **Status:** Draft / Approved

## 1. What is changing

<One or two sentences. Link the ticket or design.>

**Full check command:** `<e.g. npm run verify>` · **Test database:** <local / test / staging, never production>

## 2. Risks, ranked

| # | What could go wrong | Impact if wrong (money, access, data loss, annoyance) | Visible if wrong? |
|---|---|---|---|
| R1 | | | |
| R2 | | | |

Order by impact, then by "invisible when wrong" first.

## 3. Test cases

| # | Covers risk | Level (unit / integration / e2e) | Given | When | Then (expected) |
|---|---|---|---|---|---|
| T1 | R1 | unit | | | |
| T2 | R1 | unit | | | |
| T3 | R2 | integration | | | |

Checklist for the case list:
- [ ] Money: zero, fractional, halfway rounding, very large, invalid input, client-sent price ignored.
- [ ] Permissions: each allowed role, each refused role, signed out.
- [ ] Data isolation: user A, user B, anonymous, with exact row counts.
- [ ] Irreversible changes: snapshot unchanged after source changes; retried create makes one record.
- [ ] Empty or null version of each new operation (no items, zero, missing input).
- [ ] Error paths: each outside service failing, timing out or returning junk.
- [ ] First use of any new library call has a learning test.
- [ ] Each case is at the lowest level that can catch it.
- [ ] End-to-end tests only for the few critical journeys.

## 4. Data and environment

- [ ] Tests create and clean up their own data, and pass when run alone or in any order.
- [ ] Setup refuses to run against production.
- [ ] External services are faked or mocked (replaced by a stand-in) at the edge; only what we control is tested for real.
- [ ] Each fake has a few matching integration tests against the real service, so the fake can't drift.

## 5. Existing tests affected

| Test | Why it changes | Human approval (needed for any delete, skip or weaken) |
|---|---|---|
| | | |

## 6. Not covered (and why)

- <what is deliberately not tested, and the reason>

## 7. Result

- [ ] All new tests seen failing first, then passing.
- [ ] Test list empty: every item done, or moved to a named follow-up ticket.
- [ ] Full check command passes: <paste summary line>
- [ ] Flaky tests found: <none / list with ticket, owner, date>

*See also: Ham Vocke, "The Practical Test Pyramid" (martinfowler.com); Microsoft ISE Engineering Fundamentals Playbook, automated testing; Playwright best practices; Google Testing Blog on flaky tests.*
