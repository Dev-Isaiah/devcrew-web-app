---
name: plan-the-build
description: 'Break the plan into milestones and small tickets. Say "break this down", "make tickets", "plan the next sprint". Use automatically right after a project is planned, or at the start of every cycle. Start this skill first when a request matches.'
---

# Plan the build

Project rules win (cycle length, template, estimates, Definition of Ready). First read `../ask-the-crew/references/plain-talk.md` and the project state. Plan badly broken (dates long gone, contradictory tickets): run `back-on-track` first.

Copy the steps as a checklist and tick them off.

1. **Read** `docs/v1.md` (finish line, appetite, not-doing list), project state and tracker (Linear MCP if connected). If state and tracker disagree, ask which is right.
2. **Close the last cycle.** Finished means merged and checked against its criteria. For the rest, say why, then decide: keep, split, shrink, Later or drop. Nothing rolls over by itself, even if the tracker moves it. Rolled over twice: split, rethink or drop. Pattern? Change one thing. Check the milestone is still right; skim Later for swaps.
3. **Milestones.** Map the user's whole journey in short steps, with what the app needs under each. Slice across it into 2 to 4 milestones, thinnest complete journey first. Give it to a few friendly users; add slices until they use it routinely and would recommend it.
   - Each is usable and demoable, not a layer. Riskiest, most central first, not login. One active at a time.
   - Each has a finish line (3 to 8 checks), what it should teach you, and a date marked **promise** (outsiders depend on it) or **best guess**. Promise only after a few days checking the hard parts. Goal months away: add an in-between result, not "code complete".
   - Rabbit holes: walk the main use case for new tech, parts assumed to fit, designs nobody could sketch and hard decisions. Settle each simply now, rule it out or cut it. Ask "can we do X in 2 weeks?", not "is X possible?"
   - New product: try-out (rough spikes, founders only, not to ship); build-out once the structure settles; clean-up before launch (must-have fixes only, final cut, at most two cycles).
   - Inside one: risky parts rough end to end, fill in, polish. Good enough everywhere before better anywhere.
   - Sort wishes: must be there (a first version needs all of these), more is better, nice surprise. New features must prove why they go in.
4. **Tickets, current milestone only**, using `references/ticket-template.md`. Later milestones stay one-line outlines.
   - Vertical slices: a little screen, server and data each. One works in the first few days. If the money stopped after this ticket, would we leave it live? No: slice again. Clever part last.
   - Flag new screens for `plan-screens`, new tables for `check-database` first.
   - Talk each through before building (3 to 5 people at most, or solo with Claude): who uses it and why, what they see, rules, rough build, what can go wrong, one example with real numbers. Agree the criteria and how you'll show it working. Save sketches.
   - Answer in one line each ("none" is fine): How to hide it or release to a few? How to test it, and check it live? What to record? New input, private information or package? New lookup, outside call or ever-growing list?
   - Unclear outcome, no criteria, unsized or blocked: not in the cycle. Full gate: `is-it-done`.
5. **Size: 1 to 2 days, one Claude session each.** Number in working order, or use the tracker's numbers. Split bigger ones, only for what's next. Group hundreds of tiny ones. Sign-in and password reset share one must-have ticket, or people get locked out. Can't size it: a time-boxed spike (say half a day) that outputs a decision or plan, not shipped code.
6. **Order.** Set "blocked by" links. Schedule the critical path (longest chain of waiting tickets) first, even over bigger work. Nobody's first ticket waits on another person's unfinished work.
7. **Fit the cycle:** 2 weeks, same start day.
   - Hours per person: days times realistic hours, minus time off. Fill two-thirds to three-quarters; adjust to what you actually finish.
   - Guess best, normal and bad cases. Plan on normal; look hard where bad is far off.
   - Bugs, features and upkeep share one list. Leave time for security fixes. Expect two more rounds on most features.
   - Must-haves first, then nice-to-haves marked `~`. Write a one-line goal with the end date.
   - Set a midpoint check. Behind: cut `~`, then simplify must-haves. Ask of extra work: must we? Is it new? How likely, who sees it, how bad? Compare with what users do today, not perfection. Never extend, except a few days when only figured-out must-haves remain; otherwise re-plan.
   - Near a milestone date, grade each journey step A to F as if shipping now. Work on the lowest.
8. **Review, fix, re-check.** Every finish-line item has a ticket; every ticket traces to one and has an owner, criteria, "Build with" and 2 days or less. Critical path first, slack in the hours, nothing from the not-doing list. Show the plan as a list. Change the tracker only after a yes; never close or delete tickets without asking.
9. **Update** the project state (milestone, finish line, due date, health, next 1 to 3 tickets, parked ideas, today's date; tracker mode: after a yes) and `docs/plan.html` (`references/plan-page.md`).

**During the cycle:** new ideas and milestone-blocking bugs go in only if something of equal size comes out; other ideas go to Later. Production down or data exposed: `its-broken` now, re-plan after. Stuck over a day: say so. Pull no one off "for just one day" except in a real crisis (data loss, app down, many users seeing wrong things).

**In chat:** milestones in one line each, the first ticket, "Open `docs/plan.html` to see it as a picture.", then the exact words to say next. Full plan goes in the tracker or project state, in chat only if asked:

```
Cycle <n>: <start> to <end>. Goal: <one line>
Milestone: <name>, due <date>, <health>
Capacity: <person: ~X h each>. Planned: ~Z h
Critical path: <tickets in order>
Must-have: <tickets with owners>
~Nice-to-have: <tickets>
Parked to Later: <items>
Re-decided from last cycle: <item: decision, why>
```

**Theirs to decide:** milestone order and dates, must-have or nice, cuts, owners, swaps, tracker changes.

**Next:** name the first that's true. Don't offer building while 1 to 3 are open.
1. Unplanned pages: `plan-screens`. "What screens do I need?"
2. Pages nobody has seen: `make-a-mockup`. "Show me what it would look like."
3. No colors or fonts: `pick-colors-and-fonts`. "Help me pick colors and fonts."
4. New tables: `check-database` on the design.
5. Otherwise a new session: "Start ticket 1."

Cycle over: run this again.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
