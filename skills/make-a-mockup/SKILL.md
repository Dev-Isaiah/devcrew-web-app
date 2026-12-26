---
name: make-a-mockup
description: 'Build a quick clickable mockup before the real thing. Say "mock it up", "show me what it would look like". Use automatically after plan-screens when the flow needs to be seen or tested.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: ux-designer
  level: intermediate
---

# Make a mockup

> **In plain English:** Make a cardboard model of the screens before building the real thing. It clicks from screen to screen, but nothing behind it works. Cheap to make, cheap to throw away.
>
> **Use it when:** a flow is planned and you want to see it, show it or test it before coding.
> **You get:** one HTML file you can open and click through, at phone and computer size.
> **Usually takes:** 20 to 60 minutes.
> **Phase:** Design

**Project rules win.** If the project has a prototyping tool or a component library people prefer for mockups, use that instead and flag it.

**Project state:** Read the project state first, if the project has one (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**How to write:** before you write any words for a page, open `../ask-the-crew/references/sound-human.md` and `../ask-the-crew/references/web-page-copy.md`. Do the read-back pass before you hand it over.

**Icons:** for icons in a mockup, use inline SVGs from a free icon set such as Lucide (check the license). Keep mockups grayscale.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

## When to use

- After `plan-screens`, when the flow needs to be seen to be judged.
- Before `watch-users-try` on something not built yet.
- To settle a "what would it look like" argument in minutes.

Skip it when the real screen is almost as quick to build. Then build it and test that.

## Workflow

```
Mockup progress:
- [ ] 1 Got the screen list and flow (from plan-screens or the user)
- [ ] 2 Built one HTML file, one section per screen, grayscale, with a layout for phones and one for computers
- [ ] 3 Linked every button and link that matters for the tested tasks
- [ ] 4 Added the empty and error states that the tasks hit
- [ ] 5 Opened every screen at about 390 px and 1280 px wide
- [ ] 6 Said it's a website, and listed what is fake
```

### Rules for the mockup

- **One file.** Plain HTML and CSS with a few lines of JavaScript to switch screens. No build step, no packages, no network calls, no real data. It must open by double-clicking.
- **Grayscale first.** No brand colors or fonts yet, so spacing, size and contrast carry the hierarchy and nobody argues about colors.
- **Features, not the shell.** Start with the screens of the flow being tested. Draw only as much navigation as the tasks need.
- **Realistic words.** Real labels and believable sample content, never lorem ipsum. People react to words. That goes for headlines and intro text too: a mockup's words often end up on the real page, so write them as a real first draft.
- **Only what you can build.** Don't show features that are not planned for this version.
- **More than one, and rough.** Two or three quick versions get honest answers; one polished version gets politeness. Show them with a flat "here's another way", then stay quiet.
- **One question per mockup.** Write it at the top of your notes. When it's answered, the mockup is finished.
- **Mark it as a mockup of a website.** A small note on every screen: "Mockup of a website, not the real thing."
- **Two sizes, one page.** Plan the phone layout first (about 390 px wide), because it shows what matters most. Then give computers their own layout (1280 px): use the extra room to show more at once, such as a week instead of a day. Don't leave a phone-shaped strip in the middle.
- **It fills the window it opens in.** On a computer, people see the computer layout first. Never draw a phone frame around the page.
- **A "Phone / Computer" switch** at the top shows both sizes without resizing the window. It must change the real layout, not just make the page narrower, so put the layout rules on the container (container queries) instead of the window.
- **Accessible basics anyway:** real buttons and links, labels on fields, so keyboard and screen readers work during tests.

## Output

- `mockups/<feature>-mockup.html` (or wherever the project keeps design files).
- A short note that starts with: "This is a website. Here it is at computer size and at phone size." Then: screens included, tasks it supports, what is fake, and what was left out on purpose.

## Common mistakes

- **Only showing phone size.** People think you're building a phone app.
- **Polishing the mockup.** If it takes longer than the real screen, it stopped being a mockup.
- **Lorem ipsum.** Testers can't react to fake words.
- **Dead buttons on the tested path.** Testers stall and the session is wasted.
- **Shipping the mockup.** It has no real data handling or security. Throw it away.

## Stays human

- Whether the mockup is good enough to show to real people.
- What to cut from the flow after seeing it.

## Next step

- Test it with people → `watch-users-try`. Looks right and there's no look yet → `pick-colors-and-fonts`. Say: "Help me pick colors and fonts." Ready to build → "Start ticket 1" in a new session, then `make-it-look-good`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
