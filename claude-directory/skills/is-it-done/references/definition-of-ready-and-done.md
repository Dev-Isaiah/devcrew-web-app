# Definition of Ready and Done (DevCrew default)

Bug slipped through? Add the line that would catch it.

## Ready
- Title says the task; acceptance criteria are checkable ("done in 3 clicks")
- User scenario: who needs what done
- Linked: project or milestone, sample data, designs, access
- Fits one cycle, else split
- No open blocker, or linked with owner and date
- Open questions have a decider and date; none block the start
- Flagged: new way data enters or leaves (even a webhook or cross-window message), table change, money
- Picks a technology, changes a data format or is hard to undo: decision record planned

## Done
1. CI green: lint, types, tests, build; no test deleted or weakened
2. Every criterion has a test, screenshot or observed behavior; scenario works end to end
3. Edge cases tested (name tests): money, permissions, data changes, dates, past failures
4. New tables or data paths: access rules on, test proves one user or tenant can't read or write another's rows (name both)
5. Server validates all outside input (where)
6. No secrets in code, commits, logs, screenshots; scan passes if set up
7. Database changes are migrations, run on non-production first (say where)
8. A person clicked through the preview (URL, who)
9. A non-author reviewed the diff
10. Docs match the change
11. Decision record for big choices; threat model covers new entry points
12. Merged and deployed where the ticket says (link)
13. Closing comment: what changed, plain "How this works" (where code starts, what it does, where data lives, one thing not to break), PR, how verified, follow-ups (`wrap-up`)
14. Bug fix confirmed by reporter or tester

## Milestone
- Exit criteria written and shared at the start (if not, first finding): work items, quality bar (tests, bug levels allowed open), what's not required or ruled out, who signs off and approves exceptions
- Every ticket Done
- Every bug triaged: fix now, won't fix, or a named later milestone with reason (plus approver if must-fix)
- Every fix-now bug fixed and verified
- Release: reasons for a new candidate agreed before building; full checks re-run after any change
- Status posted: health, dates moved and why
- Owner saw a demo on preview or staging and signed off in writing
