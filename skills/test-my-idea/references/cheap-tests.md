# Cheap tests per risk

*This is the menu of cheap tests for the `test-my-idea` skill. Use it at step 4 to pick a test for each of the five risks (value, usability, feasibility, viability) rated Medium or High.*

Pick the cheapest test whose result would change the decision. Cheaper tests first; move down the list only if the cheap one can't answer the question.

## Value (do people want it enough to pay or switch?)

| Test | What you do | A pass looks like |
|---|---|---|
| Past-behavior interview | Ask a few target users about the last time the problem happened: what they did, what it cost, what they tried, and what it would take for them to switch | They describe real pain and real workarounds, unprompted |
| Demand test | A button, page or menu item for the feature placed exactly where it would live, before the feature exists (a "fake door"). It looks real until clicked; then an honest page says you're exploring the idea and invites them to talk to you. For a whole new product, the same trick on a landing page. Decide the click rate that counts as a pass **before** it goes live. If brand or revenue is at stake, show it to a small slice of users only | Enough clicks from the right users to justify the appetite, plus a list of people willing to talk |
| Qualitative value test | Short interview first (do they have the problem, how do they solve it now), then a usability test (watching them try to use it) on a realistic prototype, then ask them to "pay" in one of the ways below | Several people pay something without being pushed; where reactions differ, you learn why |
| Commitment ask (the "pay" step) | People are polite, so ask for something that costs them: **money** (would they buy now; for a big business purchase, a non-binding letter of intent, a signed note saying they plan to buy), **reputation** (would they recommend it to a colleague or their boss, or introduce you), **time** (book a real working session with their team) | Someone commits, not just compliments |
| One-question survey | Ask one question about a specific recent time ("Which of these did you do in the last month?"), never about the future. To test "will they tell us X", just ask for X and count how many answer versus skip | Your pre-set count answers, or gives you the detail |
| Look in your own data | Check what users already do in the app (searches, clicks, support messages). Set the pass count and how you'll judge each row **before** you look | Enough real behavior already points the right way |
| Live-data prototype | A thin working version on real data, shown to a small group, measured against what they use today | It measurably beats the current way |

Two value traps: a demand test only shows people care about the problem; most failures come later, when people try the product and aren't excited enough to switch. And a positive reaction from one person is one piece of the puzzle; keep testing until the reactions make sense together.

## Usability (can they figure it out?)

| Test | What you do | A pass looks like |
|---|---|---|
| Paper or wireframe walk-through | Low-fidelity screens (rough sketches or grey boxes); ask a user to talk through a task | They find the path without being told |
| Clickable prototype test | High-fidelity mock (looks like the real product); watch a handful of users try one real task, thinking aloud (see `watch-users-try`) | Most finish without help; the problems found are fixable |

## Feasibility (can we build it?)

| Test | What you do | A pass looks like |
|---|---|---|
| Ask the builder | Give the engineer a day or two, then ask for the best way to do it, how long it would take, and the scariest part (know-how, skills, architecture, dependencies, speed, scale, infrastructure, running cost) | A clear answer, or a clear unknown to spike |
| Spike (feasibility prototype) | Throwaway code, not meant to ship, on only the riskiest part, time-boxed to a day or two | It works at the size and speed needed, or you learn why not |
| Check the platform | Read the docs or limits of the service or library you'd rely on | No limit blocks the plan |

## Viability (does it work for the business?)

| Test | What you do | A pass looks like |
|---|---|---|
| Stakeholder walkthrough | Show the prototype to each affected owner (marketing and brand, sales, support, finance, legal and privacy, partner contracts, security, the executive). You usually drive, hide nothing, and invite them to poke at it. This is not a sales demo | Each one has had the chance to spot a problem, and every concern has a plan |
| Cost sketch | Estimate cost to run (hosting, third-party fees) and to support (tickets, onboarding) | Fits the price and the team's capacity |
| Compliance question list | Write what data it touches and which rules might apply (see `legal-check`) | Questions answered, or owned with a date |

