---
name: plan-the-build
description: 'Break the plan into milestones and small tickets. Say "break this down", "make tickets", "plan the next sprint". Use automatically right after a project is planned, or at the start of every cycle.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager
---

# Plan the build

> **In plain English:** You know where you're going (the v1 finish line). This skill breaks the trip into legs (milestones) and each leg into turns you can drive in a day or two (tickets). Then it plans the next two weeks like a fixed-length shift: the shift ends on time no matter what, so you choose what fits instead of working late forever.
>
> **Use it when:** right after kickoff, and at the start of every cycle.
> **You get:** milestones with finish lines, small tickets you can do one session at a time, a picture of the plan (`docs/plan.html`), a dependency note, and a cycle plan.
> **Usually takes:** 30 to 60 minutes per cycle (longer the first time).
> **Phase:** Plan (and the start of every cycle during Build)

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills set a cycle length, ticket template, estimation style, Definition of Ready or planning routine, use those instead of the defaults below.

**Project state:** Read the project state first, if the project has one. When done, update it: current milestone, its finish line, health, next up, and parked ideas. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Right after `new-project`: plan the first milestone and first cycle.
- At the start of every cycle, every 2 weeks.
- When a new milestone starts, or the current one's plan clearly doesn't fit.
- When tickets are too big, vague or have no acceptance criteria.

If the plan is badly broken (dates long gone, contradictory tickets), run `back-on-track` first. Planning on top of a mess makes a bigger mess.

## Workflow

Copy this checklist into the response and tick it off. Each cycle, use `references/cycle-planning-checklist.md`.

```
Planning progress:
- [ ] 1 Read v1.md, the project state, and the tracker
- [ ] 2 Close out the last cycle (if any): what finished, what didn't, why
- [ ] 3 Milestones: split the finish line into 2 to 4 usable slices
- [ ] 4 Tickets for the current milestone only, with acceptance criteria
- [ ] 5 Size: 1 to 2 days each; split anything bigger
- [ ] 6 Dependencies and critical path
- [ ] 7 Fit the cycle to real hours; mark must-haves and nice-to-haves
- [ ] 8 Review pass, then propose; write to the tracker after a yes
- [ ] 9 Update the project state and the plan page
```

### 1. Read

Read `docs/v1.md` (finish line, appetite, not-doing list), the project state, and the tracker (via the Linear MCP if connected: projects, milestones, cycles, issues). In file mode, if the state file and tracker disagree, say so and ask which is right before planning.

### 2. Close out the last cycle

Skip on the first cycle. Otherwise:
- What finished? Only count work that's merged and checked against its acceptance criteria.
- What didn't, and why? (too big, blocked, discovered work, interruptions)
- **Unfinished work does not roll over automatically.** Decide each item again: still needed? still the right size? Many trackers move open issues to the next cycle on their own; treat that as a question, not an answer.
- A ticket that has rolled over twice gets split, rethought or dropped. Something is wrong with it.

### 3. Milestones

**First, a quick journey map.** Before cutting milestones, write the user's journey left to right as short steps ("signs up, then adds a client, then sends a quote, then gets paid"), wide and shallow: the whole journey, not detail. Under each step, list what the app needs to do there. Then slice across the map: the first milestone is the thinnest slice that lets someone get through the whole journey, however roughly.

Split the v1 finish line into 2 to 4 milestones:
- Each is **usable and demoable on its own**, not a layer ("all the database work").
- **Riskiest or most central first.** Start with the core, novel part, the thing the product is really about, not the login page you've built ten times. Unknowns found early are cheap.
- Each gets its own **finish line** (3 to 8 checks) and a **target date**. Mark each date as a **promise** (someone outside depends on it: a client, a launch, a deadline) or a **best guess**. Only promise a date after a few days of checking how the hard parts will work.
- Only **one milestone is active** at a time.
- **Check each milestone for rabbit holes** before committing to it: walk the main use case in slow motion, step by step, and ask: does this need tech we've never used? Are we assuming the parts fit together? Are we assuming a design exists that we couldn't sketch ourselves? Is there a hard decision we should settle now? Then patch the hole (pick a simple answer now), mark it out of bounds, or cut it. Ask "can we do X in 2 weeks?", not "is X possible?": in software everything is possible, nothing is free.
- **A brand-new product goes through three modes.** *Try-out* first: build rough spikes of the core to find out what the product is; don't expect to ship, and keep it to the founders. *Build-out* next, once the main structure is settled: normal milestones that each finish working pieces. *Clean-up* last, before launch: no new features, fix what's missing, and make the "final cut" (fewer features means less to support). Clean-up lasts at most two cycles; check you're fixing must-haves, not stalling from cold feet.
- **Write what each milestone should teach you**, next to its name ("Do people finish a quote without help?"). The first slice can be even less than minimal: just enough for a few friendly early users to do something real, so you learn before you polish. Keep adding a slice until those people use it routinely and would recommend it. When the real goal is months away (say, six paying customers), give each milestone an in-between result you can see sooner, such as eight people who sign up for the waitlist after a demo. "Code complete" is output, not a result.
- **Inside a milestone, order the work like a game**: *opening* (the risky and technically unknown parts, rough but end to end), *middle* (fill in the rest), *end* (polish). Do the "good enough" version of every step first, then make the steps better, then best, so a cut late in the milestone still leaves something whole.

