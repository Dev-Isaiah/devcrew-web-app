---
name: ask-the-crew
description: 'Find where your project stands and the one skill to run next. Say "where do I start", "what now", "I''m lost", "which skill do I use". Use automatically when nobody is sure what to do or which skill fits a goal.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager
---

# Ask the crew

> **In plain English:** This is the front desk. If you know what you want, it sends you straight to the right helper. If you don't, it looks at your project and tells you the one next thing to do. If something is on fire, it skips the chat and gets help first.
>
> **Use it when:** you know what you want but not which skill, you open a session, or you don't know what's next.
> **You get:** one skill to run and why. If you asked "where are we?", also a short briefing with up to 3 warnings.
> **Usually takes:** under a minute if you name a goal. 2 to 10 minutes for the full briefing.
> **Phase:** Anytime

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a different state file, phase names, a planning routine or a "how we work" guide, follow those and use this skill only to fill gaps.

**Project state:** For a full briefing, first work out where it lives, using `references/project-state-source.md` (the tracker if one is connected, otherwise a file), then read it. This skill does not move the phase or rewrite the project state on its own. If the evidence says it is out of date, propose the exact edits and apply them after a yes.

**How to talk:** open `references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Start here: which lane?

Read what the user said and take the **first** lane that fits.

### Lane 1: Emergency

| What happened | Run now |
|---|---|
| A stranger got in, or people saw data that isn't theirs (even if it started with a leaked key) | `respond-to-a-hack` |
| A key, password or token got out, even if someone ran up a bill with it | `fix-a-leaked-key` |
| The live app is down, broken or showing wrong data | `its-broken` |

Two at once? Take the higher row. Can't tell if it's a hack or a bug? Treat it as a hack. Why: that skill saves the proof before you fix things, and you can't get the proof back later. Skip the briefing and all questions. Start the skill.

### Lane 2: They told you what they want

"Add login." "My page is slow." "I want a booking form." Then:

1. **Match it.** If one skill clearly fits, take it. If not, look it up in `references/pick-a-skill.md`, which lists every skill by goal.
2. **Check what it needs first**, with a quick look at the project:

| Before this | There must be |
|---|---|
| `add-login` | A place to save accounts (`pick-my-stack`) |
| `add-an-ai-feature` | A safe place for the AI key (`hide-my-keys`) |
| Any feature with private data or payments | Accounts (`add-login`) and agreed rules on who sees what (`plan-permissions`) |
| `ship-it` with real users | Keys hidden (`hide-my-keys`), `security-check` done |

**Something missing? Stop and ask. Don't start it on your own.** One short message, then wait for a yes:

> To show each person their own orders, people need accounts first, and this app has none yet. Want me to add login (`add-login`), then come back for the orders page?

Why: they asked for one thing and would get another. Nothing missing? Don't mention the check, just go on.

3. **Nothing missing? Say it, then go.** Write these lines, then start the skill in the same turn. They asked for the work, so don't wait for a yes, unless you had to guess between two very different goals. No briefing, no phase talk.

```
Running: `<skill>`, because <one line>.
After that: `<skill>`.
```

- **Too big for one skill** ("build me an app like Uber")? Use a path from "Big jobs, step by step" in `references/pick-a-skill.md`. Tell them the whole path in one line, then start step 1. A new idea with nothing written down starts at `new-project`.
- **"Start ticket 4"?** Read that ticket and start the skills on its "Build with" line, in order. No line? `whats-next` says how to pick them.
- **"How does my app work?"** → `explain-my-code`, the owner's page.
- **Too small for a skill** ("make this button blue")? Just do it.
- **A phone, App Store or desktop app?** DevCrew builds web apps. Say that in one line. Then offer the web way: a site that works well on phones and can sit on the home screen (`fit-every-screen`). Don't pretend a skill covers the rest.
- **Nothing fits?** Help anyway, without naming a skill that isn't there. Read the official docs of the tool involved first, build it in small steps, then run the checks from "Match checks to risk" below. Don't bend the wrong skill to fit.

### Lane 3: "Where are we?" or "What now?"

Do the full briefing below.

## Workflow (full briefing)

Copy this checklist into the response and tick it off:

```
Where-are-we progress:
- [ ] 1 Read what exists (project state, CLAUDE.md, v1 one-pager, decisions)
- [ ] 2 Glance at the repo and the tracker
- [ ] 3 If nothing exists, ask at most 3 questions
- [ ] 4 Decide the phase from evidence
- [ ] 5 Check for "lost" signs (route to back-on-track if found)
- [ ] 6 Name the ONE next skill, why, and what comes after
- [ ] 7 Offer to set up or fix the project state and the CLAUDE.md block
```

### 1. Read what exists

Read, if present: the project's `CLAUDE.md` (it may name where project state lives), `docs/v1.md` (the one-pager), decision records (`docs/decisions/` or `docs/adr/`, or the tracker's documents in tracker mode), and the README. Then work out the mode with `references/project-state-source.md`. In file mode, read the state file and note the date it was last updated. A state file older than two weeks is a guess, not a fact.

### 2. Glance at the repo and the tracker

Keep it quick. This is a glance, not an audit.
- **Repo:** recent commits (`git log --oneline -15`), open branches, whether there is a README that says how to run it. Is there code at all?
- **Tracker:** if a tracker tool is connected (for example the Linear MCP: list projects, milestones, cycles and in-progress issues), read the active milestone, its date, what is in progress, and what is blocked. In tracker mode this *is* the project state, so also read the latest health update and the open decisions.
- **No tracker connected:** say so and ask the user to paste the current milestone and in-progress list, or carry on from the state file alone.

In file mode, if the state file and the tracker disagree (different milestone, different date, "done" in one and open in the other), say so plainly and ask which one is right. Don't pick one silently.

### 3. If nothing exists, ask at most 3 questions

Plain questions, all at once, so the user answers in one go:
1. What are you building, and who is it for? (one sentence is fine)
2. What exists so far: an idea only, some notes, code, a tracker? (links if any)
3. Is anyone outside the team using it yet?

Don't ask more. Make your best call from the answers, and say which parts are guesses.

### 4. Decide the phase

Use `references/phase-signals.md`. Short version:

| Phase | You are here when... |
|---|---|
| Idea | Still asking "should we build this, and for whom?" No agreed v1 finish line. |
| Plan | v1 is agreed (or nearly) but there are no milestones, no tickets with "how we'll know it works" checks, or no stack decision. |
| Design | Tickets exist, but the next ones need new screens or new database tables that nobody has sketched. |
| Build | A milestone is active, tickets are moving, code is merging. No real users yet, or a new feature for a live product. |
| Ship | The milestone's finish line is nearly met and a release to real users is next. |
| Run | Real people use it. Support requests, bugs from users, incidents. |
| Maintain | Stable and live. Work is upkeep: updates, tech debt, monthly checkup. |

A live product can be in two phases at once (the product is in Run, the next feature is in Build). Report both. Route by the current milestone, unless something in Run is on fire.

### 5. Check for "lost" signs

Route to `back-on-track` instead of a normal next step if **two or more** are true:
- Nobody can say what the finish line is, or `docs/v1.md` and the tracker describe different products.
- The milestone date has passed and no new date was agreed.
- Nothing has been finished (merged and working) in the last two weeks, though work was happening.
- More items are in progress than twice the number of people.
- Tickets have rolled over into a new cycle two or more times.
- The state file, tracker and code each tell a different story.
- The user says they are lost, overwhelmed, or "this is a mess".

One sign alone: mention it as a warning and carry on.

### 6. Name the ONE next skill

Pick one. Not a menu. Walk these in order and stop at the first match:

1. **You found an emergency while looking** (a key in the code, an open customer table, the live app down) → Lane 1.
2. **Lost signs (step 5)** → `back-on-track`.
3. **No project state and no v1 one-pager on a new project** → `new-project`.
4. **A decision is blocking work** → `save-a-decision` (decide it, then write it down).
5. **Otherwise, by phase.** Open "What to run, in order" in `references/phase-signals.md`, find the phase, and walk down its list. The first line that's true and not done yet is the answer.

| Phase | If nothing on the list stands out |
|---|---|
| Idea | `test-my-idea` |
| Plan | `plan-the-build` |
| Design | `plan-screens` |
| Build | `whats-next` |
| Ship | `ship-it` |
| Run | `checkup` |
| Maintain | `checkup` |


### 7. Offer to set up or fix the project state

- **No project state, new project:** offer `new-project`, which sets it up (in the tracker, or as a file) with the v1 one-pager.
- **No project state, existing project, tracker mode:** don't create a file. Propose the missing pieces in the tracker (phase line, milestone, health update) using the table in `references/project-state-source.md`. Write them after a yes.
- **No project state, existing project, file mode:** offer to create `docs/project-state.md` directly from `references/project-state-template.md`. Fill it from the evidence in steps 1 and 2. Mark anything you inferred with "(guess, please confirm)". Show it before saving.
- **Project state out of date:** list the exact changes and why. Apply after a yes.
- **CLAUDE.md has no DevCrew block:** offer to add the block from `../new-project/references/claude-md-block.md`, so every future session starts by reading the project state from the right place. If the block is there but has no `Project state:` line, offer to add that one line.

## Output (full briefing)

Keep it short. This shape:

```
Where we are
- Phase: Build (product not live yet)
- Goal: <one line from the project state>
- Milestone: "<name>", due <date>, <On track / At risk / Off track>, because <one line>
- Last done: <1 to 2 items>
- Next up: <1 to 2 items>

