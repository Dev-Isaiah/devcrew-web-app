# Screen flow: <flow name>

*This is the fill-in template for the `plan-screens` skill. Copy it before coding a new flow (the path a person takes across screens to finish a goal). A worked example sits at the bottom.*

## Contents
- How the pieces relate (cheapest to most expensive)
- 1 to 8: the blank template
- Worked example: a sales rep configures a product and saves it to a quote

*Fill this in BEFORE writing code for a new flow. Plain text is fine; add a photo of a paper sketch if you have one. Save it next to the feature so reviews can check screens against it.*

## How the pieces relate

| Step | What it is | Typical tools | Rough time |
|---|---|---|---|
| 1. Task flow | Boxes and arrows: steps and decisions, no layout | This file, paper, a Mermaid diagram (a flowchart written as plain text) | 1 to 3 hours per user goal |
| 2. Wireframes (low fidelity) | Rough boxes per screen: what goes where | Paper, whiteboard, a sketching tool | 1 to 2 hours |
| 3. Wireflow | Wireframes joined by arrows showing what each click does | Same as above | 1 hour |
| 4. Clickable prototype | Linked screens you can click, real labels, fake data | A design tool, or throwaway HTML | Half a day to a day |
| 5. Code | The real thing | The project's stack | Days |

*Move to the next step only after the current one has been checked by a user or a domain expert.*

## 1. Flow summary

| Field | Value |
|---|---|
| Flow name | |
| User and goal | *Who, and what are they trying to get done, in their words?* |
| Starts from (entry) | |
| Ends at (exit) | *Include the "gave up" or "closed without saving" exit* |
| Related tickets | |
| Research behind it | *Link interview themes or test findings, or say "guess, to validate"* |

## 2. Task flow

*Common path first, then branches. Use IF lines for decisions. Mark risky steps (irreversible, money, delete, send).*

```
1.
2.
   IF ___ -> go to __
3.
```

## 3. Screens list

*One job per screen, written as a verb phrase. One primary action. The screen's visible name matches the words of the link or button that leads to it.*

| # | Screen | Type (overview / focus / make / do) | Its one job | Primary action | Other ways out (and what happens to unsaved work) |
|---|---|---|---|---|---|
| S1 | | | | | |
| S2 | | | | | |

## 4. States for each screen

*A state is what the screen shows in a given situation: empty (no data yet), loading, error, success, or partial (some data or some parts failed).*

| Screen | Empty | Loading | Error | Success | Partial |
|---|---|---|---|---|---|
| S1 | | | | | |
| S2 | | | | | |

*Also where relevant: no permission, offline or slow, very long content, session expired.*

## 5. Accessibility notes

- Keyboard order on each screen, and how to close or go back:
- Focus (which element the keyboard is on): where it lands when a screen or dialog opens, and where it returns on close:
- Anything shown by color that also needs text or shape:
- Targets smaller than 24 by 24 CSS px (should be none):
- Labels needed (icon-only buttons, "Change" links with hidden text):
- Status messages that must be announced by screen readers (software that reads the screen aloud) (saved, errors, result counts):
- Works at 200% zoom and on a narrow screen?
- Reading order matches visual order; every field has a tied label; skip link (a "Skip to main content" link) where navigation repeats:
- Links, headings and buttons start with the key word:

## 6. Wireframe descriptions (low fidelity)

*Regions top to bottom. No colors, fonts or pixel sizes. Mark the one or two most prominent things, group related items, and note the "you are here" cue.*

```
S1 <screen name>
- Heading:
- Supporting text:
- Main content:
- Primary action:
- Secondary:
```

## 7. Heuristics check

*Use `heuristics.md` (rules of thumb for usable screens): the 10 heuristics, the drop-in test on a few deep screens, and the courtesy check. Fix and re-check until no severity 3 or 4 remains.*

| # | Screen / state | Heuristic # (or trunk / courtesy) | Problem | Severity 0 to 4 | Fix in sketch |
|---|---|---|---|---|---|
| H1 | | | | | |

