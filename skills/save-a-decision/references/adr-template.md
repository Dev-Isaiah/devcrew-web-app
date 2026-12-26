# ADR template

A fill-in template for an Architecture Decision Record (ADR: a short file that captures one decision and why), plus an index template and two worked examples.

Terms used below: to **supersede** an ADR is to replace it with a newer one and mark the old one "Superseded by". **Deprecated** means it no longer applies and nothing replaced it. **Floating-point** numbers are the default decimal numbers in most languages; they can't store most cent values exactly. A **minor unit** is the smallest unit of a currency (cents for dollars).

## Contents
- Blank template (copy this)
- Decision log index template
- Worked example: store money as integer cents
- Worked example: the superseding pattern

## Blank template (copy this)

Save as `docs/decisions/NNNN-short-title-with-dashes.md` unless the project uses another folder.

```markdown
# ADR-NNNN: <Short noun phrase naming the decision>

| | |
|---|---|
| **Status** | Proposed / Accepted / Rejected / Deprecated on YYYY-MM-DD / Superseded by [ADR-XXXX](link) on YYYY-MM-DD |
| **Date** | YYYY-MM-DD |
| **Deciders** | <names or roles> |
| **Related** | <ticket, earlier ADR ("Supersedes ADR-XXXX"), design doc> |
| **In one line** | We will <the decision in one sentence>. |

## Context

<What problem forced a choice, and what forces pull in different directions
(technical, cost, people, deadlines, legal)? Neutral, as it was before deciding.
Written for someone who was not in the discussion: explain acronyms and
internal names, link background instead of saying "as discussed".
Mark any gap as [TODO: ask <who> about <what>].>

## Decision

We will <specific action>. <Enough detail that someone could check code against it.>

## Alternatives considered

| Option | Pros | Cons | Why not chosen |
|---|---|---|---|
| <option A> | | | |
| <option B> | | | |
| <chosen option> | | | (chosen) |

## Consequences

- **Good:** <what gets easier>
- **Cost:** <what gets harder, what we must now always do>
- **Conflicts found:** <existing code or docs that disagree, or "none">
- **Follow-up:** <tickets for migration, checks, docs>

## How we check it (optional)

<A test, lint rule, CI step or review checklist item that catches violations.>
```

## Decision log index template

Save as `docs/decisions/README.md` (or wherever the project's index lives). One row per ADR, newest at the bottom. Once the log passes about 20 rows, add an "Area" column (billing, auth, data...) so readers can scan by topic.

```markdown
# Decision log

| # | Decision | Status | Date |
|---|---|---|---|
| [0001](0001-store-money-as-integer-cents.md) | Store money as integer cents | Accepted | YYYY-MM-DD |
| [0002](0002-...) | ... | Superseded by 0005 | YYYY-MM-DD |
```

## Worked example: store money as integer cents

```markdown
# ADR-0001: Store money as integer cents

| | |
|---|---|
| **Status** | Accepted |
| **Date** | YYYY-MM-DD |
| **Deciders** | Lead developer, product owner |
| **Related** | Ticket for the quote builder's totals |
| **In one line** | We will store and calculate all money as whole-number cents. |

## Context

The quote builder adds up many line items (parts, labor, fees) and a saved
quote later becomes an order and an invoice. Floating-point numbers cannot
store most decimal cents exactly (in JavaScript, 0.1 + 0.2 is not exactly 0.3),
so totals can drift by a cent after many additions. A one-cent difference
between a quote and its invoice causes real trouble for a buyer's accounting
team. Prices pass through several places: the product catalog file, the API,
the database and the screen, so every layer must agree on one unit.

## Decision

We will store, send and calculate every money amount as a whole number of
cents (for example $1,249.99 is 124999). Money field names end in "Cents"
(or "_cents" in the database). Any multiplication that can produce a fraction
(hours times hourly rate, a percentage discount) is rounded once per line,
half away from zero, before adding. Conversion to dollars happens only for
display, in one shared formatting function.

## Alternatives considered

| Option | Pros | Cons | Why not chosen |
|---|---|---|---|
| Plain floating-point dollars | Simple, readable | Rounding errors in sums | Totals can drift by a cent |
| Database decimal type plus a decimal library in code | Exact, common in accounting | Two representations, a library everywhere, easy to slip back to floats | More moving parts for no gain at this scale |
| Integer cents | Exact, fast, identical in JSON, code and database | Must format for display; every division needs a written rounding rule | (chosen) |

## Consequences

- **Good:** sums are exact; every layer uses one unit; tests compare with plain equality.
- **Cost:** every display goes through the shared formatter; each new percentage
  rule needs its rounding written down; very large amounts must stay within
  the integer type's safe range.
- **Conflicts found:** one older table stores a price as a decimal column.
  Migrate it (follow-up ticket).
- **Follow-up:** add a check that flags new money columns that are not integer
  and not named with the cents suffix.

## How we check it

Input validation requires money fields to be whole, non-negative integers.
Code review rejects floats or decimal types for money.
```

## Worked example: the superseding pattern

Suppose a year later the product starts selling in a currency with no minor unit, so "cents" no longer fits every price.

1. New file `0009-store-money-in-minor-units-with-currency.md`, status Proposed, "Related: Supersedes ADR-0001". Its context says what changed (a second currency) and why ADR-0001 no longer fits.
2. Once accepted, ADR-0001's status becomes "Superseded by [ADR-0009](0009-store-money-in-minor-units-with-currency.md) on YYYY-MM-DD". Its body is not edited.
3. Both rows in the index are updated.

Anyone reading ADR-0001 later sees that it was right for its time, and where to find the current rule.

*See also: MADR "Considered Options" and status list, https://adr.github.io/madr/; Microsoft ISE Code With Engineering Playbook, Decision Log, <https://microsoft.github.io/code-with-engineering-playbook/design/design-reviews/decision-log/>.*