### 4. Tickets for the current milestone

Write detailed tickets for the **current milestone only**. Later milestones stay as one-line outlines; you'll know more by the time you get there. Use `references/ticket-template.md`:
- **Title:** starts with a verb, says the outcome. "Show an empty state on the dashboard" not "Dashboard".
- **In one sentence, and steps for you:** what it does and how the person starts and checks it, in words for someone who doesn't code. Say only what is being built.
- **Build with:** the skills to start, in order (table in the template). Why: in the middle of a build, a form or a list easily gets coded without the skill that knows the traps.
- **Why:** one line linking to the milestone's finish-line item.
- **Acceptance criteria:** 2 to 5 checks a person can try by hand. Describe the result, not the recipe. Include at least one "what if it goes wrong" check (bad input, empty list, no permission).
- **One owner.** A ticket with two owners has none.
- **Risk size** from the "Match checks to risk" table in `ask-the-crew`, so the builder knows which checks to run.
- **Ready check:** clear outcome, acceptance criteria, sized, no open blocker. Not ready means it doesn't go in the cycle (see `is-it-done` for the full Ready gate).

Prefer **vertical slices**: each ticket makes something work end to end, even if small and ugly. Each ticket has a little screen, a little server and a little data, so it can be tried on its own. Never "front end this week, back end next week". Get one piece working in the first few days of a cycle rather than lots of half-done layers.

**Talk it through before it's built**. For each ticket in the coming cycle, have a short talk (3 to 5 people at most; a solo builder does it with Claude): who exactly uses it and why, what they'll see, the rules and checks underneath, roughly how to build it, and what can go wrong. Use real examples ("Maria types 12.5 in the hours box and sees..."). End by agreeing two things: what you'll check to call it done (the acceptance criteria), and how you'll show it working. If the talk gets expensive, step back to the problem and look for a cheaper way. Photograph or save the sketches; a ticket is a reminder of the talk, not a replacement for it.

**The slice test:** "if the money stopped after this ticket, would we leave it live?" If the answer is no, slice it again so that each ticket is worth something alone. Leave the clever part for last.

**Five questions before a ticket starts** (one line each, "none" is fine):
1. How do we hide it or give it to a few people first?
2. How do we test it, and check it once it's live?
3. What do we record, so we can see it working or failing?
4. Does it add a new input, private information or a package?
5. Does it add a new lookup, a call to an outside service, or a list that grows forever?

**One example with real numbers** settles more than a page of rules. "50% off": what does $1.55 become? Agree on it before building; "we all agree" often isn't true.

**Sort the milestone's wishes three ways:** must be there or people can't use it, the more the better, and nice surprises. A first version still needs **all** of the first kind. New features have to prove why they go in, not why they stay out.

### 5. Size: 1 to 2 days

