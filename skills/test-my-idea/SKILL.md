---
name: test-my-idea
description: 'Check if an idea is worth building. Say "is this worth building", "will anyone use this". Use automatically before committing to build a feature, or when ranking or choosing between ideas.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: product-manager
---

# Test my idea

> **In plain English:** Find out cheaply whether an idea deserves real code. It is like a pilot's pre-flight check: five gauges (value, usability, feasibility, viability, ethics), and you don't take off while one is flashing red and untested. It tells you what to test; it does not answer "is this worth it?" for you.
>
> **Use it when:** an idea is about to go into a cycle, sprint or milestone.
> **You get:** a half-page risk card with ratings, cheap tests, no-gos and a recommendation.
> **Usually takes:** 30 to 60 minutes for the card; the tests take longer.
> **Phase:** Idea

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define how ideas are evaluated, a pitch format, or existing risk notes for this idea, use and update those instead of starting fresh.

**Project state:** Read the project state first, if the project has one. When done, update it: record the recommendation, and add parked ideas to the parked list. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Before an idea goes into a cycle, sprint or milestone.
- When choosing between several ideas.
- When a request arrives as a solution ("add a 3D view", "add a calendar") and nobody has said what problem it solves.
- Inside a PR/FAQ's internal FAQ (see `explain-my-idea`).

Skip it for bug fixes, and for small changes where all five answers are obvious and cheap to undo.

## Workflow

Copy this checklist into the response and tick it off:

```
Risk check progress:
- [ ] 1 Frame the problem (narrow it) and list 2 or 3 ways to solve it
- [ ] 2 Set the appetite (time budget before any estimate)
- [ ] 3 Rate the five risks, with a reason each, and write the guesses behind them
- [ ] 4 Pick the cheapest test for the riskiest guesses
- [ ] 5 List no-gos and rabbit holes
- [ ] 6 Review pass: check, fix, re-check
- [ ] 7 Write the risk card (references/risk-card-template.md)
```

### 1. Frame the problem

Turn the request into a problem. Ask "why?" and "when would you use this?" until the real need shows. Example: a request for a calendar can turn out to mean "I need to see which slots are free", which is a much smaller thing to build.

Write one sentence: *who* is stuck doing *what*, and *what it costs them* today.

Then answer four framing questions (an opportunity assessment). Share them with everyone who will work on it before any testing starts:
- **Objective:** which business goal does this serve (growth, fewer cancellations, faster onboarding)?
- **Success measure:** what number or signal would show it worked, and how big a change counts as worth it?
- **Customer problem:** the sentence above.
- **Target customer:** one kind of user or customer. Work aimed at everyone usually pleases no one.

If the idea came from a leader for a strategic reason (a partner deal, say), note that and still answer what you can.

**Compare, don't judge one idea alone.** Asking "should we build this?" about a single idea invites you to fall for it. Ask which of several ideas solves the problem best. If the user brings one idea, list 2 or 3 other ways to solve the same problem (including a no-code or manual way) and carry them through the next steps side by side.

Need more ideas to choose from? The first idea is rarely the best, and people come up with more and better ideas alone than in a group brainstorm. So: re-read the problem, each person writes ideas alone, share, repeat until there are 15 to 20. For fresh angles, look at how other industries solve something similar, and at extreme users (a first-timer, a power user, someone using a screen reader, someone on a slow phone). Drop ideas that don't solve this problem, then each person votes for 3 and keep the top 3. With a group, sketch alone for about 15 minutes, give feedback on how well each sketch solves the problem (not whether you like it), and let one person make the final call.

### 2. Set the appetite

Choose the appetite **before** designing a solution. Pick one:

