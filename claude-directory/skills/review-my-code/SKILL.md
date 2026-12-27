---
name: review-my-code
description: 'Review a change like a careful senior developer. Say "review my code", "check what the AI wrote". Use automatically before merging any pull request, or after an AI writes a chunk of code. Start this skill first when a request matches.'
---

# Review my code

Project rules win. Skip what lint and formatter check (`set-code-rules`). First read `../ask-the-crew/references/plain-talk.md` and the project state. Copy the steps as a checklist and tick them off.

1. **Purpose.** Skip drafts, unless the author asks for an early "am I on the right track?" check. Read the ticket and PR description before the code. None, even for paired work? Ask for one (`wrap-up`).
   - Title: what changed, under 80 characters, starting `feat:`, `fix:`, `docs:`, `chore:` or `breaking:`.
   - Description: ticket link, why (enough for chore) and the fields in `references/pr-templates.md`. Breaking adds how tested, impact, dates, move-over steps. Paired adds skipped options and why, deploy order, flags. Keep it current.
2. **Size.** Aim for 200 changed lines, 30 minutes; over 400 is a warning, 500 the ceiling. Under 20 files, generated ones aside. Bigger: split by "done when" line, screen/logic, feature flag (merged off), pieces then joining, or tidy-up/feature. Too late? Ask where to start and what to skim. Next time: `plan-the-build`.
3. **Robots first.** Tests, lint, types and build must pass; if not, stop and show the real error. Also good: secrets scan, steady coverage. Secret in a PR: rotate the key; copies survive deletion. Same slip 3 times: add a lint rule.
4. **Review** in bursts of 25 to 45 minutes, never past 60:
   - Is it needed, and could any be deleted? Does all the ticket asks and only that, for the right customer and cache. No unagreed library or approach.
   - Handles bad input. Failures logged, never swallowed. Money, dates, time zones done the project's way.
   - Tests fail if new or changed behavior breaks; none deleted, skipped or loosened without a reason.
   - Current project patterns, nothing duplicated, no unexplained hacks. Unclear after two reads? Ask for a split or better name.
   - No queries in loops or open connections. Holds at 10x, or the limit is written. Can be undone alone.
   - New code: agreed design, every endpoint tested, owner in `CODEOWNERS`, runs in CI. Speed: before/after numbers. Bug fix: only the fix, plus a test that fails without it. Rollback: only that, quick review. Generated or project-wide: only what's specific to your code.
   - **AI-written:** ask "what could go?" first; it runs long. Read it like a stranger's. Every function, package and API exists. No missing value treated as "all" or "zero" (costliest mistake).
   - Paired: short review by a fresh reader, plus one more edge case.
5. **Route.** Login, permissions, user input, secrets, payments: `security-check`. Tables, migrations, saving data: `check-database`. Screens: `check-frontend-code`. AI calls: `guard-my-ai`.
6. **Comment** once, after reading it all. Verdict on top: Merge, Fix first (list must fixes) or Split it (say how).

Suggest another way only if clearer, faster or safer. Approve imperfect improvements. Off-topic or design debate: ticket or `save-a-decision`.

Each comment: label, file and line, what to change, why in one sentence (rule link or number), what done looks like. Say "we", ask, discuss the code, not the person. Labels:

- Block: must fix (wrong, unsafe, breaks the ticket), needs rework (talk first), align (breaks a project rule)
- should fix: blocks unless the author gives a good reason
- question: answer before merging
- Don't block: later (make a ticket), nitpick (avoid), praise

Same point twice, or comments piling up: talk, then write the outcome on the PR. Stuck: a third person; the clearest version wins. Big rework: fresh PR.

**Team:** first feedback within one working day, or say "seen it, will review by ...". Remind after 24 hours. One reviewer is usually enough; give a second a different job. Agree who reviews what, how fast. Anyone may approve, not one senior, if backed by tests, CI and easy rollback. Unfamiliar? Ask the author. Never approve unread; you own it.

**AI reviews (Claude too)** miss context and invent things: a person checks each finding and still reads the code. No blocking merges until about 90% right on your code. Before adding a tool, check if it trains on your code and the opt-out.

**Author:** not ready? Open a draft. After a break, review your own diff against step 4. Don't push mid-review. Fix or answer every comment; resolve only once both sides have had their say. Never self-approve, except a pre-planned emergency (`its-broken`). Solo: Claude reviews, then you after a break.

**Theirs to decide:** final merge; accepting a known risk (write it on the PR).

**Next:** re-review after fixes. Approved: merge, then `save-my-work` step 6.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
