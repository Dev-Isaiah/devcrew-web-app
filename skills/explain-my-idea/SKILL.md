---
name: explain-my-idea
description: 'Write a short pitch for an idea before building it. Say "what are we building", "write a pitch", "PR/FAQ". Use automatically before building a new product or big feature, or when the team disagrees about it.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: product-manager
---

# Explain my idea

> **In plain English:** Before building something, write the announcement you would publish on launch day, then answer the hard questions customers and the team would ask. It is like cutting the movie trailer before shooting the film: if the trailer bores people, the film will too.
>
> **Use it when:** a new product, feature or milestone will take more than a couple of weeks.
> **You get:** a one-page press release, a customer FAQ, a team FAQ and a decision box, saved as a dated doc.
> **Usually takes:** 1 to 3 hours for a first draft.
> **Phase:** Idea

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define a PR/FAQ format, a product brief, or an existing PR/FAQ for this work, use and update those instead of starting fresh.

**Project state:** Read the project state first, if the project has one. When done, update it: record the decision, or add the idea to parked ideas. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before a new product, feature, milestone or anything that will take more than a couple of weeks.
- When the team disagrees about what they are building, or for whom.
- After real customer feedback, to refresh an existing PR/FAQ and check the headline still holds.

Skip it for:
- Bug fixes and small tweaks.
- Work whose "why" is already written down and agreed.

For an ordinary-sized feature, the four framing questions in step 1 (an opportunity assessment) are usually enough on their own. Save the full PR/FAQ for bigger efforts with several goals or customer problems, such as a new product, a new market or a redesign.

## Workflow

Copy this checklist into the response and tick it off:

```
PR/FAQ progress:
- [ ] 1 Gather: goal, customer, problem, today's workaround, appetite
- [ ] 2 Press release (one page, customer's words), or a customer letter
- [ ] 3 External FAQ (customer questions, hardest first)
- [ ] 4 Internal FAQ (risks, costs, no-gos, rabbit holes, success and stop signals)
- [ ] 5 Review pass: check, fix, re-check
- [ ] 6 Hand the Decision block to the decider
```

### 1. Gather

Look for an existing PR/FAQ, pitch or brief first. If one exists, read it and note what changed since.

Then ask short questions, a few at a time:
- **Which business goal does it serve?** Tie it to an objective the team already has.
- **Who exactly is the customer?** A role at a kind of organization ("a sales rep at a regional equipment dealer"), not "everyone". Pick one target market. A product aimed at several markets at once loses focus.
- **What is the pain, in their words?** One real story beats a general claim.
- **What do they use today?** Spreadsheets, email, a competitor, memory, nothing.
- **How much time is this worth?** This is the appetite. See the `test-my-idea` skill.
- **How will we know it worked?** One or two signals someone could observe.

Mark every answer that is a guess as a guess. Guesses become things to test.

### 2. Press release

Write as if the product launched today. Use customer language, no tech jargon, one page.

| Section | What goes in it |
|---|---|
| Headline | Product name plus what the customer can now do |
| Subheading | Who it is for and the main benefit, one sentence |
| Summary | Place, launch date, what launched, one-line overview |
| Problem | The customer's pain from their point of view |
| Solution | How it solves that pain, and why it beats what they use today (name those alternatives) |
| Company quote | Why this matters, from the person who owns the product |
| Customer quote | A placeholder until a real customer says it |
| Getting started | How a customer gets access and what it costs |

Never invent a named person, a real customer quote, or a statistic. Use clearly marked placeholders.

Write benefits, not a feature list. If a paragraph reads like a list of things the team will build, rewrite it as what changes in the customer's day.

**Customer letter variant.** Use this when the effort is large, or the team needs to feel the customer's pain. Add it next to the press release, or use it instead:
1. Write an imagined letter to the company's leader from one well-defined type of customer: why they are happy, and how the product changed their work.
2. Follow it with the leader's imagined reply to the team, saying what it did for the business.

It builds more empathy than a press release, and fewer people know the format today. The same honesty rules apply: label the letter imagined, and make the writer a type of customer, never a named real person. See the letter section in `references/prfaq-template.md`.

### 3. External FAQ

Questions a customer would ask, hardest first:
- Is my data safe?
- What does it cost?
- What happens when it breaks?
- Why choose this over what I use now?
- What does it not do?

Keep answers short. Stop when there is enough to make decisions. Don't list every possible question.

### 4. Internal FAQ

Questions the team and its backers would ask. Write "unknown, owner, by when" rather than skip one.

