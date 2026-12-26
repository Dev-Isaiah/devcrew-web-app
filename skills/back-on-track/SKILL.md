---
name: back-on-track
description: 'Rescue a messy or stalled project. Say "this is a mess", "we''re stuck", "everything''s behind". Use automatically when ask-the-crew finds the project lost, or when dates have passed with no new plan.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager
---

# Back on track

> **In plain English:** When you're lost on a hike, you don't keep walking faster. You stop, find where you actually are on the map, decide where you can realistically get before dark, and pick a route. This skill does that for a project: stop, check what really works, lay out three honest choices, let the humans pick, then redraw the map.
>
> **Use it when:** the project feels like a mess, dates are blown, or nobody can say where things stand.
> **You get:** a reality check, three costed options plus "do nothing", and after you choose, a rewritten project state and a cleaner tracker.
> **Usually takes:** 1 to 3 hours, depending on the size of the mess.
> **Phase:** Anytime

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a re-planning routine, who can change dates or scope, or how tickets are closed and archived, follow those.

**Project state:** Read the project state first, if the project has one, but treat it as a claim to check, not a fact. When done, rewrite it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- `ask-the-crew` found two or more "lost" signs.
- A milestone date passed with no new date agreed.
- Nothing has been finished (merged and working) in two weeks or more.
- The tracker, the state file (if you use one) and the code tell different stories.
- Someone says they're lost, overwhelmed, or "this is a mess".

Skip it when production is broken: run `its-broken` first, then come back.

## Workflow

Copy this checklist into the response and tick it off:

```
Getting-unstuck progress:
- [ ] 1 Stop starting new work
- [ ] 2 Inventory what actually works today (run it)
- [ ] 3 Compare against the v1 finish line
- [ ] 4 List stale, duplicate and contradictory tickets
- [ ] 5 List undecided decisions that block progress
- [ ] 6 Lay out three options + "do nothing", with costs
- [ ] 7 Humans choose
- [ ] 8 Rewrite the project state and clean the tracker (with permission)
```

### 0. Calm down and size it (5 minutes)

Before anything else, put the problem in proportion. Decisions made in a panic make the hole deeper.
- **How much of the goal is really at risk?** 5%? 20%? 90%? Ask questions until it's a fact, not a feeling.
- **How urgent is it?** Emergency (now), big concern (today), minor (this week or next), or not a real problem. If it's an emergency in production, stop here and run `its-broken`.
- **Which kind of stuck is it?** Name it, using the table below. Each kind has a different first move.

| Kind of stuck | Looks like | First move to consider |
|---|---|---|
| Oversight | An earlier decision didn't work out; something new must be done but the date stayed | Change the requirement, cut the next-lowest item to make room, or go back to an alternative design you already explored |
| Failing schedule | Chance of hitting the next date is below about 3 in 4 | It's possible, not probable. Cut, move the date, or move the risky piece off the critical path or into a later milestone (options A and B) |
| Low quality | Things keep breaking, fixes cause new bugs | Slow down on purpose until the quality bar is met and everyone knows what it is, then speed up again. Pay for quality with features or time |
| Direction change | A client, partner or you changed what the product is for | Ask for the problem behind the instruction ("we need more revenue" is a problem; "build X" is one answer). Keep the parts that still fit, re-plan the rest |
| Disagreement | More time spent re-arguing than building; the pair quietly works in different directions | Go back to the last thing you both agree on (the goal), then settle each open question one at a time (step 5) |
| Lost faith | Work happens but nobody believes in it anymore | Check whether the doubters are right. If not, set a much smaller goal and win it to rebuild momentum |
| Running on empty | Tired, short-tempered, every small change feels huge | More pressure won't help; burnout costs more to recover from than slowing down. Lighten the load or move the date |
| Forced into a bad call | Someone with power insists on something you think is wrong | Write your objections with a specific alternative; if it goes ahead anyway, contain it to one feature or milestone where it does the least harm |

**How it happened doesn't matter right now.** Sort out blame later, if ever. Taking responsibility means owning the fix, not the fault.

### 1. Stop starting new work

