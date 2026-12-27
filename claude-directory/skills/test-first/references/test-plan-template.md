# Test plan: <change>

**Author:** [name] | **Ticket:** [link] | **Date:** [date] | **Status:** Draft / Approved

## 1. What is changing
<One or two sentences, design link>
**Full check command:** `<command>` | **Test database:** <local / test / staging>

## 2. Risks (by impact, then invisible first)
| # | What could go wrong | Impact (money, access, data loss, annoyance) | Visible? |
|-|-|-|-|
| R1 | | | |

## 3. Test cases
| # | Risk | Level (unit / integration / e2e) | Given | When | Then |
|-|-|-|-|-|-|
| T1 | R1 | | | | |

- [ ] All step 2 case types, each at the lowest level that catches it
- [ ] Learning test for each new library call

## 4. Data and environment
- [ ] Own data, cleaned up; any order; refuses production
- [ ] Outside services faked, fakes checked against the real one

## 5. Existing tests affected
| Test | Why | Human approval (delete, skip, weaken) |
|-|-|-|

## 6. Not covered, and why
- <gap and reason>

## 7. Result
- [ ] Each new test seen failing, then passing
- [ ] List empty or moved to named tickets
- [ ] Full check command passes: [summary line]
- [ ] Flaky tests: <none / ticket, owner, date>
