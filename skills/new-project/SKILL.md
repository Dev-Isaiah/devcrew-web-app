---
name: new-project
description: 'Set up a new project with a finish line. Say "start a new project", "kick this off", "we have no plan". Use automatically when starting a new app, or when a project has code but no plan.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager
---

# New project

> **In plain English:** Before a road trip you agree on the destination, how long you've got, who drives which leg, and you put the map where both of you can see it. This skill does that for a software project: it writes down what v1 is, when it counts as done, what you're NOT doing, and sets up the files and tracker so every later session starts from the same page.
>
> **Use it when:** day one of a new project, or a project that has code but no written plan.
> **You get:** `docs/v1.md`, a one-page picture of the plan (`docs/plan.html`), project state set up in your tracker (or `docs/project-state.md` if there's no tracker), a DevCrew block in `CLAUDE.md`, and a tracker that's set up and empty of noise.
> **Usually takes:** 1 to 2 hours, ideally with both people in the conversation.
> **Phase:** Plan

**Project rules win.** If the project already has a plan, a v1 doc, a decisions folder, a tracker setup or a `CLAUDE.md` with its own rules, keep and extend those instead of replacing them. Never overwrite an existing file; propose edits.

**Project state:** Read the project state first, if the project has one, and consider `ask-the-crew` or `back-on-track` instead. When done, this skill creates or updates it. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**This skill plans. It doesn't pick tools and it doesn't build.** Those are separate steps with their own skills. Don't write app code, don't choose a framework, database or host, and don't offer to start building when the plan is done. Any to-do list you show the user ends at the plan.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- A brand-new product or app.
- An existing project with code but no written finish line, no project state, or a tracker that's a junk drawer.
- Two people starting to build together for the first time.

Skip it when the project already has a v1 one-pager and project state; use `ask-the-crew` (or `back-on-track` if it's a mess). Not sure the idea is worth building yet? Run `test-my-idea` first.

## Workflow

Copy this checklist into the response and tick it off. Use `references/kickoff-checklist.md` for the detailed version.

```
Kickoff progress:
- [ ] 1 Check what already exists (never overwrite)
- [ ] 2 Kickoff questions: problem, who, today's workaround, appetite
- [ ] 3 Write docs/v1.md: finish line (5 to 8), not-doing list
- [ ] 4 Agree who owns what, and how Cowork and the CLI hand off
- [ ] 5 Leave the tools open (pick-my-stack does that next)
- [ ] 6 Set up the tracker: one project, one milestone, a "Later" bucket
- [ ] 7 Set up project state (tracker or file) and the decision records
- [ ] 8 Add the DevCrew block to CLAUDE.md
- [ ] 9 Repo basics: README, secrets out of git, how to run it
- [ ] 10 Make the plan page (docs/plan.html)
- [ ] 11 Review pass, then stop and hand off to pick-my-stack
```

### 1. Check what already exists

Look for `docs/`, `CLAUDE.md`, a README, any planning notes, a tracker project, existing code. List what you found. Reuse it. If there's an existing PR/FAQ or pitch (from `explain-my-idea`), pull the problem and customer from it rather than asking again.

### 2. Kickoff questions

**It's a website.** DevCrew builds web apps that work on phones and computers. If they asked for an iPhone, Android or desktop app, say that first in one line, and ask if a website works for them. If only a real app will do, tell them this plugin doesn't cover building it.

Ask a few at a time, in plain words. Both people should answer; differences are useful. When a question offers a list to pick from (such as "which of these should v1 have?"), always include "None of these". Why: without it, people pick something they don't want.
1. **What problem are we solving?** One real example of someone having it.
2. **Who exactly is it for?** A specific kind of person, not "everyone".
3. **What do they do today instead?** (a spreadsheet, a competitor, nothing)
4. **What's the appetite?** How many weeks is v1 worth, given real available hours? Two people with day jobs have fewer hours than they think. Count them.
5. **How will we know v1 worked?** One or two things you could observe after launch: something users do (they come back weekly) and, if it's a business, what it does for you (paying customers, hours saved). Name one main number and one guardrail (a number that must not get worse while you chase the main one, like "support emails don't double"). Results, not output: "launched" or "code complete" is not a result. Pick the number that matters, not the one that's easiest to count.
6. **How will people find it and start using it?** (a community they're in, a referral, a search). An app nobody hears about can't succeed, so name the first route now.
7. **Is a tracker the source of truth for where the project stands?** For example "we track everything in Linear". If yes, which project? If there's no tracker, DevCrew keeps a one-page state file in the repo instead. The answer sets where project state lives for good (the rule: `../ask-the-crew/references/project-state-source.md`), and step 8 records it in `CLAUDE.md`.

8. **How long will this live, and will whole companies share it?** A weekend tool and an app for years need different care. If several people from one company will use it together, say so now: adding teams later is painful.

If the answers to 1 to 3 are vague, stop and suggest `talk-to-users` or `test-my-idea` before going further.

**Map today first.** Write how the person does the job today as short steps left to right ("gets a request by email, then opens last month's spreadsheet, then..."), with the pains and the good parts under each step. Places with lots of pain and no idea yet are where to look. Can't write this map? Then you don't know your user well enough yet; go talk to some.

### 3. Write `docs/v1.md`

Use `references/v1-one-pager-template.md`. Rules:
- **Finish line: 5 to 8 items.** Each one a plain check a person could try ("A new user can sign up and see an empty dashboard"), not a feature name ("auth").
- **v1 is the smallest release that does its job for the people it's for.** They decide what is enough, not you. If a real user wouldn't choose to use it, it isn't viable yet.
- **v1 is still a guess.** Most features built make little difference, so name the riskiest guesses behind v1 in the one-pager and plan how you'll learn whether they hold (see `test-my-idea`).
- **Fewer than 5:** probably too vague. **More than 8:** too big for v1; move the extras to the not-doing list or "Later".
- **Fit the appetite.** If the finish line can't fit the appetite, cut items, don't stretch the time. Fixed time, flexible scope.
- **Not-doing list:** at least 3 items. The tempting ones (admin dashboard, phone app, dark mode, social login, payments) belong here unless they're the point of the product.
- **Rabbit holes:** note any part that's unknown or tricky enough to eat the whole budget, and how you'll avoid it.
- **Hard dates are rare promises.** If something truly must ship by a date (a launch event, a contract, tax day), don't guess the date. Spend a few days checking the risky part first (a quick throwaway prototype), then promise a date you will keep. Track it on its own, and say so the moment it slips, not on the day. If most of v1 has hard dates, it's a feature list with dates, not a plan.

**Where it's going, and how you'll choose.** Add two short parts to `docs/v1.md`:
- **Vision (2 to 3 sentences):** how the user's life is better in 3+ years if this works, told from their side. Not a feature list and not how you'll build it. Be stubborn on the vision, flexible on the details. Change it only for a bigger chance, never because it got hard.
- **One sentence for this release:** what v1 will do for whom ("v1 lets a shop owner close the month in an hour instead of a weekend"). If you can't say it in one sentence, the scope isn't settled.
- **3 to 5 principles:** the tie-breakers you'll use when two good things clash, such as "simple beats powerful" or "never trade the user's privacy for growth". Include one on *should we build it*: would we be fine if every email and chat about this feature were made public? Could someone misuse it to hurt others?

**Poke holes in it.** For each finish-line item ask: "How could we still fail even if this is met exactly as written?" Then show the one-pager to the most skeptical person you know, one-on-one, and ask what's missing. Three signs of a weak one: it holds everything anyone asked for, it uses buzzwords nobody can check, or it makes no clear choice, so nothing gets a no. Keep it alive: at each planning ask "Does this still match our goals? Is it helping us say no to things?" If it never helps you say no, it isn't doing its job.

### 4. Who owns what (two people)

Agree and write into `docs/v1.md`:
- **One owner per area.** For example: product decisions and screens (person A), data and backend (person B). Owner means "decides and is accountable", not "does all the work".
- **One owner per ticket.** A ticket with two owners has none.
- **Tie-breaks.** When you disagree, the area owner decides, and the other person's concern is written in the decision record. Big calls (stack, scope, dates) need both. Not voting, not "whoever is louder": lean on whoever knows the area best (tech calls to the one who builds it, screen calls to the one who designs it).
- **Stuck on a disagreement?** Run a quick, cheap test (a rough prototype, five users) instead of arguing. Then disagree and commit: once it's decided, both of you work to make it succeed, and you don't reopen it without new facts.
- **Three lists, once.** On one page write *mine*, *shared*, *yours*: who does what, who decides what. It catches the "I thought you were doing that" gaps before they cost a week. Look back at it when something falls through.
- **Promises are small contracts.** When one of you says "I'll have the login done Thursday", it counts: say what, who and when out loud, and if something changes, say so before Thursday and agree a new date. Quietly missing small promises is how trust between two people wears down.
- **Check-in rhythm.** A short sync at the start of each cycle (planning) and once mid-week (blockers). Async the rest.

**How Cowork and the CLI hand off: through tickets, not chats.**

```
Cowork (planning) → writes tickets in the tracker with acceptance criteria
   → Claude Code CLI (building) picks a ticket by its ID, builds it
   → is-it-done → wrap-up (closing comment on the ticket)
   → project state updated (in the tracker, or the state file) → Cowork reads it next time
```

- Anything decided in a chat gets written into a ticket, a decision record, or the project state before the chat ends. A chat is not a record; the next session can't see it.
- The CLI never invents scope. If a ticket is unclear, it asks or comments on the ticket, not a side chat.
- Both tools read the same place: the tracker (plus `docs/project-state.md` in file mode).

### 5. Leave the tools open

Don't choose them here, and don't suggest any in the plan. In the project state, add an open decision: "What do we build this with?", owner, blocking: yes. `pick-my-stack` answers it next: it checks current prices, compares options and saves the reason.

- **Did the user already name their tools?** Write down what they said as their choice. Don't add to it.
- **Does the project already have code?** Note what it uses today. Don't propose a change.

Why: a tool slipped into the plan looks decided, so nobody compares prices or checks whether it fits.

### 6. Set up the tracker

Propose the setup first, then create it after a yes (the tracker is shared, so ask before writing to it). With Linear (via the Linear MCP if connected):
- **One project** for v1, linked to `docs/v1.md`.
- **One active milestone**: the first slice of the finish line, with a due date. Later milestones can be named but stay rough.
- **A "Later" bucket**: a label (or status) called "Later" for parked ideas, kept out of every cycle.
- **Cycles** turned on, 2 weeks long (see `plan-the-build`).
- No other labels, views or workflows yet. Add them when a real need shows up.

No tracker connected? Write the same structure as a list and ask the user to create it, or keep it in the state file until they do.

### 7. Set up project state and the decision records

Use the answer to kickoff question 7. Where each piece goes is in `../ask-the-crew/references/project-state-source.md`.
- **Tracker mode:** don't create `docs/project-state.md`. Add a `Phase: Plan` line to the project's description, put the first milestone's finish line in the milestone's description as a checklist, and file the not-doing items worth keeping as "Later" tickets. Add the open tools decision from step 5. Create these after a yes, like the rest of the tracker setup.
- **File mode:** `docs/project-state.md` from `../ask-the-crew/references/project-state-template.md`. Phase: Plan. Fill the goal, first milestone, finish line, the open tools decision (step 5), and the not-doing items as parked ideas where useful.

### 8. Add the DevCrew block to `CLAUDE.md`

Paste `references/claude-md-block.md` into the project's `CLAUDE.md` (create the file if missing; add to it if it exists, never replace it). Fill in its `Project state:` line with the answer to kickoff question 7. This makes Claude Code read the project state from the right place every session and follow the close-out routine.

### 9. Repo basics

From `references/kickoff-checklist.md`: a README that says how to run the project, secrets kept out of git (`.env` in `.gitignore`), a main branch with pull requests, and a check command that runs the tests. Small now, painful to add later. `set-up-github` does the GitHub part.

**The day-one kit,** each as a small first ticket once the tools are picked: `.gitignore` before the first save, one command to run it and one to test it, one real test, putting it online by itself, separate practice and live copies, database changes kept as files, a backup, logs, and one alert when it's down.

### 10. Make the plan page

Copy `../plan-the-build/references/plan-page-template.html` to `docs/plan.html` and fill in its `PLAN` block: the name, one line, the 3 to 6 screens a person goes through, and the milestones by name. Leave the tickets out; `plan-the-build` adds them. Rules and wording: `../plan-the-build/references/plan-page.md`.

The path is a sketch, not a decision about screens. `plan-screens` settles those.

### 11. Review pass

Check, fix, re-check:
- [ ] Finish line has 5 to 8 items, each one something a person can try.
- [ ] Not-doing list has at least 3 items, and nothing on it also appears on the finish line.
- [ ] The finish line plausibly fits the appetite (if not, say so and propose cuts).
- [ ] Every area and every open decision has one owner and a date.
- [ ] `docs/v1.md`, the tracker and (in file mode) the state file describe the same milestone and date.
- [ ] The `Project state:` line in `CLAUDE.md` matches the kickoff answer, and in tracker mode no `docs/project-state.md` was created.
- [ ] `docs/plan.html` opens, and says the same milestones as `docs/v1.md`.
- [ ] `docs/v1.md` fits on about one page. Longer? Move detail to tickets or the decision records, don't delete it.
- [ ] The plan names no framework, database or host the user didn't choose themselves, and the tools are listed as an open decision.
- [ ] No app code was written.
- [ ] Nothing was overwritten without a yes.

## Output

Files created or updated: `docs/v1.md`, `CLAUDE.md` (block added, with its `Project state:` line), tracker project/milestone/"Later" label. In tracker mode, project state lives in the tracker; in file mode, also `docs/project-state.md`. End with a short summary, under about 12 lines: what v1 lets people do, how long it should take, the first milestone and date, and who owns what (skip that for one person). Don't paste the plan into the chat. Then close with the one next step, and stop:

```
The plan is ready. Open docs/plan.html to see it as a picture. Next, we pick what to build it with.
Say: "What should I build this with?"
```

Swap in the right line from "Next step" below if the tools are already chosen. Don't end with "want me to start building?".

## Common mistakes

- **A finish line made of feature names.** "Payments" can't be checked. "A customer can pay $10 with a test card and gets a receipt email" can.
- **Skipping the not-doing list.** Unwritten "no"s come back as "quick additions".
- **Estimating instead of setting an appetite.** Start from what it's worth, then shape the work to fit.
- **Ticketing the whole product on day one.** Only the first milestone gets detailed tickets. `plan-the-build` does the rest each cycle.
- **Decisions living in chat history.** If it isn't in a ticket, a decision record or the project state, it didn't happen.
- **Tool setup as procrastination.** Ten labels and four views before any code is busywork. One project, one milestone, one "Later" label.
- **Picking the tools here.** The plan says what and why. `pick-my-stack` says with what.
- **Rolling straight into code.** The plan is the end of this skill, even if the user says "looks good".
- **Vague goals.** "Fast" and "easy" can't be checked. Compare instead: "loads at least as fast as the spreadsheet they use now", "a new user finishes setup without help".
- **A vision that's really a feature list.** "It will have chat, reports and an AI helper" is a roadmap. "Shop owners close the month in an hour instead of a weekend" is a vision.

## Stays human

Claude asks, drafts and challenges; people decide:
- The problem, the customer, the appetite, and the v1 finish line.
- What goes on the not-doing list.
- Who owns which area, and how ties get broken.
- Any money spent on tools or services.
- Creating anything in the shared tracker (Claude proposes, a human says yes).

## Next step

Name one, the first that's true:

1. Tools not picked yet → `pick-my-stack`. Say: "What should I build this with?"
2. More than one kind of user → `plan-permissions`. Say: "Who can see what?"
3. Otherwise → `plan-the-build`, which turns the first milestone into tickets. Say: "Break this down into tickets."

If v1 touches login, payments or personal data, run `what-could-go-wrong` and `legal-check` before building.

**Staying in this chat?** This skill is finished once the plan is agreed. Treat each new message as a new request: check which skill fits and start it, even when the plan already seems to hold the answer. "What should I build this with?" starts `pick-my-stack`. "People need accounts" starts `add-login`, not a quick edit to the plan.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
