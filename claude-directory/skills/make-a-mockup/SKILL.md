---
name: make-a-mockup
description: 'Build a quick clickable mockup before the real thing. Say "mock it up", "show me what it would look like". Use automatically after plan-screens when the flow needs to be seen or tested. Start this skill first when a request matches.'
---

# Make a mockup

Build one HTML file that clicks from screen to screen with nothing real behind it, to see, show or test a flow before coding. Project rules win: if the project has a prototyping tool or component library for mockups, use it and say so.

First read `../ask-the-crew/references/plain-talk.md` and read any project state. Before writing page words, read `sound-human.md` and `web-page-copy.md` in that same folder; do the read-back pass before handing over.

**Use** after `plan-screens`, before `watch-users-try` on something not built, or to settle "what would it look like". **Skip** if the real screen is almost as quick: build and test that.

Copy the steps as a checklist and tick them off.

1. Get the screen list and flow from `plan-screens` or the user.
2. Build one section per screen, in both layouts.
3. Link every button and link the tested tasks need. A dead one wastes the session.
4. Add the empty and error states the tasks hit.
5. Open every screen at about 390 px and 1280 px wide.
6. Say it's a website and list what is fake.

## Rules

- **One question per mockup.** Write it atop your notes. Once it's answered, stop.
- **One file.** Plain HTML and CSS, a little JavaScript to switch screens. No build step, packages, network calls or real data. Must open by double-clicking.
- **Grayscale.** No brand colors or fonts yet: spacing, size and contrast carry the hierarchy. Icons: inline SVGs from a free set (check the license).
- **Flow first.** Start with the tested screens. Draw only the navigation the tasks need.
- **Real words.** Real labels, believable sample content, no lorem ipsum. Write headlines and intros as a real first draft; they often ship.
- **Only what you can build** in this version's plan.
- **Two or three rough versions.** One polished version gets politeness. Show each with a flat "here's another way", then stay quiet. If it takes longer than the real screen, stop.
- **Note on every screen:** "Mockup of a website, not the real thing."
- **Two layouts.** Plan phone first, to show what matters most. Computers get their own layout showing more at once, not a phone-shaped strip. Never show only phone size: people think it's a phone app.
- **Fill the window.** On a computer, show the computer layout first. Never draw a phone frame.
- **"Phone / Computer" switch** at the top. It must change the real layout, not just the width: use container queries, not window ones.
- **Accessible basics:** real buttons and links, labeled fields, for keyboard and screen readers.
- **Never ship the mockup.** It has no real data handling or security. Throw it away.

## Output

- `mockups/<feature>-mockup.html`, or where the project keeps design files.
- A short note starting: "This is a website. Here it is at computer size and at phone size." Then: screens, tasks supported, what is fake, what was left out on purpose.

**Theirs to decide:** whether it's ready to show real people, and what to cut from the flow.

**Next:** test it: `watch-users-try`. No look yet: `pick-colors-and-fonts` (say "Help me pick colors and fonts."). Ready to build: "Start ticket 1" in a new session, then `make-it-look-good`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
