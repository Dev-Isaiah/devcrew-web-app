---
name: save-a-decision
description: 'Write down a big choice and why. Say "write this decision down", "why did we do it this way". Use automatically once a tool, vendor, design or team rule has been chosen.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: software-architect
  level: intermediate
---

# Save a decision

> **In plain English:** Write down each important decision once, with its reasons, so nobody has to re-argue it or guess whether a rule was on purpose. Think of a ship's log: nobody reads it on a calm day, but when something goes wrong it is the only thing that says why the captain turned left.
>
> **Use it when:** you pick a technology or design, or settle a rule that someone could undo by accident.
> **You get:** a one or two page decision record (ADR) in the tracker's documents (or the project's decision folder if there's no tracker), an index row, and the project state updated.
> **Usually takes:** 15 to 30 minutes
> **Phase:** Plan, Anytime

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills set an ADR folder, template, numbering scheme or decision log, use those and follow their existing ADRs' style instead of this skill's defaults.

**Project state:** Read the project state first, if the project has one. When done, update it: once the ADR is accepted, move the decision from open decisions to decided, with a link to the ADR. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

If the `engineering:architecture` skill is also installed, it can help weigh the options in depth. This skill focuses on writing the record well.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

Write an ADR when a decision is any of these:

- **Hard to reverse:** a database, framework, hosting platform, data format, auth provider (the service that handles login).
- **Wide:** it affects more than one part of the system, repo or team.
- **Surprising:** a new developer would ask "why is it like this?"
- **Easy to break by accident:** a rule someone could reasonably undo without knowing it mattered (for example "all money is whole cents").

Skip it for choices that are cheap to change and affect one file (a variable name, a helper's location). Skip it for "how to do a task" (that is a how-to guide). Skip it for "what changed" (that is a pull request, see the `wrap-up` skill).

**An old project with no records?** Don't try to catch up on everything. Write the three to five main choices that shape it (stack, hosting, how customers' data is kept apart, how people pay), then record new ones as they come.

## Workflow

Copy this checklist into the response and tick it off:

```
ADR progress:
- [ ] 1 Worth an ADR? (and no existing ADR already covers it)
- [ ] 2 Find the convention: tracker documents or folder, numbering, template, index
- [ ] 3 Gather: context, at least two real options, the decision, who decides
- [ ] 4 Draft with references/adr-template.md (status: Proposed); list it under open decisions in the project state
- [ ] 5 Review in four passes (accuracy, completeness, structure, clarity): check, fix, re-check
- [ ] 6 Supersede any older ADR it replaces (dated, linked); update the index
- [ ] 7 Hand back for acceptance, saying what feedback is wanted
- [ ] 8 Once accepted: move it from open decisions to decided in the project state, with the ADR link
```

### 1. Worth an ADR?

Apply the four tests above. Search existing ADRs for the same topic first.
- If one exists and the decision is unchanged, link to it instead of writing a new one.
- If the decision is changing, go on. The new ADR will supersede the old one (step 6).

Also check the open decisions in the project state. The decision may already be listed there, waiting for a record.

While searching, check whether the Accepted ADRs in this area still match the code. An ADR the code quietly stopped following is worse than none, because it misleads. If one no longer matches, say so: either the code is wrong, or the ADR needs superseding or deprecating (a person decides which).

**One decision per ADR.** If the draft has two "We will..." statements that could change independently, split it into two ADRs.

### 2. Find the convention

Decision records live with the project state (`../ask-the-crew/references/project-state-source.md`):

- **Tracker mode** (a tracker is the source of project state): each ADR is a document in the tracker. With Linear, that's a Linear document on the project, titled `ADR-NNNN: <title>`, and the index is one Linear document on the same project called "Decision log". Match the style of the project's existing decision documents. Don't also write a copy into the repo: two copies drift apart, and nobody knows which one is current. If the repo already has older ADRs in a folder, leave them there, continue their numbering in the tracker, and link the old folder from the Decision log.
- **File mode** (no tracker, the fallback): files in the repo, found as below.

1. File mode: look for an existing folder: `docs/adr/`, `doc/adr/`, `doc/arch/`, `docs/decisions/` are all common. Match its file names and template.
2. File mode: if none exists, ask the user where decisions should live. If they have no preference, use `docs/decisions/NNNN-short-title-with-dashes.md` and create an index file `docs/decisions/README.md`.
3. **Numbering (both modes):** take the highest existing number and add one. Pad to four digits (`0007`). Numbers are never reused or renumbered, even when an ADR is rejected or superseded.
4. Put the ADR in the repo (file mode) or on the tracker project (tracker mode) the decision mostly affects. For a decision that spans several, pick one home and link to it from the others.

