---
name: check-usability
description: 'Find where people will get confused on a screen. Say "is this easy to use", "review the UX". Use automatically after a screen or flow is built or redesigned and before a usability test or release.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ux-designer
  level: advanced
---

# Check usability

> **In plain English:** Walk through the app like a first-time user and write down every spot where you had to stop and think. Like a home inspector: a trained eye finds the obvious problems fast, but it doesn't replace living in the house (that is `watch-users-try`).
>
> **Use it when:** screens are built or mocked up, before testing with people or shipping.
> **You get:** a ranked list of usability problems with fixes.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Design, Build

**Project rules win.** The project's design system and platform choices stand. Flag where they cause a usability problem instead of overriding them.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- A screen or flow is built or mocked up and nobody outside the team has tried it.
- Before `watch-users-try`, to fix the obvious problems first so the test finds the hidden ones.
- Support keeps hearing "I couldn't..." about one area.

This is a review, not a test. It finds likely problems; real people show which ones matter.

## Workflow

```
Usability check progress:
- [ ] 1 Picked the 3 main tasks and the screens they touch
- [ ] 2 Walked each task as a first-timer, every state included
- [ ] 3 Checked each screen against the quick rules below
- [ ] 4 Ran the 10 heuristics, drop-in test and courtesy check
- [ ] 5 Looked for dark patterns
- [ ] 6 Ranked problems and wrote the smallest fix for each
```

### 1. Pick the tasks

The 3 things most people come to do. Use the real screens (a preview or the running app) where possible, or the mockup.

### 2. Walk each task as a first-timer

Every time you would hesitate, write it down: what you saw, what you expected, where you were. The job is to remove each of those moments. Check every state the task can hit: empty, loading, error, success, partly filled.

Walk it the way real people use screens, not the way we wish they did:

- **They move fast.** They glance, catch a few words and click. They slow down only when stuck, when reading something with consequences (the terms of a free trial) or when doing a focused task like a long form.
- **They take the first reasonable option** (satisficing), not the best one. If a link looks halfway right, they click it and use Back if it was wrong.
- **They muddle through.** They don't read instructions or learn how it works; once something works, even badly, they keep doing it that way. So a feature they can't find on the first pass may never be found.

Even small puzzles count. Each one adds effort and uses up some of the person's goodwill and trust.

### 3. Quick rules
Judge **this** one, not the idea. Not "are pop-ups good?" but "does this pop-up, with these words, on this screen, work for the person who gets it?"

- **Is it obvious what each thing is and what to click?** Clickable things look clickable; nothing that looks like a button is just a label. Watch for pairs of buttons that could mean the same thing (Cancel vs Change, Undo vs Cancel).
- **Do two controls look alike but do opposite things?** Save and delete side by side, a switch where "on" means "hidden". That's worse than ugly.
- **Something useful within seconds** of arriving, before any setup. And being able to undo beats being asked "are you sure?".
- **If it can't be obvious, make it self-explanatory.** Some things are hard by nature (taxes, prices with options, password rules). Answer the likely question right where it comes up: clearer wording, a hint under the field, a small (?) tip. Brief, at the right moment, impossible to miss. Example: show password rules before typing and tick each one off as it's met, with a "show password" option.
- **Mindless choices.** The number of clicks matters less than how much thought each one takes. Rough rule: three no-brainer clicks beat one click that makes you stop and think. Each link or menu item should give off a strong "scent": the person can tell it leads toward what they want. The usual culprits:
  - vague names ("Resources", "Solutions")
  - the team's own words instead of the user's ("Ask for an extension", not "Form 224B")
  - related actions scattered instead of grouped
  - a forced choice the person can't answer ("Home office or small business?")
- **Shortcuts for frequent things.** Extra clicks are fine for rare tasks, but anything people do often (look up a number, log an expense) deserves a direct "Quick links" or "How do I..." path.
- **Clear names.** Menu items and links say what you get, in the user's words, not clever or internal names.
- **Follow conventions.** Logo goes home, menu at the top or behind the ☰, search looks like a magnifying glass, checkout works like every other cart. People spend most of their time in other apps and expect yours to work the same way (Jakob's Law). Break a convention only if the new way is just as self-explanatory, or adds so much value it's worth a small learning curve. A creative design can stay, as long as a plain way is there too.
- **Clarity beats consistency, a little.** If a small inconsistency makes something much clearer, take clarity. But every break adds effort, and on a team many small breaks turn into a mess.
- **Clear hierarchy.** More important = more prominent (bigger, bolder, colored or higher up). Things that are the same look the same (all main buttons share one style). Things grouped together look related, so only group things that are.
- **Keep the noise down.** Treat everything on the screen as noise until it proves it helps. Clutter usually comes from everyone wanting their thing on the home screen.
- **Cut needless words.** Aim to lose at least half the text. Welcome speeches, mission statements and "happy talk" come out. If a screen needs instructions, the screen is the problem; any note that must stay goes right where the person acts on it.
- **Scannable.** More headings than you think, with each level clearly different in size; a heading sits closer to its own section than to the one above. Any list hidden in a sentence with commas becomes bullets. Bold only a few key words. Short paragraphs (one sentence is fine). People scan for their own words, skim headings and first sentences, and only then read. Some people (low reading skills, many older users) read every word, so short text helps them most.
- **Pictures that help.** A diagram often explains faster than text. Stock photos of too-perfect smiling people (or AI images that look like them) get ignored or feel fake, especially big hero photos.

### 4. Heuristics, drop-in test, courtesy check

Run `../plan-screens/references/heuristics.md` on each screen of the tasks. It holds Nielsen's 10 heuristics, the drop-in test (dropped on a random screen, can you tell where you are and how to get home?) and the 0 to 4 severity scale.

### 5. Dark patterns

Flag anything that tricks people: pre-ticked opt-ins, hidden costs added at the end, hard-to-find cancel, confirm-shaming ("No thanks, I like paying more"), fake urgency, nagging that won't take no. These cost trust even when they lift a number.

If someone wants to keep one, make the case with evidence, not a lecture:

- Run a short test where people get caught by it, then tell them what happened and record their reaction. Show the clips to whoever decides.
- Collect complaints about it from support messages, reviews and cancel reasons.
- Offer an honest way to hit the same goal (clear value, a reminder, a real offer). The trick was often just the first idea someone had.

### 6. Rank and fix

Sort by severity, then by how many people the task affects. Problems run from a moment's confusion, to frustration and wasted time, to a deal breaker where the person gives up. For the business, worst means lost sign-ups or sales plus people leaving with a bad feeling about the product. For each problem write the smallest fix that makes it happen less or hurt less. Fixing does not always mean redesigning.

## Output

The filled `references/usability-findings-template.md`, worst first, plus a one-line verdict: ready for a test with people, or fix the top items first.

## Common mistakes

- **Reviewing like a careful reader.** Real people glance and click the first likely thing. Review at their speed.
- **Counting clicks instead of thinking.** Three easy clicks beat one confusing one.
- **Reviewing only the happy path.** Most confusion lives in empty and error states.
- **Writing fixes before describing the problem.** Say what happens first.
- **Treating a review as proof.** It's a best guess. Test the top problems with `watch-users-try`.
- **Redesigning everything.** The smallest change that removes the confusion wins.

## Stays human

- Which problems get fixed now and which wait.
- Any trade-off between a business goal and a dark pattern flag.

## Next step

- Test the fixes with people → `watch-users-try`. Wording problems → `write-screen-text` or `fix-error-messages`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