- **One ticket = one Claude session.** Start a fresh session, do the ticket, check it, save, close. Why: long sessions drift, and people get carried away. If a ticket clearly won't fit in one session, split it.
- **Number tickets 1, 2, 3** in the order to do them (or use the tracker's own numbers), so "Start ticket 4" always means one thing.
- **Never split sign-in from password reset.** Both go in the login ticket, both are must-haves. Why: without a reset, the first person who forgets their password is locked out for good.
- Anything bigger than 2 days gets split. Split by user step, by case (happy path first, then errors), or by data (one type first).
- **Good, better, best.** For a big ticket, list what's just good enough to work, what would make it better, and what the best version would be. Each becomes its own ticket. Often the acceptance criteria of a big ticket are themselves the smaller tickets.
- **Split just in time, not all at once.** Only break down what's coming up next. A tracker full of hundreds of tiny tickets hides the big picture; if you already have that, group related ones back into one ticket with the small ones as a bullet list.
- If you can't size it because you don't know how it'll work, make a short **spike** ticket (a time-boxed investigation, say half a day, whose output is a decision or a plan, not shipped code).
- Small tickets show progress daily, are easier to review, and make it obvious when something is stuck.

### 6. Dependencies and critical path

- Mark "blocked by" links in the tracker.
- Find the longest chain of tickets that wait on each other. That's the critical path. Schedule it first and name it in the plan.
- **For two people:** arrange work so neither waits on the other. If person A's ticket blocks person B, A does that one first.
- A small, boring ticket on the critical path matters more than a big exciting one off it.

### 7. Fit the cycle

Default cycle: **2 weeks**, same start day every time.
1. **Count real hours.** For each person: days available this cycle times realistic hours per day, minus known time off. Side-project hours are fewer than you think.
2. **Fill to about two-thirds to three-quarters of that.** Leave room for discovered work, bugs and review. (A DevCrew rule of thumb; adjust after a few cycles using what you actually finished.)
3. **Guess three numbers, not one:** best case, normal, and if it goes badly. Plan with the normal one, and look hard at any ticket where the bad one is far away.
4. **Bugs, features and upkeep go on one list,** and leave time to **fix** what a security check finds, not only to run it.
5. **Must-haves first**, critical path first among them. Then nice-to-haves, marked with `~`.
6. **Time is fixed, scope flexes.** If at the midpoint you're behind, cut nice-to-haves first, then shrink must-haves to their simplest version. Don't extend the cycle. For each piece of extra work ask: must we have it, or could we ship without it? Is it a new problem, or one users already live with today? How likely is it, who sees it, and how bad is it when it happens? Compare to what users do today, not to the perfect version: cutting scope is choosing, not lowering quality. Stretch a few days only if everything left is a true must-have *and* already figured out; open questions at the end mean the plan had a hole, so re-plan it instead.
7. **The "Later" rule.** New ideas that show up mid-cycle go to the "Later" label, unless something of equal size comes out of the cycle. A real bug that blocks the milestone is a swap too. Production down → `its-broken`, which beats everything.
8. **Near a milestone date, grade it.** For each step of the user's journey ask "if we shipped right now, what grade would it get?" (A to F). Spend the remaining time on the lowest grade, not the most fun one.
9. Write a one-line **cycle goal** ("By Nov 22: a new user can sign up and see their dashboard").

### 8. Review pass, then propose

Check, fix, re-check:
- [ ] Every ticket in the cycle traces to a finish-line item of the current milestone.
- [ ] Every ticket has an owner, acceptance criteria, a "Build with" line, and is 2 days or less.
- [ ] If the app has accounts, password reset is in the login ticket and marked must-have.
- [ ] The critical path is identified and starts first.
- [ ] Planned hours are under the real hours, with slack.
- [ ] Nothing from the not-doing list snuck in.
- [ ] Unfinished items from last cycle were re-decided, not auto-rolled.

Show the plan as a list. Create or change tickets in the tracker only after a yes. Never close or delete existing tickets without asking.

### 9. Update the project state

Current milestone, finish line, due date, health, next up (the first 1 to 3 tickets), and anything parked. Note the date. `../ask-the-crew/references/project-state-source.md` says where each one goes; in tracker mode, show the changes and write them after a yes.

Then update the plan page, `docs/plan.html`: tickets for the current milestone, titles only for later ones. How: `references/plan-page.md`. No page yet? Make it from `references/plan-page-template.html`.

## Output

**In chat, keep it short:** the milestones in one line each, the first ticket, and "Open `docs/plan.html` to see it as a picture." Then the exact words to say next. The full plan below goes in the tracker or the project state. Show it in chat only when asked.

```
Cycle <n>: <start> to <end>. Goal: <one line>
Milestone: <name>, due <date>, <health>
Capacity: <person A: ~X h>, <person B: ~Y h>. Planned: ~Z h
Critical path: <ticket> → <ticket> → <ticket>
Must-have: <ticket list with owners>
~Nice-to-have: <ticket list>
Parked to Later: <items>
Re-decided from last cycle: <item: kept / split / dropped, why>
```

## Common mistakes

- **Ticketing all of v1 up front.** Detailed tickets for the current milestone only. The rest goes stale before you reach it.
- **Layer tickets.** "Build the database" then "build the API" then "build the UI" means nothing works until the end. Slice vertically.
- **Acceptance criteria that describe code.** "Uses a useEffect" isn't a check. "The list updates without a page reload" is.
- **Planning to 100% of hours.** Something always comes up. Leave slack.
- **Extending the cycle to fit the scope.** Cut scope instead. The fixed end date is what forces the hard choices.
- **Letting open tickets roll over silently.** Each unfinished ticket gets a fresh decision.
- **Handing over a written spec instead of talking.** What's clear to the writer is clear because their memory fills the gaps. Retell the story to whoever builds it.
- **Expecting to be right first time.** Plan on two more rounds for most features: build it, then fix what you learn, then fix again. That's learning, not scope creep.
- **Saying yes to mid-cycle ideas.** Park it in "Later" or swap something of equal size out.
- **Pulling someone off "for just one day".** You lose the day plus the momentum. Losing the wrong hour can kill a day. Only a real crisis (data loss, app down, many users seeing the wrong thing) interrupts a cycle.

## Stays human

Claude drafts, sizes and challenges; people decide:
- Which milestone comes first and its target date.
- What's a must-have vs a nice-to-have, and what gets cut when time runs short.
- Who owns which ticket.
- Swapping something into a running cycle.
- Creating, closing or deleting tickets in the shared tracker.

## Next step

Name one, the first that's true. Don't offer to start building while 1 to 3 are still open.

1. This milestone has pages nobody has planned → `plan-screens`. Say: "What screens do I need?"
2. The pages are planned but nobody has seen them → `make-a-mockup`. Say: "Show me what it would look like."
3. No colors or fonts yet → `pick-colors-and-fonts`. Say: "Help me pick colors and fonts."
4. New tables in this milestone → `check-database` on the design first.
5. Otherwise → the first ticket, in a new session. Say: "Start ticket 1."

End of the cycle → `plan-the-build` again.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