Say it plainly: no new tickets get started until step 7. Work already half-done can be parked as-is (commit it on a branch so nothing is lost). Starting more work while lost adds to the pile. If someone is in the middle of something nearly finished (under an hour left), let them finish it.

### 2. Inventory what actually works today

**Run it. Don't trust tickets.** A ticket marked "done" is a claim; the running app is evidence. Use `references/reality-check-checklist.md`:
- Can a fresh copy be set up and started from the README? Note every step that wasn't written down.
- Do the tests and the check command pass?
- Is there a deployed version? Does it match the main branch?
- Walk through the product as a user would. For each thing it's supposed to do: **works**, **partly works** (say what's missing), **broken**, or **not built**.
- Uncommitted or unmerged work: list branches and what each was for.
- **Last known good version:** find the most recent commit or deploy where the core worked. Sometimes going back to it and re-applying the good changes is faster than fixing forward through a broken pile (offer it inside option C).

If Claude can't run something (no access, needs a phone, needs a real account), mark it **unverified** and ask a human to try it. Never mark something "works" from reading code alone.

### 3. Compare against the v1 finish line

Make a table: each finish-line item, its real status from step 2, and the tickets linked to it.

| Finish-line item | Real status | Tickets | Notes |
|---|---|---|---|
| A new user can sign up and see their dashboard | Partly works: sign-up OK, dashboard crashes when empty | ABC-12 (done), ABC-19 (in progress) | ABC-12 marked done but the empty case was never handled |

Also list:
- **Built but not on the finish line:** work that went outside v1. Not bad in itself, but it's where time went.
- **No finish line at all:** if `docs/v1.md` is missing or vague, say so. Recovery then starts with writing one (`new-project` step 3, run as part of option C below).

### 4. List stale, duplicate and contradictory tickets

From the tracker (via the Linear MCP if connected), list each with a suggested action. **List only. Don't change anything yet.**

| Kind | Looks like | Suggested action |
|---|---|---|
| Stale | No update in 2+ weeks | Close, move to Later, or revive with an owner |
| Duplicate | Two tickets for the same outcome | Merge into one, close the other with a link |
| Contradictory | Tickets that disagree on how something works | Needs a decision (step 5) |
| Done but broken | Closed, but step 2 shows it doesn't work | Reopen or new bug ticket |
| Off-goal | Not traceable to any finish-line item | Move to Later |
| Orphan | No owner | Assign or close |
| Rolled over | Carried into a new cycle 2+ times | Split, rethink or drop |
| Too big | More than 2 days of work | Split (see `plan-the-build`) |

When unsure about a ticket, suggest dropping it. If it matters, someone will ask again.

**Then look for where work waits.** Follow one idea from start to live and note where it sits. The usual order of blocks: getting a test copy, putting it live by hand, slow or missing tests, code too tangled to change. Fix the first one you hit; fixing a later one changes nothing.

### 5. List blocking decisions

Every unanswered question that is stopping work. For each: the question, what it blocks, the options as you understand them, and a suggested owner and decide-by date. Often two or three undecided questions are the real reason the project stalled.

### 6. Lay out three options plus "do nothing"

Always exactly these three, made specific to this project. Base the numbers on steps 2 to 5 and the real hours available.

| Option | What it means | Cost | Good when |
|---|---|---|---|
| **A. Cut scope** | Keep the date. Drop or shrink finish-line items until what's left fits. Name exactly which items go to Later. | A thinner v1. Some things people wanted wait. | The date matters (a demo, a customer, a promise) and the core still works without the cut items. |
| **B. Move the date** | Keep the finish line. Set a new date based on what's actually left and the real hours available. | Later launch, later feedback, more time before anyone uses it. Momentum can sag. | The finish line is already minimal and nothing can be cut without breaking the point of v1. |
| **C. Reset the plan** | Keep the code, throw out the current plan. Rewrite `docs/v1.md` (finish line, not-doing list, appetite), then re-plan milestones and the next cycle from scratch. | A day or two of planning instead of building. Some tickets get closed. Feels like a step back. | The finish line was never clear, the plan no longer matches what you're building, or A and B both feel wrong. |
| **Do nothing** | Carry on as now. | Name the likely result: e.g. "the date passes again, more half-done work piles up, and the same questions stay open". | Almost never. Say why if someone picks it. |

