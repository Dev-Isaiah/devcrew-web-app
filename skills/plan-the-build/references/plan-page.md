# The plan page: one picture of the whole project

`docs/plan.html` is the page the owner looks at. It opens in a browser with a double click and shows three things: the path a person takes through the app, the milestones with "you are here", and the tickets of the current milestone with steps to follow.

Why it exists: many people think in pictures, and a long plan document hides the one thing to do now. `docs/v1.md` and the tickets still hold the full detail. This page only shows it.

## Who touches it

| When | Skill | Change |
|---|---|---|
| The plan is agreed | `new-project` | Create it: name, one line, the path, milestones by name, no tickets yet |
| Tickets are agreed | `plan-the-build` | Add tickets for the current milestone, titles only for later ones |
| Screens are planned | `plan-screens` | Make the path match the real screens |
| A ticket is closed | `wrap-up` or `is-it-done` | Mark it `done`, make the next one `now`, change `updated` |

## How to make it

1. Copy `plan-page-template.html` to `docs/plan.html`.
2. Change only the `PLAN` block at the top. Leave the rest alone.
3. Open it once, or read the block again: exactly one milestone is `now`, at most one ticket is `now`, and ticket numbers match the tracker.
4. Tell the person: "Open `docs/plan.html` to see your plan as a picture."

The font loads from Google Fonts when there's internet. Without it the page still works in a plain font.

## What goes in the block

- **`oneLine`:** two short sentences. Who does what.
- **`path`:** 3 to 6 screens, in the order the main person sees them. Titles start with what they do ("Pick a service"). Pick the closest `picture`: `list`, `times`, `form`, `done`, `text`, `cards` or `pay`. Use the app's real words, not "Item 1".
- **`milestones`:** what people can do when it's finished ("Customers can book"), not a layer ("Database").
- **Each ticket in the current milestone:**
  - `title`: a verb and what gets built. "Build the booking page".
  - `does`: one sentence on what the page or part does. "On this page, a customer picks a service, a day and a time, then presses Book."
  - `tryIt`: one thing to do in the app, starting with a small letter, because it follows "When Claude says it's ready,".
  - `lookFor`: the exact words or thing they should see.
  - `ifNot`: what to type when they don't see it, with no full stop at the end.
- **`later`:** a few ideas saved for later versions.

## Wording rules

- Say only what is being built. Never "sign-in works, but booking doesn't yet".
- No tool names, no dates that cause worry, no percentages.
- Each line fits on one row of a computer screen.
- No keys, passwords, or real customer details. This file is saved with the code.

A project with its own tracker board that people already read doesn't need this page. Offer it once.
