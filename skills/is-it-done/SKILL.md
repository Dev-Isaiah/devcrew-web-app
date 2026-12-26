---
name: is-it-done
description: 'Check with proof that work is ready or finished. Say "is this done", "can I close this", "ready to merge". Use automatically before starting a ticket, or before closing a ticket or merging a pull request.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: project-manager, qa-testing
---

# Is it done?

> **In plain English:** A yes/no gate at both ends of a ticket: Ready before work starts, Done before it closes. Every "yes" needs proof. Think of a pilot's pre-flight and post-landing checklist: short, boring, and it catches the thing everyone assumed someone else checked.
>
> **Use it when:** you're about to start a ticket, close one, merge a PR, or call a milestone finished.
> **You get:** a table of checks marked pass, fail, N/A or needs a human, with evidence, and a verdict.
> **Usually takes:** 5 to 15 minutes for a ticket, 30 to 60 for a milestone
> **Phase:** Build, Ship

**Project rules win.** If the project has its own Definition of Ready or Done (in `CLAUDE.md`, `docs/`, the pull request template, `CONTRIBUTING.md` or project skills), use it and skip the default. Project Definitions override `references/definition-of-ready-and-done.md` line by line. The default only fills gaps the project leaves open.

**Project state:** Read the project state first, if the project has one. When done, update it: after a ticket closes, update "Last done" and "Next up". Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- **Ready gate:** before a ticket moves to "in progress".
- **Done gate:** before a ticket closes or a pull request merges.
- **Milestone gate:** before a milestone or release is marked complete. At the **start** of a milestone, check that its exit criteria exist (see the reference). A milestone with no written exit criteria has nothing to gate against.

Skip it for spikes (quick experiments) and throwaway prototypes, but say so in the ticket.

## Workflow

Copy this checklist into the response and tick it off:

```
DoR / DoD progress:
- [ ] 1 Find the project's Definitions (else use the default reference)
- [ ] 2 Choose the gate: Ready, Done or Milestone
- [ ] 3 Gather evidence (ticket, diff, CI, preview, tests, docs, who verified)
- [ ] 4 Mark every line pass / fail / N/A / needs a human, with evidence
- [ ] 5 Fix what can be fixed, then re-check
- [ ] 6 Give the verdict and the list of what's missing
- [ ] 7 After the ticket closes: update Last done and Next up in the project state
```

### 1. Find the Definitions

Search the project first: `CLAUDE.md`, `docs/` (for example `docs/definition-of-done.md`), `.github/pull_request_template.md`, `CONTRIBUTING.md`, project skills. For a milestone, also find its exit criteria (milestone description, planning doc). If found, use them. If not, use `references/definition-of-ready-and-done.md` and say you're using the DevCrew default.

### 2. Choose the gate

| Gate | Question | Moves the ticket to |
|---|---|---|
| Ready | Can someone start this without guessing, and will we be able to tell when it's done? | In progress |
| Done | Would we be comfortable if a customer used this today? | Closed / merged |
| Milestone | Does the project meet the exit criteria written at the start, is every piece really done, and has the owner signed off? | Milestone complete |

### 3. Gather evidence

- The ticket: title, acceptance criteria, links, blockers.
- The change: diff (the lines added and removed) or pull request, files touched.
- CI status (for example GitHub Actions checks on the pull request).
- Tests added or changed, and whether they cover the risky logic.
- The preview or staging URL.
- Docs and decision records touched.
- The closing comment draft, if one exists (see `wrap-up`).
- **Who verified it.** For a bug fix: did the person who reported it (or a tester) confirm the fix, not only the person who wrote it?
- **Which checks the change size needs.** Use the table below and confirm those checks actually ran.
- For a milestone: the list of open bugs with their triage state, and what changed since the last full test run.

Read the real thing. Don't tick a line from memory or from what the ticket says will happen.

**Match checks to risk.** The Done gate should confirm the checks for the change's size were run:

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

Running every skill on every change is itself a problem: it buries the important checks.

### 4. Mark every line

| Mark | Needs |
|---|---|
| Pass | Evidence: a link, a file path, a command result or a CI check name |
| Fail | What's missing, in one line |
| N/A | A reason ("no database in this repo") |
| Needs a human | Something Claude can't observe, such as a person clicking through the preview |

Rules for marking:
- "Mostly" is fail.
- A line with no evidence is fail.
- "Fixed, waiting for someone to confirm" is fail. A fix that nobody but its author has checked may not fix the real problem.
- "90% done" is not a status. The last part of any piece of work is usually the slowest, so percent complete says little about time left.

**Readable, only for the code this ticket changed:** could another person read it and say what it does (`../set-code-rules/references/readable-code.md`)? If not, fix the name or split the piece now. Bigger messes go on the "Later" list; they don't hold up this ticket.