## 8. Open questions

-

---

## Worked example: configure a product and save it to a quote

### 1. Flow summary

| Field | Value |
|---|---|
| Flow name | Rep configures a desk and saves it to a quote |
| User and goal | Sales rep. "Price this setup for the customer so I can send it today." |
| Starts from (entry) | Quote record in the sales app, "Configure product" button opens a full-screen dialog |
| Ends at (exit) | Dialog closes and the quote shows line items and a server-calculated total. Or: rep closes without saving and nothing changes. |
| Research behind it | Guess, to validate in interviews |

### 2. Task flow

```
1. Rep clicks "Configure product" on a quote.
2. Dialog opens. IF the quote already has a configuration -> open at the summary (S4).
3. Rep confirms the base product and catalog version.
4. Rep works through option groups in order: frame -> desktop -> accessories.
   IF an option conflicts with an earlier choice -> explain why and offer a compatible one.
5. Rep reviews the summary: items, labor, total.
   IF something is wrong -> "Change" returns to that group, then back to the summary.
6. Rep clicks "Save to quote" (risky: updates what the customer will see). Dialog closes.
```

### 3. Screens list

| # | Screen | Its one job | Primary action | Other ways out |
|---|---|---|---|---|
| S1 | Product | Confirm which product and catalog version this is for | Continue | Close (nothing saved) |
| S2 | Option group | Pick options for one group | Continue | Back; Close asks "Save draft?" |
| S3 | Conflict notice (inline) | Explain why two options can't be combined and offer the fix | Use compatible option | Keep previous choice |
| S4 | Summary (check answers) | Confirm every choice and the price before saving | Save to quote | "Change" per group; Close |
| S5 | Saved | Confirm the quote was updated and hand back | Return to quote | None |

### 4. States

| Screen | Empty | Loading | Error | Success | Partial |
|---|---|---|---|---|---|
| S1 | No catalog published: "No catalog yet. Ask an admin to publish one." | Skeleton rows | "Couldn't load the catalog. Try again." with retry | Product and version shown | n/a |
| S2 | Group has no options for this product: skipped, noted on S4 | Options load with placeholders | One option failed to price: row says "Price unavailable"; Continue allowed; flagged on S4 | Selected option has outline plus "Selected" label | Some groups done: progress shows which remain |
| S4 | Nothing chosen: "No options chosen yet" and a link to start | "Calculating price..." | Price failed: total hidden, Save disabled, reason shown | Items, labor and total | Some prices unavailable: listed at top, Save disabled until resolved |
| S5 | n/a | "Saving..." on the button | Save failed: stay on S4, keep every choice, show reason | "Saved to quote Q-____" | n/a |

### 5. Accessibility notes

- Tab moves through option rows; Enter or Space selects; Escape asks before closing the dialog.
- Focus lands on the step heading when the step changes, and returns to "Configure product" when the dialog closes.
- Selection shows outline plus a "Selected" text label, never color alone.
- "Change" links carry hidden text such as "Change frame".
- "Saved" and price errors are announced as status messages.
- Option rows at least 44 px tall for touch use.

### 6. Wireframe description (S4)

```
S4 Summary
- Heading: "Check your quote"
- One section per group: chosen items, each with a "Change" link
- Labor line, then total (large, right-aligned)
- Primary: Save to quote · Secondary: Close
```

### 8. Open questions

- Do reps think in this group order, or in the order of the customer's request?
- Should the summary show labor hours, or only labor cost?
- What happens if the sales app session expires mid-configuration?

---
*See also: 18F Methods "Task Flow Analysis" and "Prototyping"; NN/g "Wireflows" and "UX Prototypes: Low Fidelity vs. High Fidelity"; GOV.UK Design System "Question pages" and "Check answers" patterns; Scott Hurff's "UI stack" (empty, loading, partial, error, ideal states); W3C WCAG quick reference.*