- **Small batch:** a week or two.
- **Big batch:** a full cycle (however long the team's cycle is).

If the solution doesn't fit the appetite, shrink the solution or narrow the problem. Don't quietly raise the appetite. That is a human decision.

### 3. Rate the five risks

| Risk | The question | Usually owned by |
|---|---|---|
| Value | Do people want it enough to pay, or to switch from what they use today? | Product manager |
| Usability | Can users figure out how to use it? | Designer |
| Feasibility | Can we build it with the time, skills and technology we have? | Lead engineer |
| Viability | Does it work for the rest of the business: sales, support, cost, legal, partners, security, brand? | Product manager |
| Ethics | Could it harm users or anyone else? What data does it collect, and would users be fine with how it's used if they knew? | Everyone |

Rate each **Low / Medium / High** and give one reason.
- "High" means "we'd be guessing".
- Base ratings on evidence you can point to (a customer conversation, an existing similar feature, a spike), not on enthusiasm.
- On a small team one person may own several rows. Still name them.

Sharper checks per risk:
- **Value:** "they can use it" is not "they will choose it". People are almost always switching from something, even a homemade spreadsheet, and switching is painful. Matching a competitor feature for feature (feature parity) rarely wins. The new way has to be clearly better. Most discovery time belongs here.
- **Feasibility:** the engineer considers know-how, team skills, time, architecture changes, missing parts or dependencies, speed and scale, test and run infrastructure, and cost to run. Don't demand an on-the-spot estimate. Give them a day or two to look into it and ask "what's the best way, and how long?" Answers given under pressure come back padded.
- **Viability:** list every part of the business the idea touches (marketing and brand, sales channel, customer support model, finance, legal and privacy, partner contracts, security, the executive who owns the business). Plan a walkthrough with each one that is affected. Many teams have a stakeholder unique to them; add it.
- **Ethics:** could it meet the business goal while harming users or others? This is the risk people forget most. If the answer is yes or maybe, look for another way to solve the problem, and raise it with the decider with a proposal, not a lecture.

**Write the guesses, not just the rating.** Under each Medium or High risk, write the specific guesses (assumptions) the idea depends on, for example "users will connect their calendar" or "we can get the data from the partner's API". Tests go after these guesses, one at a time, not after the whole idea.

How to find the guesses you can't see (full method in `references/find-the-guesses.md`):
- **Story map the idea as if it already exists.** List who takes part, then each step they take, left to right. Every step hides a "they want to", a "they know how to" and a "we can build".
- **Pre-mortem.** "It's six months from now and this flopped. Why?" Say it failed, not "might fail"; that wording is what makes it work.
- **Walk the chain.** Finish "this solves the problem because..." and "solving the problem moves our number because...". Each "because" is a guess, often a business one.
- **Ask about harm.** What data, would users be fine with its use if they saw it, who is left out, could it be addictive or abused by trolls? Would you be fine reading your internal chat about it on a news front page?

Aim for 20 to 30 guesses even for a simple idea; most will turn out fine. Write each one as what must be **true** ("users remember their password", not "users will forget it") and make it specific enough to test ("users will read all the options on the getting-started page", not "users will have time").

Tackle the big risks first, especially value and viability. Settle feasibility and viability **before** deciding to build, not after. If the first time an engineer sees the idea is at sprint planning, the check came too late.

### 4. Pick the cheapest test for the riskiest guesses

Start with the guesses that are both most important and least backed by evidence. Place them on a quick two-way grid (how important to the idea, how much evidence you have), relative to each other, in about ten minutes. Test the 2 or 3 in the "very important, little evidence" corner first; these are the leap-of-faith guesses. Choose the cheapest test that would change your mind. Use `references/cheap-tests.md` for options per risk. For each test, write:
- what you'll do: recreate one moment (for example the home screen when they decide what to do next) and watch what they **do**, not what they say,
- what result would count as "pass", written down **before** the test runs, as counts, not percentages: "at least 3 of 10 pick it", not "30%". Include every number the test needs (how many get the email, how many days to wait, opens or clicks),
- who does it,
- and by when.

Run the first test with the people most likely to pass (users who clearly have the problem). If it fails even with them, the answer is clear. Make the first round take a day or two, a week at most. Only move to a bigger, slower test (a fake door shown to 500 visitors, say) if the small one gave a signal. Stop testing when the risk is low enough to accept, or the next test would cost more than just building it. Most of what you learn comes from tests that fail, and a small wrong result is cheap because the next round usually catches it.

A risk rated Low with evidence needs no test. Say what the evidence is.

What counts as evidence: what people have actually done, or a commitment that costs them something (their time, their reputation, or money), such as booking a follow-up call, introducing you to their boss, or pre-paying. Compliments, "I would definitely use that" and other promises about the future are not evidence.
**Do the job by hand for the first few customers** before writing code. If they won't take it when a person does it well, software won't change that.

A problem is worth solving when it hurts, enough people have it, and **they already try to fix it somehow**. Nobody has even a messy workaround? That's a warning.

Write the bet: "We believe [change] will lead to [result]. We'll know when [number] moves by [amount] within [time]."

Rules for any prototype used as a test:
- It should cost at least ten times less than building the real thing. If it doesn't, it isn't a prototype, it's the product.
- Use the lowest fidelity that answers the question. Value tests usually need a realistic, high-fidelity prototype, because people can't judge the value of grey boxes.
- A value test comes right after a usability test in the same session. People can't say whether something is worth it until they understand how it works. Without that, it turns into a focus group about an imagined product.
- Plan several tries. One test is one round. Expect to change the prototype and test again.

### 5. List no-gos and rabbit holes

- **No-gos:** list at least one. Examples: "No mobile layout in this slice." "No export to other formats."
- **Rabbit holes:** a tricky rule, an unclear integration, an edge case. Each gets a plan or an owner.

### 6. Review pass

Check, fix, then re-check until every line passes:

- [ ] The problem sentence names a specific user and what it costs them today.
- [ ] Objective, success measure and one target customer are written down.
- [ ] The appetite is set, and the proposed solution fits inside it.
- [ ] All five risks are rated with a reason tied to evidence.
- [ ] At least 2 ways to solve the problem were compared.
- [ ] Each test targets one written guess, with its pass condition set before testing.
- [ ] Guesses were hunted with at least one method (story map, pre-mortem, walking the chain, harm questions), written as what must be true, and specific.
- [ ] Pass conditions are counts ("3 of 10"), with every number the test needs.
- [ ] No test counts compliments or "I would use it" as a pass.
- [ ] Value says what customers switch from and why the new way is clearly better.
- [ ] Viability names each affected part of the business, with a walkthrough planned.
- [ ] An engineer has looked at the idea with time to investigate.
- [ ] Every Medium or High risk has a test with a pass condition, an owner and a date.
- [ ] Value and viability are not waved through as "obviously fine".
- [ ] At least one no-go is listed.
- [ ] The recommendation follows from the ratings.

### 7. Recommend

End with one of:
- **Test first** (name which risk),
- **Build**,
- **Shrink** (a smaller slice that fits the appetite),
- **Park**.

Say which risk drives the recommendation.

Park is a good result, not a failure. Expect at least half of ideas not to work out, and the ones that do to need several rounds before they pay off. Parking early saves the build cost and frees the team for something better.

## Output

Use `references/risk-card-template.md`. Keep it to half a page. Link it from the ticket, pitch or PR/FAQ it belongs to.

## Common mistakes

- **Testing only what's comfortable.** Engineers love feasibility spikes, but value is the risk that usually kills products.
- **Building the product to test the idea.** A prototype or a conversation usually answers the question in days, not months.
- **Estimating before setting the appetite.** The estimate grows to fill whatever design comes first.
- **Asking "would you use this?"** People say yes to be kind. Ask what they did last time the problem happened, or ask them to commit something (time, a pilot, a signature).
- **Judging only one idea.** Testing one idea alone makes you fall for it (confirmation bias), and the more time you put in, the harder it is to drop. Test the guesses of 2 or 3 ideas side by side; guesses they share get tested once.
- **Fancy tests first.** A perfect simulation that takes weeks kills the pace. Start with something you can run in a day or two.
- **Counting a crowd that loves the mockup.** Fifteen people saying "great!" proves nothing, and a sign-up page tests your words, not your product.
- **Building a paid product that goes wrong in one of the four usual ways:** too many features in it, a good one priced too low, one nobody asked for, or one that was right and never got made.
- **Agreeing on words, not on a picture.** Two people can both say "yes" while imagining different things. Put the same rough sketch or prototype in front of both before calling it agreed. And say out loud when you switch from exploring ideas to narrowing them (for example 3 options, then 2, then 1).
- **No no-gos.** Without them, scope quietly grows until the date slips.
- **Trusting an early business case.** Before the solution exists, nobody knows what it will earn or cost. Rate on evidence, not on a spreadsheet of guesses.
- **Showing a demo and calling it a test.** Three different things:
  - In a demo, you drive and sell.
  - In a user test, the user drives and you watch.
  - In a stakeholder walkthrough, you show everything so they can spot problems.

  Pick the one that fits the goal.

## Stays human

Claude frames, rates and proposes tests; people decide (and run the tests):
- Whether a risk is acceptable, and the go, shrink or park decision.
- The appetite.
- Pricing, target customers and anything legal or compliance-related.
- Who talks to customers, and what gets promised to them.
- Sitting in on value tests. Whoever decides should watch them first-hand, not read a summary.
- Any ethics concern about the idea.

## Next step

- Value risk is High → `talk-to-users` to learn the real problem.
- Usability risk is High → `plan-screens`, then `watch-users-try` on a prototype.
- Recommendation is Build → `explain-my-idea` for big efforts, or `plan-the-build` to turn it into tickets. If it touches personal data or legal questions, add `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