1. What must be true for this to succeed? Find these with a pre-mortem ("it launched and failed; why?") and the other methods in `../test-my-idea/references/find-the-guesses.md`. Write each as what must be true.
2. The four big risks (value, usability, feasibility, viability) and how each gets tested, plus a fifth: **should we build it?** Would it be good for the end user? Could it harm people outside the app? Would we be embarrassed if every email and chat about it were made public? Run `test-my-idea` for depth.
3. What we are **not** doing (no-gos).
4. Rabbit holes (known traps that could swallow the time budget).
5. Open legal, compliance or accessibility questions. Hand them to `legal-check`.
6. What it costs to run and support.
7. How we'll know it worked.
8. What would make us stop or change course.
9. For a new product sold to businesses: which early customers will work with us as design partners (a customer discovery program)?
   - Aim for about six reference customers (real, paying, using it for real, and willing to say so) from **one** target market.
   - So recruit six to eight who badly need a fix.
   - Build one product that works for all of them, not a custom version for each.
   - If you can't find even four or five willing to give their time, treat that as a warning that the problem may not matter enough.

### 5. Review pass

Check, fix, then re-check until every line passes:
**Read only the headings.** Do they tell the story by themselves? Then fit the idea into one line: "When [situation], I want to [do], so I can [result]."

- [ ] Headline says what the customer can now do, not what the team built.
- [ ] The customer is named specifically in one sentence.
- [ ] Problem is told from the customer's side, with one concrete story.
- [ ] Today's alternatives are named, and the difference is clear.
- [ ] Press release fits one page with no jargon.
- [ ] Every internal question has an answer or "unknown" with an owner.
- [ ] At least one no-go is listed.
- [ ] Every number is labeled as a target or a guess unless it has a source.
- [ ] No invented names, quotes or data.

**Take the hard questions to the people who'd ask them.** For each worry you expect from a partner, an investor or a big customer, write your answer, then show it to that person before the decision. When they read the final version they see their concern already handled. Also give the draft to one or two people who will tell you the truth. If a section only works when you talk over it, the thinking isn't done yet.

Then the honest test: would the named customer care after reading it? If not, say so plainly. A dull press release is a useful finding, not a failure of the draft.

Know what the test proves:
- The readers are the team, related teams and leaders.
- If they don't see the value, there's more work to do, or the idea should be reconsidered.
- But excitement inside the company is not customer demand. It only shows the framing is clear.
- Demand and value still need testing with real customers (see `test-my-idea`).

### 6. Decision

Fill the version, date and "changes since last version". Leave the Decision block (build, build smaller, park, kill) for the decider.

**When you present it, show your work, don't open with the answer.** Opening with "here's what we'll build" starts an opinion contest, and the most senior opinion usually wins. Walk the decider through it in order instead, asking at each stop whether they'd have chosen differently:
1. The goal (is it still the right one?).
2. The customer problems you found (did we miss any?).
3. Why you picked this problem, with one real customer story.
4. The ways to solve it you compared (any ideas of theirs? add them).
5. The riskiest guesses and what tests showed.

Need slides too? Write the doc first; the slides then follow from it easily, not the other way round.

Match the detail to the person. A busy decider gets one paragraph: the goal, the top 2 or 3 problems, why this one, the chosen idea, and one or two test results. If they bring their own idea, don't shoot it down: say which problem or goal it fits, or list its guesses together and share what earlier tests showed.

## Output

Use `references/prfaq-template.md`. Save it where the project keeps product docs (ask if unclear). Date and version it, so the next refresh can show what changed.

## Common mistakes

- **Writing it after building.** The point is to change the plan while that is cheap.
- **A feature list instead of a problem.** "Add 3D view" is a solution. Ask what the customer is trying to do.
- **Skipping the internal FAQ.** It holds the uncomfortable parts: cost, compliance, support load.
- **Targets dressed as facts.** "Saves 2 hours per quote" is a guess until a customer confirms it.
- **One friendly customer as the whole market.** Note which of their habits you assume others share, and mark them as guesses.
- **Mistaking team excitement for demand.** A PR/FAQ frames the work. It doesn't prove anyone wants it.
- **Treating "park" as failure.** At least half of ideas don't work out. A PR/FAQ that gets parked before any code is written did its job.
- **Arguing about the "right way" to decide.** If the decider overrules the process, focus on the decision in front of you, not on winning the method debate.
- **Treating a finished draft as approval.** Claude drafts; people decide.

## Stays human

Claude drafts, asks and challenges; people decide:
- Whether to build it (the Decision block).
- The appetite, pricing and target customer.
- Compliance and legal scope.
- Real customer quotes and any claim about a named customer.

## Next step

- Not sure the idea is worth it yet → `test-my-idea` to rate the four risks and pick cheap tests.
- Don't know the customer's real problem → `talk-to-users` first.
- Decided to build → `new-project` (new product) or `plan-the-build` (new milestone or feature).

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
