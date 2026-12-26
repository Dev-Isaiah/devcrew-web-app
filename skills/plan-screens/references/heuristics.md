# Heuristics check: Nielsen's 10 usability heuristics

*This is the review checklist for step 7 of the `plan-screens` skill. Heuristics are rules of thumb for usable screens. Use it to check a flow sketch or built screens for likely problems without users.*

## Contents
- How to run the check
- The 10 heuristics, paraphrased, with check questions
- Drop-in test (navigation)
- Courtesy check (goodwill)
- Severity scale

## How to run the check

1. Walk each screen and each state (empty, loading, error, success, partial) from the flow sketch, or each built screen in a preview.
2. For every problem, write what happens (not the fix), the screen and state, the heuristic number, and a severity from 0 to 4.
3. Fix the sketch or ticket the code change. Re-check until no severity 3 or 4 remains.

These are rules of thumb, not a test with users. A heuristics check finds likely problems quickly; a usability test (see `watch-users-try`) shows which ones really trip people up.

## The 10 heuristics

**1. Show what's happening (visibility of system status)**
- Does every action give quick feedback (saved, sending, loading, done)?
- Can the user tell where they are in a multi-step flow?

**2. Speak the user's language (match between the system and the real world)**
- Are labels in words users would use, not internal or technical names?
- Do things appear in the order users expect from the real task?

**3. Let people back out (user control and freedom)**
- Is there a clear way to go back, cancel, close or undo?
- Does leaving keep their work, or clearly warn before discarding it?

**4. Be consistent (consistency and standards)**
- Do the same words, icons and actions mean the same thing everywhere?
- Does it follow conventions users know from other products and the platform?

**5. Prevent errors (error prevention)**
- Are risky or irreversible actions confirmed, or undoable?
- Do defaults, constraints and suggestions stop mistakes before they happen?

**6. Show, don't make people remember (recognition rather than recall)**
- Are options, earlier choices and needed information visible when they're needed?
- Does the user have to remember anything from a previous screen?

**7. Support speed for experienced users (flexibility and efficiency of use)**
- Are there shortcuts (keyboard, defaults, recent items, bulk actions that act on many items at once) that don't get in a newcomer's way?

**8. Keep only what matters (aesthetic and minimalist design)**
- Does every element on the screen help with its one job?
- Is anything competing with the primary action for attention?

**9. Help people fix errors (recognize, diagnose and recover from errors)**
- Do error messages say, in plain words, what went wrong and how to fix it?
- Is the user's input kept after an error?

**10. Offer help in context (help and documentation)**
- If a step needs explaining, is short help right there, where the question comes up?
- Would the screen still work if nobody read that help? Most people won't.

## Drop-in test (navigation)

Most people don't arrive through the front page. A link, a notification or a bookmark drops them on a screen deep inside the app. Pick a few deep screens from the sketch and look at each one for a couple of seconds. Can you answer these right away?

1. What product or app is this?
2. What screen am I on? (A visible name that matches what was clicked to get here.)
3. What are the main sections?
4. What are my options from here?
5. Where am I in the bigger picture? (A "you are here" cue strong enough to notice.)
6. How can I search, if the product has search?

Any question that needs more than a glance is a problem to log. On form and checkout steps, 3 and 6 may be deliberately hidden to keep focus; that's fine if it's a choice.

## Courtesy check (goodwill)

Every visit starts with a limited supply of patience and trust. Each annoyance drains it, sometimes all at once (a huge form on first contact can do it), and considerate touches refill it. For each screen, check:

- [ ] Nothing people want is hidden: prices, fees, delivery costs, contact or help options.
- [ ] Input isn't rejected over formatting the code could clean up (spaces, dashes, brackets, capitals).
- [ ] Only information needed for this task is asked for.
- [ ] The few things most people came to do are the easiest things on the screen, with nothing decorative in the way.
- [ ] Steps are saved wherever possible (pre-filled values, direct links instead of "copy this number").
- [ ] Errors have an obvious, graceful way back.
- [ ] Where we can't do what they want, the screen says so plainly and apologizes.

Some of these may be broken on purpose for a business reason; that's the owner's call, but it should be a conscious one, logged as a finding.

## Severity scale

| Rating | Meaning |
|---|---|
| 0 | Not a usability problem |
| 1 | Cosmetic: fix if there's spare time |
| 2 | Minor: low priority |
| 3 | Major: important to fix, high priority |
| 4 | Catastrophe: fix before release |

Consider how often it happens, how hard it is to get past, and whether it keeps bothering people. Ratings from one person are shaky; if possible, have two or three people rate independently and compare.

---
*See also: Jakob Nielsen, "10 Usability Heuristics for User Interface Design" and "Severity Ratings for Usability Problems" (Nielsen Norman Group). Paraphrased; see the original for full descriptions and examples.*