For C, rebuild only what people still use. Bringing back every old feature is how resets fail.

Make each option the **simplest plan that works**. Start with one painful spot that people want fixed, show the win, then widen. The deeper the hole, the more direct the way out should be: a few plain steps nobody can misread. A crisis is not the time for the ideal plan.

Adding helpers late rarely saves a slipping date: new people take time to get up to speed and add coordination work (Brooks's Law). Don't offer "get more help" as a free fix.

Give each option a short, concrete example ("Cut: drop invoice PDFs and team invites to Later; launch on Dec 6 with sign-up, projects and payments"). Recommend one if the evidence points clearly, and say why, but don't choose.

### 7. Humans choose

Both people should agree. If the two of you disagree, talk about what each of you actually needs (interests: "I need something to show the client by the 6th") before arguing over fixed answers (positions: "we must ship invoices"). Needs can be met in more ways than positions can, and it helps to know what you're willing to bend on. Record the choice with `save-a-decision` (a short decision record: what was chosen, why, and what was given up). Resolve the blocking decisions from step 5, or give each an owner and a date.

### 8. Rewrite the project state and clean the tracker

1. **Rewrite the project state** where `../ask-the-crew/references/project-state-source.md` says it lives (in file mode, from the template in the ask-the-crew skill; in tracker mode, show the changes and write them after a yes): phase, goal, milestone, new date, health, real finish-line status, last done (only verified work), next up, open decisions with owners and dates, the new decision in "Decided", parked ideas.
2. **Update `docs/v1.md`** if scope changed (moved items go to the not-doing list or "Later").
3. **Clean the tracker, with permission.** Show the full list of proposed changes from step 4 (close, merge, move to Later, reopen, reassign). Make changes only after a yes. Ask before closing or deleting anything; prefer moving to Later or closing with a comment over deleting, so history survives.
4. **Two lists before acting:** who has to approve the plan (get their yes first), and who just needs to be told before it starts (a client, a partner, beta users).
5. **Checkpoints:** set a check-in (daily or weekly) to confirm the plan is working. If a new problem shows up, start again at step 0.
6. **Next step:** usually `plan-the-build` for the next cycle. Once things are stable, look back together and ask "what could we do next time to avoid this?" Pick the top one or two answers and give each an owner.

## Output

1. **Reality check:** what works, partly works, broken, not built, unverified.
2. **Finish-line table** (step 3).
3. **Ticket clean-up list** (step 4) and **blocking decisions** (step 5).
4. **Three options plus do nothing**, with costs and a recommendation.
5. After the choice: the rewritten project state and a list of tracker changes made.

## Common mistakes

- **Trusting the tracker.** "Done" tickets are claims. Run the app.
- **Starting new work to feel productive.** It deepens the mess. Stop first.
- **Hiding the options.** Presenting only the option Claude likes. Always all three plus "do nothing".
- **Blame.** The question is where the project is, not whose fault it is. Ticket problems are process problems.
- **Mass-closing tickets without asking.** The tracker is shared. Propose, then change after a yes.
- **Moving the date without cutting anything, again.** If the date already slipped once, ask whether option A or C is the honest one.
- **Celebrating the all-nighter.** A heroic rescue is often a sign of a planning gap. Thank the rescuer, then ask what would have prevented the fire.
- **Expecting every problem to go away.** Some problems (a flaky vendor, a hard client) can only be kept at a tolerable level. Budget time to keep managing them.
- **Skipping the decision record.** Without it, the same argument happens again next month.

## Stays human

Claude checks, lists and lays out options; people decide:
- Which option (cut scope, move the date, reset), and what gets cut.
- New dates and any change to the finish line.
- The answers to blocking decisions, and who owns them.
- Closing, merging, deleting or reassigning any ticket.
- What to tell anyone outside the team (a customer, a partner) about the change.

## Next step

Option chosen and project state rewritten → `plan-the-build` for the next cycle. Then `ask-the-crew` at the start of each session to stay on track.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
