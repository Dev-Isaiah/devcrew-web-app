---
name: test-my-idea
description: 'Check if an idea is worth building. Say "is this worth building", "will anyone use this". Use automatically before committing to build a feature, or when ranking or choosing between ideas. Start this skill first when a request matches.'
---

# Test my idea

Check cheaply if an idea deserves code: before a cycle, sprint or milestone, when a request arrives as a solution, or for a PR/FAQ (`explain-my-idea`). Skip bug fixes and small changes whose five risks are obvious and cheap to undo. Project rules win, including on judging ideas and pitch format; update existing risk notes for this idea, don't start fresh. First read `../ask-the-crew/references/plain-talk.md` and the project state; at the end record the recommendation and parked ideas there.

Copy the steps as a checklist and tick them off.

1. **Frame.** Ask "why?" and "when would you use this?" until the need shows. In one sentence: who is stuck doing what, and what it costs them today. Add objective, success measure (and how big a change counts) and one target customer; share with the whole team before testing. Leader's strategic request: note it, still answer. Compare 2 or 3 other solutions, one manual or no-code, side by side through the next steps. For more ideas, look at other industries and extreme users; sketch alone (15 minutes), share, repeat to 15 to 20, vote for 3 each on fit, not liking, keep the top 3; one person decides.
2. **Appetite, before any design or estimate.** Small batch (a week or two) or big batch (a full cycle). Doesn't fit? Shrink the solution or narrow the problem; never quietly raise it.
3. **Rate five risks** Low, Medium or High, each with a reason, evidence and named owner (can repeat). High means "we'd be guessing".
   - **Value** (product): will they pay or switch? Name what they switch from and why this is clearly better. The problem must hurt enough people. No workaround today is a warning.
   - **Usability** (design): can they figure it out?
   - **Feasibility** (lead engineer): skills, time, architecture, dependencies, speed, scale, test and run setup, running cost.
   - **Viability** (product): plan a walkthrough with each area touched (brand, sales, support, finance, legal and privacy, partners, security, executive, others).
   - **Ethics** (everyone): would users mind the data use if they knew? Could it harm anyone? If yes or maybe, take another way to the decider.

   Under each Medium or High, write its guesses using `references/find-the-guesses.md`. Settle value, viability and feasibility, biggest risk first, before deciding to build.
4. **Test the 2 or 3 guesses that matter most with least evidence**, one per test, using the cheapest that could change the decision. **Before** it runs, write the bet, method, pass condition, owner and date. Every Medium or High risk needs such a test; Low needs none if you state the evidence.
5. **No-gos and rabbit holes.** At least one no-go, or scope grows. Each trap gets a plan or owner.
6. **Review** against these rules; fix until all pass.
7. **Write the card** (`references/risk-card-template.md`, half a page), linked from its ticket, pitch or PR/FAQ. Recommend **Test first** (which risk), **Build**, **Shrink** or **Park**, and the risk that drives it. Park is a good result: at least half of ideas fail.

## Cheap tests, cheapest first

- **Value:**
  - Interview about the last time it happened: real pain and workarounds, unprompted.
  - One-question survey about a recent time, never the future.
  - Your own data.
  - Do the job by hand for the first few customers. If they refuse, software won't help.
  - Fake door: a button or landing page, then an honest "we're exploring this" page inviting a talk. Few users if brand or revenue is at stake. Shows interest, not switching.
  - Realistic prototype: interview, usability test, then ask for a commitment. Never ask value before they understand it.
  - Live-data prototype for a small group: measurably beats today's way.
- **Usability:** sketch walk-through, then clickable prototype on one real task. Most finish without help.
- **Feasibility:** give the engineer a day or two, then ask the best way, how long and the scariest part, never on the spot; check platform docs and limits; throwaway spike on the riskiest part, a day or two.
- **Viability:** owners look for problems and each gets a plan; running and support costs fit price and capacity; list data touched and rules that may apply.

**Evidence** is what people did, or a commitment of time (a booked session), reputation (an intro to their boss) or money (pre-pay, letter of intent). Compliments and "I would use it" never count.

**Prototypes** cost at least ten times less than the real thing, at the lowest fidelity that answers the question. In user tests they drive and you watch.

**Never** wave value or viability through as "obviously fine", test only feasibility, trust an early business case, or call it agreed until everyone has seen the same sketch.

**Theirs to decide:** acceptable risk, the go, shrink or park decision, appetite, pricing, target customer, legal, ethics, who talks to customers and what is promised. People run the tests; the decider watches value tests first-hand.

**Next:** High value risk: `talk-to-users`. High usability risk: `plan-screens`, then `watch-users-try`. Build: `explain-my-idea` if big, or `plan-the-build`; add `legal-check` for personal data or legal questions.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
