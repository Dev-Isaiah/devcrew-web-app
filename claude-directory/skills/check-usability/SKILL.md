---
name: check-usability
description: 'Find where people will get confused on a screen. Say "is this easy to use", "review the UX". Use automatically after a screen or flow is built or redesigned and before a usability test or release. Start this skill first when a request matches.'
---

# Check usability

Review screens as a first-time user before `watch-users-try` or release, or when support hears "I couldn't...". A best guess, not proof. Project rules win: flag design system problems, don't override. First read `../ask-the-crew/references/plain-talk.md` and project state.

Copy the steps as a checklist and tick them off.

1. **Pick the 3 main tasks** and their screens. Use the running app or preview, else mockup.
2. **Walk each task** in every state: empty, loading, error, success, partly filled. At real speed, people glance, click the first reasonable option, skip instructions and slow only when stuck, focused or at risk. Note each hesitation: where, what you saw and expected.
3. **Check each screen** as built, not the idea:
   - Clickable things look clickable; labels don't. No confusable pairs, lookalikes doing opposites, or switches where "on" means "hidden".
   - Something useful within seconds, before setup. Undo beats "are you sure?".
   - Not obvious? Brief, unmissable help where the question comes up.
   - Three easy clicks beat one confusing one. Frequent tasks get a direct path.
   - Names say what you get in the user's words, not jargon. No choices the person can't answer.
   - Follow conventions unless the new way is as clear or worth a small learning curve. Creative designs need a plain way too. Allow inconsistency only if small and much clearer.
   - More important is bigger, bolder, colored or higher. Same things look the same. Group only related things.
   - Cut needless words, aiming to lose at least half the text, welcome talk first. Needing instructions means fix the screen; any note that must stay goes right where the person acts on it.
   - Scannable: many headings in distinct levels, closer to their own section; bullets for hidden lists; short paragraphs; little bold.
   - Explanatory diagrams, not stock or AI people.
4. **Run** `../plan-screens/references/heuristics.md` on each screen: 10 heuristics, drop-in test, courtesy check, 0 to 4 severity.
5. **Flag dark patterns:** pre-ticked opt-ins, late costs, hidden cancel, confirm-shaming, fake urgency, nagging. They cost trust even when numbers rise. If someone wants one, don't lecture. Show evidence: a short test where people get caught (tell them afterwards, record reactions), complaints, reviews, cancel reasons. Offer an honest alternative.
6. **Rank** by severity (confusion, frustration, giving up), then people affected. Say what happens, then the smallest helpful fix, rarely a redesign.

**Output**, worst first:

```
# Usability check: <feature or screens>
Date: <date>
Reviewed: <URL, build or mockup>
Tasks: <3 tasks>

| # | Screen and state | What happens | Rule broken | Severity (0-4) | Smallest fix |
|---|---|---|---|---|---|

Dark patterns found: <list, or none>
Verdict: <ready to test with people / fix items 1 to N first>
```

**Theirs to decide:** what gets fixed now; business goal versus dark pattern.

**Next:** `watch-users-try`; for wording, `write-screen-text` or `fix-error-messages`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