**It's live? Look once, the same day.** Do the thing yourself on the live site and check that what you wanted to happen shows up in the numbers or logs. "Deployed" is not the same as "did what I meant".

For acceptance criteria, check that the change works for the user scenario the ticket describes, not only that each line item was ticked. Work can meet the letter of the ticket and still miss what the user needed.

For the closing comment line, check it has a short plain-English "How this works" section (where the code starts, what it does, where data lives, one thing not to break). Without it, the developer can't maintain code Claude wrote.

### 5. Fix, then re-check

Fix what is in reach and safe: write the missing closing comment draft, add the docs line, point out the missing test. Then re-run the whole gate, not just the fixed line. Repeat until every line is pass, N/A or needs a human.

Never make a line pass by weakening it. Don't delete or loosen a test, skip a CI check, or mark a real item N/A to get to green (see `test-first`).

**When a milestone can't pass in time,** there are three honest options, and a human picks one:
1. Move the date.
2. Cut or defer the unfinished items to a named later milestone.
3. Accept a known gap as a recorded exception (who approved, why, and the follow-up ticket).

Decide against the exit criteria written at the start. Don't invent easier criteria under deadline pressure. Don't treat "everyone works late" as free: it makes the next milestone start behind.

### 6. Verdict

```markdown
**Gate:** Done · **Definitions used:** project (docs/definition-of-done.md) / DevCrew default
**Verdict:** Not done (2 fails, 1 needs a human)

| # | Check | Result | Evidence or what's missing |
|---|---|---|---|
| 1 | CI green | Pass | "build" and "test" checks green on PR #52 |
| 4 | New table access rules tested | Fail | Table `invoices` added; no test that user A can't read user B's rows |
| 7 | Preview checked | Needs a human | Preview URL: <link> |
| 15 | Fix verified by someone else | Fail | Marked fixed by author; reporter hasn't confirmed |

**To close this:** <ordered list of what's missing>
```

### 7. Update the project state

Once a ticket passes the Done gate and is actually closed, update the project state (`../ask-the-crew/references/project-state-source.md` says where each piece goes):
- **Last done:** add a line at the top: the date, one plain line on what it delivered, and the ticket link. Keep only the last 3 to 5 items. "Finished" there means merged and checked, which is what this gate proves.
- **Next up:** the next 1 to 3 tickets, in order, each with an owner, matching the tracker (or `whats-next`). If unclear, ask.
- **Last updated:** today's date (file mode only; a tracker records this itself).

- **The owner's pages,** if the project has them: `docs/plan.html` and `docs/how-my-app-works.md` (`wrap-up` step 9 says how).

When a milestone passes its gate, tick its "Finish line" checks in the project state. Moving to the next milestone needs a human yes: propose the change, don't make it alone. Show the user the changed lines. Don't update the project state for a ticket that failed the gate.

## Output

Use `references/definition-of-ready-and-done.md` as the default checklist. If the project has no Definitions yet, offer to save a copy into the repo (for example `docs/definition-of-ready-and-done.md`) so the team can adapt it.

In chat, say the verdict first in plain words: "Finished" or "Not finished: 2 things left", then name them. The table goes below for anyone who wants it.

## Common mistakes

- **Built part of it, said "done".** Compare with every acceptance criterion. If the booking page works but the 3-booking limit doesn't exist, the verdict is "not finished", and the missing part is named.
- **CI green equals done.** CI proves the code builds and tests pass. It doesn't prove the right thing was built or that a person tried it.
- **"Fixed" equals done.** Until someone other than the author confirms it, a fix may be hiding the real problem.
- **N/A without a reason.** It hides skipped work.
- **Ticking from the ticket description.** The ticket says what was planned, not what happened.
- **Lowering the bar to close on time.** If a line must be skipped, that's an exception a human approves and records.
- **Writing the exit criteria at the end.** Criteria invented at the finish line get bent to fit what was built. Write them when the milestone starts.
- **Re-testing only the last fix.** A small late change can break something far away. After any change to a release candidate, run the full check again.
- **A Definition nobody updates.** When a bug slips through, add the check that would have caught it.
- **Closing the ticket but not the loop.** If "Last done" and "Next up" aren't updated, the next session starts from stale information.

## Stays human

Claude gathers evidence and marks lines; people decide:
- Clicking through the preview or staging site, and confirming a fix they reported.
- Approving an exception (closing with a failed line), and recording why.
- Moving a date or cutting scope when a milestone can't pass.
- Which problems found in a release candidate are serious enough to need a new one.
- Changing the Definitions or a milestone's exit criteria.
- The final merge, close and milestone sign-off.

## Next step

Ready gate passed → start building, with `test-first` for normal or sensitive work. Done gate passed → merge, then `ship-it` if it goes live, then `whats-next`. Milestone passed → `plan-the-build` for the next one.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