### 3. Gather the facts

Ask the user (or read the code, tickets and chat) for:

| Part | Question to answer |
|---|---|
| Context | What problem forced a choice? What forces pull in different directions (technical, cost, people, deadlines, legal)? Describe it neutrally, as it was before deciding. |
| Options | What else was seriously considered? At least two, including "do nothing" when that is a real option. |
| Decision | What exactly will we do? Start with "We will...". Make it specific enough that someone could check the code against it. |
| Consequences | What gets easier, what gets harder, what must we now always do, what existing code conflicts with it? |
| Deciders | Who has the authority to accept it? |

**Easy or hard to undo?** Mark every decision as one or the other in the record.
- **Easy to undo** (a library inside one feature, a folder layout): decide quickly; a short record is enough.
- **Hard to undo** (database, hosting, login provider, splitting into services, a public API shape): slow down. Try a small prototype first, behind a switch if possible, and get a second opinion.

**Two or three minutes to undo? Just decide.** Three questions size it: how long will we live with this, how hard is it to undo, and what do we give up? Small on all three needs no record.

**Name what it stands on.** Every decision rests on an assumption ("under 1,000 customers", "we sell only in the US"). Write it in one line and mark it. When it stops being true, reopen the decision; until then, leave it alone.

**Can't name a second option,** or can't say why this one won? Then it hasn't been decided yet, only assumed. Go back and look.

**People keep arguing?** Usually a rule is missing, not a fact. Agree first on who decides, by when, and what counts most, then compare one option at a time: plus, minus, interesting.

**No perfect option.** Every option has costs. Write the choice as the least bad set of trade-offs for this project now, not "the best". If an option seems to have no downside, look harder: you haven't found it yet. The reasons matter more than the choice, because they tell a future reader when to revisit it.

Don't invent missing facts.
- If a reason is unknown (common when backfilling, meaning writing up an old rule after the fact), write "Reason not recorded at the time" and mark it for the user to fill.
- For any other gap, leave a visible `[TODO: ask <who> about <what>]` and keep drafting. Step 5 makes sure none are left.

### 4. Draft

