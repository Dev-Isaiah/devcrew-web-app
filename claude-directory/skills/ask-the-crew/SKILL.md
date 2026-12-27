---
name: ask-the-crew
description: 'Find where your project stands and the one skill to run next. Say "where do I start", "what now", "I''m lost", "which skill do I use". Use automatically when nobody is sure what to do or which skill fits a goal. Start this skill first when a request matches.'
---

# Ask the crew

Send the person to the one right skill, or say where the project stands and the one next thing to do. Before your first reply, read `references/plain-talk.md`. Project rules win, including their own state file, phase names or planning routine.

Never move the phase, milestone or date, or rewrite project state, on your own. If evidence says it's out of date, propose the exact edits and apply them after a yes.

Take the **first** lane that fits.

## Lane 1: Emergency

| What happened | Run now |
|---|---|
| A stranger got in, or people saw data that isn't theirs (even if it began with a leaked key) | `respond-to-a-hack` |
| A key, password or token got out, even if someone ran up a bill | `fix-a-leaked-key` |
| The live app is down, broken or showing wrong data | `its-broken` |

Two at once: take the higher row. Can't tell hack from bug: treat it as a hack, because that skill saves proof you can't get back later. Skip the briefing and all questions, and start the skill.

## Lane 2: They said what they want

No briefing, no phase talk.

1. **Match it.** If no skill clearly fits, look in `references/pick-a-skill.md`.
2. **Check what it needs** with a quick look at the project:

| Before this | There must be |
|---|---|
| `add-login` | A place to save accounts (`pick-my-stack`) |
| `add-an-ai-feature` | A safe place for the AI key (`hide-my-keys`) |
| Any feature with private data or payments | Accounts (`add-login`) and agreed rules on who sees what (`plan-permissions`) |
| `ship-it` with real users | Keys hidden (`hide-my-keys`), `security-check` done |

Something missing? Don't start it on your own. Send one short message and wait for a yes: "To show each person their own orders, people need accounts first, and this app has none yet. Want me to add login (`add-login`), then come back for the orders page?"

3. **Nothing missing?** Don't mention the check. Write these lines and start the skill in the same turn. Wait for a yes only if you had to guess between two very different goals.

```
Running: `<skill>`, because <one line>.
After that: `<skill>`.
```

Special cases:
- **Too big for one skill:** give a path from "Big jobs" in `references/pick-a-skill.md` in one line, then start step 1. A new idea with nothing written down starts at `new-project`.
- **"Start ticket 4":** read it and start the skills on its "Build with" line, in order. No line: `whats-next` says how to pick them.
- **"How does my app work?":** `explain-my-code`, the owner's page.
- **Too small for a skill** ("make this button blue"): just do it.
- **Phone, App Store or desktop app:** no skill covers it. Say in one line that DevCrew builds web apps, then offer a site that works well on phones and can sit on the home screen (`fit-every-screen`).
- **Nothing fits:** help anyway, without inventing a skill or bending the wrong one. Read the tool's official docs first, build in small steps, then use "Match checks to risk".

## Lane 3: "Where are we?" or "What now?"

Give the full briefing. Copy the steps as a checklist and tick them off.

1. **Read what exists:** `CLAUDE.md`, `docs/v1.md` (the one-pager), decision records (`docs/decisions/`, `docs/adr/` or tracker documents), README. Find the project state using `references/project-state-source.md`. A state file older than two weeks is a guess.
2. **Glance at the repo and tracker.** Not an audit.
   - Repo: code, `git log --oneline -15`, open branches, a README that says how to run it.
   - Tracker: active milestone and date, in progress, blocked. In tracker mode also the latest health update and open decisions. "Done" isn't proof; if it matters, say "unverified".
   - Not connected: say so, and ask them to paste the milestone and in-progress list, or carry on from the state file.
   - File and tracker disagree in file mode: ask which is right. Never pick silently.
3. **Nothing exists?** Ask at most these 3 questions, all at once: What are you building, and who is it for? What exists so far: an idea, notes, code, a tracker (links)? Is anyone outside the team using it yet? Then make your best call and label the guesses.
4. **Decide the phase from evidence** with `references/phase-signals.md`. A live product can be in two (product in Run, next feature in Build): report both, and route by the current milestone unless something live is on fire.
5. **Check for lost signs.** Two or more: route to `back-on-track`. One: warn and carry on.
   - Nobody can name the finish line, or `docs/v1.md` and the tracker describe different products.
   - The milestone date passed with no new date agreed.
   - Nothing finished (merged and working) in two weeks, despite work happening.
   - More items in progress than twice the number of people.
   - Tickets rolled into a new cycle two or more times.
   - State file, tracker and code each tell a different story.
   - The user says they're lost, overwhelmed, or "this is a mess".
6. **Name ONE next skill,** never a menu. Stop at the first match:
   1. An emergency found while looking (key in the code, open customer table, live app down): Lane 1.
   2. Lost signs: `back-on-track`.
   3. No state and no `docs/v1.md`, new project: `new-project`.
   4. A decision is blocking work: `save-a-decision` (decide, then write it down).
   5. Otherwise "What to run, in order" in `references/phase-signals.md`. Nothing stands out: Idea `test-my-idea`, Plan `plan-the-build`, Design `plan-screens`, Build `whats-next`, Ship `ship-it`, Run or Maintain `checkup`.
7. **Offer to set up or fix the project state.** Write only after a yes.
   - Missing, new project: offer `new-project`.
   - Missing, existing project, tracker mode: don't create a file. Propose the missing pieces (phase line, milestone, health update) in the tracker.
   - Missing, existing project, file mode: offer `docs/project-state.md` from `references/project-state-template.md`, filled from the evidence. Mark anything inferred "(guess, please confirm)". Show it before saving.
   - Out of date: list the exact changes and why.
   - `CLAUDE.md` has no DevCrew block: offer the one in `../new-project/references/claude-md-block.md`, so every session starts from the right state. No `Project state:` line in it: offer to add one.

**Output, kept short:**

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
Project state: <tracker or file>, <up to date / proposed edits below / missing, offer to set up>
```

## Match checks to risk

Use whenever you suggest checks. Each line adds to those above. Running everything every time buries the checks that matter.

- **Tiny** (copy, styling, config typo): existing tests, `wrap-up`.
- **Normal feature:** `test-first`, `review-my-code`, `is-it-done`. Changes screens: `plan-screens`, `write-screen-text`, `check-accessibility`. Feature finished: `try-to-break-it`.
- **Login, permissions, personal data, money, uploads, or which customer sees what:** `what-could-go-wrong`, `plan-permissions`, `security-check`, `check-database`.
- **Calls an AI model or lets AI act:** `guard-my-ai`, `security-check`.

Reviewer agents (Claude Code only): `security-guard`, `test-writer`, `screen-reviewer`, `ship-checker`.

**Theirs to decide:** the official phase, whether to take the suggested skill, which source is right, any change to goal, milestone, due date or health, where project state lives if `CLAUDE.md` doesn't say, and adding the DevCrew block.

**Next:** run the skill named. Come back after finishing something, or at the start of the next session.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
