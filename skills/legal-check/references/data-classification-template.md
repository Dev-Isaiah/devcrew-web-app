# Data classification and decision record: <product or feature>

*A fill-in list of every piece of data the product stores or sends, which class it falls in, the open questions, and the decision people made. A sub-processor is a third party that handles customer data for you; a data processing agreement is the contract covering that.*

**Date:** <yyyy-mm-dd> · **Drafted by:** <name or "Claude, draft"> · **Decided by:** <name(s)> · **Status:** Draft / Decided

> Not legal advice. This record lists what we store and the questions we asked. Decisions are made by the people named below, with the customer and a lawyer where needed.

## 1. Data inventory

| # | Data item | Example value (fake) | Where stored | Who can see it | Sent to (third parties, logs, backups) | Free text? | Class |
|---|---|---|---|---|---|---|---|
| D1 | | | | | | yes / no | |
| D2 | | | | | | | |

**Sub-processors** (third parties that handle customer data for us):

| Service | What it receives | Data processing agreement on file? | Their compliance page checked (date) |
|---|---|---|---|
| | | yes / no | |

## 2. Classes

| Class | Meaning | Rule |
|---|---|---|
| **Allowed** | Ordinary business data the product was built for | Store normally with access rules |
| **Needs review** | Personal or operational data that might bring rules with it | Not stored until a dated written decision below |
| **Never without a new decision** | Data in a clearly regulated category (criminal records, health records, card numbers, government ID numbers, biometrics, children's data) | Out of bounds; a new decision with legal input is required |

When unsure, use the stricter class.

## 3. Free-text guardrails

- [ ] Each free-text field has a visible hint saying what not to type (for example: "No personal details, ID numbers or case information").
- [ ] Free text is kept out of logs and error trackers, or scrubbed.
- [ ] Someone reviews a sample of free text periodically for data that shouldn't be there.

## 4. Open questions

| # | Question | For (customer / lawyer / owner) | Why we're asking | Answer | Answered by, date |
|---|---|---|---|---|---|
| Q1 | | | | | |

## 5. Decision record

*Filled in by people, not Claude.*

| Item(s) | Decision (store / don't store / store with conditions) | Conditions | Relied on answers | Decided by | Date | Revisit when |
|---|---|---|---|---|---|---|
| | | | | | | |

## 6. Check before saving

- [ ] Every stored item is in the inventory with a class.
- [ ] No "needs review" item is stored without a row in section 5.
- [ ] No "never" item is stored at all.
- [ ] No sentence in this record claims compliance, certification or "not in scope" unless a named person decided it, citing their source.

---

*See also: data minimization and inventory practice common to privacy frameworks (see the EU Commission's data protection overview); Supabase "Shared Responsibility Model" as an example of host versus customer duties.*