**Write for the reader who was not there.** Usually that is a new developer, a reviewer months later, or someone who landed on this file from a search and has read nothing else. The people in the decision know things the reader does not (the "curse of knowledge": once you know something, it's hard to remember not knowing it). So spell out acronyms and internal names on first use, link the ticket or doc that holds background, and never rely on "as discussed".

Use `references/adr-template.md`. Keep it to one or two pages. Full sentences, active voice, plain words. New ADRs start with status **Proposed**.

While it is Proposed, make sure the decision is listed under open decisions in the project state: a ticket labeled "Decision" in tracker mode, a row in the "Open decisions" table in file mode. Each one needs an owner (who decides) and a decide-by date, and says whether work is blocked on it.

Put the answer where a skimmer sees it. Readers scan the title and first lines and read little else. The title names the decision, and the one-line summary at the top of the template says "We will..." before the context explains why.

Statuses:

| Status | Meaning |
|---|---|
| Proposed | Drafted, not yet agreed |
| Accepted | Agreed; the code should follow it |
| Rejected | Considered and turned down (kept so nobody re-proposes it blind) |
| Deprecated | No longer applies, and nothing replaced it |
| Superseded by ADR-NNNN | Replaced by a newer decision |

### 5. Review pass

Review in separate passes, in this order. Trying to check everything at once misses things. Fix and re-check until all pass.

**Pass 1, accuracy.**
- [ ] Every fact matches the code, config or ticket (names of tables, services, fields, versions). Check, don't recall.
- [ ] The decision is testable: you could point at code that follows or breaks it.
- [ ] Any risk of data loss or a breaking change is stated plainly in Consequences.

**Pass 2, completeness.**
- [ ] No `[TODO]` left, except "Reason not recorded" items marked for the user.
- [ ] At least two alternatives, each with a real reason it lost (not a straw man).
- [ ] Consequences include at least one cost or downside. A decision with no downside wasn't a real choice.
- [ ] Scope is stated if it only applies to part of the system or a version ("applies to the quotes API only").

**Pass 3, structure.**
- [ ] The title is a short noun phrase naming the decision ("Store money as integer cents"), not the problem.
- [ ] Template sections in order; one decision only.
- [ ] Context describes forces, not the answer. Someone who disagrees would still call it fair.
- [ ] Related ADRs, tickets and docs are linked, and those links work.

**Pass 4, clarity.**
- [ ] A reader who was not in the discussion could follow it: acronyms and internal names explained on first use.
- [ ] One term per thing (not "customer" in one paragraph and "account" in the next for the same idea).
- [ ] No idioms, slang or jokes that a non-native reader could misread. Cut words that add nothing.
- [ ] No secrets, customer names or personal data.

### 6. Supersede, never rewrite

When a decision changes:

1. Write a **new** ADR with the next number. Its context explains what changed since the old one.
2. In the new ADR: "Supersedes ADR-NNNN".
3. In the old ADR, change only the status row to "Superseded by [ADR-MMMM](link) on YYYY-MM-DD". The date and a working link tell a reader who lands there from a search what replaced it and when, without reading anything else. Leave the rest as it was.
4. Update the index so both rows show the right status.
5. In the project state, add the new ADR to "Decided" (in tracker mode, a new row in the Decision log). Keep the old entry: it is history too.

The same goes for **Deprecated**: status row "Deprecated on YYYY-MM-DD", plus one line saying what to do instead (or "nothing replaces it").

Fixing a typo or a broken link in an old ADR is fine. Changing what it decided is not: that erases the history of why things were once different.

### 7. Hand back

Show the draft and ask the user to accept, change or reject it. Say what kind of feedback would help most (for example "check the alternatives are fair" or "is the cost section right?"). Name any part that needs an expert's check (a vendor limit, a legal point, a part of the system you know less well). A vague "looks good?" gets a vague answer.

### 8. Once accepted

- Add a row to the index (number, title, status, date). The index is how people find ADRs. Once it passes about 20 rows, add an "Area" column (for example billing, auth, data) so readers can scan by topic.
- Link to the ADR from where people will actually be when they need it: the code comment or README section for the rule, and any related ADR.
- If it is a rule Claude or developers must follow every day, suggest a one-line rule in the project's `CLAUDE.md` that links to the ADR, for example "Money is integer cents. See docs/decisions/0001-store-money-as-integer-cents.md". The story stays in the ADR; `CLAUDE.md` gets only the rule.
- If the decision needs a check (a test, a lint rule, a review item), suggest it as a follow-up ticket.
- **Update the project state** (where: `../ask-the-crew/references/project-state-source.md`). Show the user the change before making it.
  - **Tracker mode:** close the decision ticket with a comment that links the ADR document. If there was no ticket, the Decision log row is enough. If the ADR was rejected, still close the ticket, starting the comment with "Rejected:" and the link.
  - **File mode:** remove the row from "Open decisions" and add a row at the top of "Decided": date, the decision in a few words, and the ADR path. If it was never listed as open, just add the "Decided" row. If the ADR was rejected, still move it out of "Open decisions", and add a "Decided" row that says "Rejected:" with the ADR path. Update "Last updated".

## Output

- The ADR (a tracker document, or a file in file mode), from `references/adr-template.md`.
- One new or updated row in the decision log index.
- A suggested one-line `CLAUDE.md` rule, if the decision is a standing rule.
- The decision moved from open to decided in the project state, with the ADR link.

## Common mistakes

- **Editing an old ADR when the decision changes.** You lose the history. Supersede it.
- **Only recording "big" decisions.** Small rules get quietly broken. If someone could reasonably undo it, record it.
- **Context that argues for the answer.** Write the situation as it was before deciding.
- **Straw-man alternatives.** If no other option was seriously weighed, say so plainly.
- **Using `CLAUDE.md` as the history book.** It loads every session, and long explanations bury the real rules. Reasons go in ADRs.
- **Writing it weeks later.** Reasons fade fast. Draft the ADR in the same session as the decision.
- **Writing for the people in the room.** "As discussed" and unexplained acronyms mean nothing to next year's reader.
- **Leaving stale Accepted ADRs.** If the code stopped following one, supersede or deprecate it, or fix the code.
- **Leaving a decided item in "Open decisions".** The next session thinks it's still undecided and re-argues it.
- **Re-arguing an accepted decision with nothing new.** Write the dissent into the record, then disagree and commit: everyone works to make the choice succeed. Reopen it only with new facts, through a superseding ADR. Settling a split by a quick test or prototype beats settling it by who argues longest.

## Stays human

Claude drafts and asks; people decide:
- Accepting, rejecting, deprecating or superseding any ADR (changing its status).
- Which option wins when the trade-offs are close.
- Anything the decision promises to a customer, vendor or partner.

## Next step

Decision accepted → turn its follow-ups into tickets with `plan-the-build`, then `whats-next`. If it adds a new login, data flow or third-party service → `what-could-go-wrong`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
