---
name: what-matters-most
description: 'Pick the 3 things your app must get right. Say "what should I optimize for", "does it need to scale". Use automatically at the start of a new app, or before pick-my-stack or organize-the-code. Start this skill first when a request matches.'
---

# What matters most

Pick the app's top 3 qualities, each as a number, before choosing tools or a big rebuild. Project rules win: start from targets in `CLAUDE.md` or docs. First follow `../ask-the-crew/references/plain-talk.md` and read any project state.

Throwaway prototype: skip this, say so, and aim only for "cheap and quick to change".

Copy the steps as a checklist and tick them off.

1. **Collect.** Ask, or read `new-project` and `explain-my-idea` output: who uses it, how many now and in a year, phones or computers; what would sink the business; budget, deadline, builders.
2. **Translate into qualities.**
   - Launch fast: easy to change, test, ship
   - Small budget: simple, cheap to run
   - Users must love it: fast, always up, recovers well
   - Sudden rushes: handles bursts
   - Millions one day: handles growth
   - Health, money, kids' data: private, secure, auditable
   - Bad signal: works offline

   Split bundles like "agility". For "reliable", ask: is it up, numbers right, or steps in order?
3. **Add the hidden ones** from how people really behave. If an outside service fails, stop or carry on with less? Usually carry on. Always check: safe, up, easy to change. Ask: "What would most easily make this fail?"
4. **Cut.** List at most 7, then ask "If we had to drop one, which?" until 3 remain. These win every later choice, since each extra quality adds complexity. Most new apps need simple, cheap, easy to change.
5. **Make each a checkable number**, such as "main screen loads in under 2 seconds on a mid-range phone". Tie each to a real need or drop it. Ask which part needs it and keep the rest simple. Downtime a month: 99% is about 7 hours, 99.9% 44 minutes, 99.99% 4 minutes; each nine costs much more. For money and bookings, right beats up to date: a wrong number stays wrong. Turn the hardest into a check you can run.
6. **Trade-offs.** Write one line per clash saying which wins.

**Output:** fill `references/what-matters-card.md`, save it by the decision records (`save-a-decision` folder or tracker), and mark the top 3 decided in the project state. Re-run when users, money or platforms change a lot.

**Theirs to decide:** the final top 3 (you propose) and any target that costs money.

**Next:** `pick-my-stack` for tools, `organize-the-code` for layout.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