Run next: `<skill>`, because <one line tied to the evidence>.
After that: `<skill>` when <trigger>.

Heads-up (max 3): <contradiction or warning, with the fix you suggest>
Project state: <tracker or file> · <up to date / proposed edits below / missing, offer to set up>
```

The full list of skills, by goal, is in `references/pick-a-skill.md`. Reviewer agents (Claude Code only): `security-guard`, `test-writer`, `screen-reviewer`, `ship-checker`.

## Match checks to risk

Use this whenever you suggest which checks a change needs:

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `review-my-code`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens; `try-to-break-it` once the feature is finished |
| Touches login, permissions, personal data, money, uploads, or which customer sees what | + `what-could-go-wrong`, `plan-permissions`, `security-check`, `check-database` |
| Calls an AI model or lets AI take actions | + `guard-my-ai`, `security-check` |

Running every skill on every change is itself a problem: it buries the important checks.

## Common mistakes

- **Giving a briefing to someone who asked for a thing.** They said "add login". Point at `add-login` and go.
- **Giving a menu.** Five options means no answer. Name one skill and one reason.
- **Trusting the project state blindly.** It is only as good as its last update. Check the date, and in file mode glance at the tracker.
- **Trusting tickets blindly.** "Done" in the tracker doesn't prove it works. If it matters, say "unverified".
- **Turning a glance into an audit.** This skill orients. A deep look is `back-on-track`'s job.
- **Changing the plan quietly.** Never move the phase, the milestone or its date without a human saying yes.
- **Asking ten questions.** Three at most when nothing exists. Then make a call and label the guesses.

## Stays human

Claude reads, sums up and recommends; people decide:
- Which phase the project is "officially" in, and whether to accept the suggested next skill.
- Which source is right when the state file and the tracker disagree.
- Any change to the goal, milestone, due date or health in the project state.
- Where project state lives (tracker or file), when `CLAUDE.md` doesn't already say.
- Whether to add the DevCrew block to `CLAUDE.md`.

## Next step

Run the one skill named in the briefing. Come back to `ask-the-crew` whenever you finish something and aren't sure what follows, or at the start of the next session.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
