---
name: add-feedback
description: 'Make every tap and save answer back. Say "did it save?", "add a loading spinner", "it feels dead". Use automatically after a form, button, upload or other action is built. Start this skill first when a request matches.'
---

# Add feedback

Project rules win: reuse its toast, spinner and message components, or build one small set. Read `../ask-the-crew/references/plain-talk.md` and the project state.

Copy the steps as a checklist and tick them off.

1. List every action: taps, swipes, drags, forms, automatic ones (sync).
2. Fill the output table for each.
   - Start: Only clickable things look clickable; look-alikes act alike. Use standard controls. Common actions visible, rare ones in a menu. Specific labels, one name everywhere. Show counts or progress before the tap. Automatic starts need an off switch on the spot, often a manual option.
   - Rules: End state, then ordered steps, in plain lines. Few choices. Prefill, except data that could embarrass or endanger. Accept common formats, fix errors yourself first, show close matches for empty searches. Biggest button and Enter do the likeliest action. State defaults you chose. Edit in place; wizards only for rare one-time flows.
   - Next time: Remember choices. Avoid modes; if needed, clear entry and exit to the same place; one-off modes end themselves. Retries: delay, limit (say 3), then a clear message. Polling pauses offline or in background. Time limits only for security, with a warning. Offer help when stuck. Optional: shortcuts after a few uses, help after long absence.
3. Pick feedback, the least that works, beside what was tapped. No toast for every save.
   - Every tap: pressed state at once. Over 0.1 s: disable until done, to stop double orders. 1 to 10 s: spinner or text in the button, same width. Over 10 s, or AI working: progress, what's happening, time left, cancel or leave.
   - Done: show the result in place; add "Changes saved" only if it isn't visible. If unfinished: "Started. We'll email you when it's ready."
   - Deletes, big changes: prefer Undo over "Are you sure?"
   - Failed: beside what was tapped (for a form, above it), say what happened, what to do and what didn't happen: "The payment didn't go through. You haven't been charged." Keep input, offer retry.
   - Background: quiet status, never steal focus.
   - Status reaches screen readers. Sound only when it matters; obey mute.
   - Optimistic updates only if failure is rare and easy to undo, never for payments.
4. Build missing states from `references/states-checklist.md`.
5. Try it: "Slow 4G", forced failure, screen reader.

Output: code changes by file, plus:

```
# Feedback: <feature>
| Action | Start | Rules | Feedback (now / waiting / done / failed) | Next time |
|---|---|---|---|---|
```

Theirs to decide: any sound or vibration, and when.

Next: `write-screen-text`; errors: `fix-error-messages`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
