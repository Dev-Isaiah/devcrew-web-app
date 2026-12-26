# Definition of Ready and Definition of Done (DevCrew default)

The default checklists for "can this ticket start?" (Ready) and "is it really finished?" (Done), plus the checks for finishing a whole milestone.

Terms used below: **CI** (continuous integration) is the automatic checks that run on every pull request. A **trust boundary** is any place data enters or leaves your system from somewhere you don't control (a form, an API endpoint, a webhook, a file upload, another site). **Row-level security** (RLS) is a database rule that decides which rows each user can see. A **tenant** is one customer company whose data must stay separate from the others. A **migration** is a script that changes the database structure. A **decision record** (ADR) is a short file that records one decision and why. **Triage** means looking at each bug and deciding fix now, later, or won't fix.

## Contents
- How to use
- Definition of Ready (before work starts)
- Definition of Done (before a ticket closes)
- Done for a milestone or release (exit criteria, milestone gate)
- Example

## How to use

- **The project's own Definitions override this file.** Use this only where the project has none, or to fill a gap.
- Ready means a ticket may start. Done means it may close. Both are yes/no; "mostly" is no.
- Mark a line N/A only with a reason (for example "no database in this repo").
- Every "pass" needs evidence: a link, file path, command result or CI check name.
- When a bug slips through, add the line that would have caught it.

---

## Definition of Ready (before work starts)

- [ ] **Clear title** that says what will be done (a task, not a wish).
- [ ] **Acceptance criteria** written as checkable statements (for example "the quote total equals the sum of the line totals"): easy to understand, hard to misread, and easy to tell whether a finished piece of work meets them. No vague words: "fast" or "easy" becomes a comparison ("loads at least as fast as the old page", "done in 3 clicks").
- [ ] **User scenario named:** who uses this and what they are trying to get done, so "done" can be judged against the need and not only the checklist.
- [ ] **Linked** to its project, milestone or cycle.
- [ ] **Small enough** to finish in one cycle; otherwise split.
- [ ] **No open blocker**, or the blocker is linked and has an owner and a date.
- [ ] **Open questions settled or parked:** anything not yet decided is listed with who decides and by when, split into "must settle before starting" and "can wait"; nothing in the first group is open.
- [ ] **Inputs known:** sample data, designs or access needed are attached or linked.
- [ ] **Trust boundary flagged:** if this adds a new way data enters or leaves the system (new endpoint, webhook, file upload, cross-window message, third-party service), the ticket says so.
- [ ] **Data or money flagged:** if this adds or changes a table, or touches money, the ticket says so.
- [ ] **Big decision flagged:** if this picks a technology, changes a data format, or is hard to undo, a decision record is part of the work.

---

## Definition of Done (before a ticket closes)

| # | Check | Evidence that counts |
|---|---|---|
| 1 | **CI is green** on the pull request (lint, type check, tests, build) | Check names and status on the PR |
| 2 | **Acceptance criteria** all met, and the user scenario works end to end | Each criterion mapped to a test, screenshot or observed behavior |
| 3 | **Tests for risky logic:** money, permissions, data changes, date math and anything that failed before have tests, including edge cases | Test file paths and names |
| 4 | **Existing tests still pass**, and none were deleted or weakened to get there | CI result; diff shows no removed or loosened assertions |
| 5 | **Access rules tested for new tables:** every new table (or new data access path) has access rules turned on (for example Postgres row-level security) and a test proving one user or tenant can't read or write another's rows | Policy file or migration, and the test name |
| 6 | **Input validated on the server** at every trust boundary touched | Validation code location |
| 7 | **No secrets** in code, commits, logs or screenshots; secret scan passes if one is set up | Scan result, or diff reviewed |
| 8 | **Database changes are migrations**, applied to a non-production environment first | Migration file; where it ran |
| 9 | **Preview checked:** the preview or staging deployment was opened and the change clicked through by a person | Preview URL and who checked |
| 10 | **Reviewed:** someone other than the author read the diff | Review on the PR |
| 11 | **Docs updated** when behavior, setup or configuration changed (README, env var list, API or format docs) | File paths, or "no behavior change" |
| 12 | **Decision record** written for any big or hard-to-undo decision, or the threat model updated if a new trust boundary was flagged at Ready | File path |
| 13 | **Merged and deployed** to where the ticket says it should be | Merge commit or deployment link |
| 14 | **Tracker closing comment:** what changed, a short plain-English "How this works" section, pull request link, how it was verified, any follow-up tickets (see `wrap-up`) | Comment link |
| 15 | **Fix verified by someone other than the author** (bug tickets): the person who reported it, or a tester, confirmed it's fixed in the build | Their comment, or the test run they did |

---

## Done for a milestone or release

### Exit criteria (write these when the milestone starts)

A milestone's exit criteria say what state the project must be in to finish it. Write them at the start, share them, and use them for every trade-off along the way. Keep them short, and include:
- [ ] **The work items** that must be done, each to its own Definition of Done.
- [ ] **The quality bar:** which tests must pass, and which bug levels may remain open (for example "no open must-fix bugs").
- [ ] **What is not required,** even though people might assume it is.
- [ ] **What is out of the question** for this milestone (a sanity check that stops scope creeping in at the end).
- [ ] **Who signs off** and who approves exceptions.

### Milestone gate

- [ ] The exit criteria above exist and were written before the end. If not, that is the first finding.
- [ ] Every ticket in it meets the Definition of Done.
- [ ] A demo was shown to the owner on a preview or staging URL.
- [ ] **Zero untriaged bugs:** every open bug has been reviewed and marked fix now, deferred to a named later milestone (with a reason), or won't fix.
- [ ] **Zero fixed-but-unverified bugs:** nothing marked fixed is still waiting for its reporter or a tester to confirm. These hide work that isn't done.
- [ ] Open must-fix bugs are fixed, or moved to a named later milestone with a reason and an approver.
- [ ] **Release candidate rule** (for a release): before building it, the team agreed which kinds of problem found in it would justify a new candidate. After **any** change to a candidate, the full check suite runs again, not just the tests near the change.
- [ ] A status update is posted with health and "dates that moved and why".
- [ ] The owner signed off in writing (a comment in the tracker is enough).
- [ ] The project state (tracker or file, see the ask-the-crew skill's `references/project-state-source.md`) has every "Finish line" check ticked, with "Last done" and "Next up" current.

If the gate can't pass in time, the choice is move the date, cut or defer items, or record an approved exception. Decide against the exit criteria above, not against new ones written under pressure.

---

## Example

Ticket: "Add a per-customer discount rate."

- **Ready:** acceptance criteria written; touches money (yes); new column on `customers` (yes); no new trust boundary; no decision record needed.
- **Done:** tests cover a customer with a discount and one without, plus rounding; column added by migration and run on staging first; access test confirms customer A's rate isn't visible to customer B's users; preview clicked through by the product owner; closing comment links the PR and lists the tests.

---
*See also: Microsoft ISE Engineering Fundamentals Playbook, "Definition of Done" and "Definition of Ready" (microsoft.github.io/code-with-engineering-playbook); Supabase docs, Row Level Security; OWASP Secrets Management Cheat Sheet.*
