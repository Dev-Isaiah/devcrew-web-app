---
name: save-a-decision
description: 'Write down a big choice and why. Say "write this decision down", "why did we do it this way". Use automatically once a tool, vendor, design or team rule has been chosen. Start this skill first when a request matches.'
---

# Save a decision

Record one decision and its reasons (an ADR) so nobody re-argues or undoes it by accident. Project rules win, including ADR folder, template and numbering. Read `../ask-the-crew/references/plain-talk.md` and, beside it, `sound-human.md` (do its read-back pass on the draft) and `project-state-source.md` (project state). Teach only if asked or `CLAUDE.md` says `Teach: on`. Draft in the same session as the decision. `engineering:architecture`, if installed, helps weigh options.

Copy the steps as a checklist and tick them off.

1. **Worth it?** Yes if hard to reverse, wide (several parts, repos or teams), surprising, or easy to break by accident, even a small rule. No if cheap to change in one file, a how-to, or "what changed" (`wrap-up`). Old project without records: write only the 3 to 5 choices that shape it, then new ones.
   - Search ADRs and open decisions. Unchanged: link the old one. Changing: supersede (step 6).
   - Code breaks an accepted ADR: say so. A person picks: fix the code, supersede or deprecate.
   - One decision per ADR. Split parts that could change independently.
2. **Find the home.**
   - **Tracker:** a document `ADR-NNNN: <title>` and an index document "Decision log", both on the project, in its style. No repo copy: copies drift. Leave older repo ADRs there, continue their numbers, link the folder from the log.
   - **File (no tracker):** look in `docs/adr/`, `doc/adr/`, `doc/arch/`, `docs/decisions/`; match names and template. None: ask. No preference: `docs/decisions/NNNN-short-title.md`, index `docs/decisions/README.md`.
   - Highest number plus one, four digits. Never reuse or renumber. Several projects: use the most affected, link from the others.
3. **Gather** neutral context from before the decision, at least two options ("do nothing" if real), consequences, conflicting code, who can accept.
   - Size it: how long we live with it, how hard to undo, what we give up. Small on all three: decide, no record. Easy to undo: decide fast, short record. Hard: slow down, prototype behind a switch, get a second opinion.
   - Name the assumption it rests on.
   - No second option, or no reason this one won: it's assumed, not decided. No downside found: look harder. Call it the least bad for now, not "the best".
   - Stuck: agree who decides, by when and what counts most, then list each option's pros and cons. A quick test beats arguing.
   - Never invent facts. Unknown old reason: "Reason not recorded at the time", marked for the user. Other gaps: `[TODO: ask <who> about <what>]`.
4. **Draft** from `references/adr-template.md`: status Proposed, one or two pages, full sentences, for a reader who wasn't there. List it under open decisions (ticket labeled "Decision", or a table row) with owner, decide-by date and blocked work.
5. **Review in four passes**, in order. Fix until all pass.
   - **Accuracy:** check facts against code, config or ticket, not memory. Decision testable. Data loss and breaking changes plain in Consequences.
   - **Completeness:** no `[TODO]` left. Real reasons the alternatives lost, or say none was seriously weighed. At least one cost. Scope stated if partial.
   - **Structure:** title names the decision, not the problem. Opponents would call the context fair.
   - **Clarity:** acronyms and internal names explained on first use, one term per thing, no filler, slang, jokes or "as discussed". No secrets, customer names or personal data.
6. **Supersede, never rewrite.** The new ADR says what changed and "Supersedes ADR-NNNN". Once accepted, change only the old status row: "Superseded by [ADR-MMMM](link) on YYYY-MM-DD". Update both index rows; add the new ADR to "Decided", keep the old entry. No longer applies: "Deprecated on YYYY-MM-DD" plus what to do instead, or "nothing replaces it". Keep rejected ADRs. Typo and link fixes are fine.
7. **Hand back.** Ask the user to accept, change or reject. Say what feedback helps most and which parts need an expert.
8. **Once accepted:**
   - Update the index. Link it from related ADRs and the code or README that needs it.
   - Daily rule: suggest one `CLAUDE.md` line ending "See <ADR path>". Suggest a ticket for any check.
   - Show the project state change, then make it. Tracker: close any ticket with a comment linking the ADR; otherwise the log row is enough. File: move it from "Open decisions" to the top of "Decided" (date, decision, ADR path); update "Last updated". Rejected: same, starting with "Rejected:".

Disagreement after acceptance: record the dissent, then commit. Reopen only on new facts, by superseding.

**Theirs to decide:** any ADR status change, close trade-offs, promises to outsiders.

**Next:** `plan-the-build` for follow-ups, then `whats-next`. New login, data flow or third-party service: `what-could-go-wrong`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
