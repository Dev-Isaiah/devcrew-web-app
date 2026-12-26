---
name: legal-check
description: 'List your data and which laws to ask about. Say "are we compliant", "can we store this", "terms and privacy". Use automatically when adding a data field, table, form, upload or third-party service.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: privacy-engineer
---

# Legal check

> **In plain English:** Before you store a piece of data, find out which rules come with it. Compliance is like building codes: security is building the house well; compliance is knowing which code applies before you pour the foundation. Claude is the assistant who writes the list of questions for the inspector, not the inspector.
>
> **Use it when:** you are about to store or send a new kind of data, or sell to a new kind of customer.
> **You get:** a data inventory with classes, questions for the customer and a lawyer, and a decision record with blanks for people.
> **Usually takes:** 30 to 60 minutes for one feature; longer for a whole product.
> **Phase:** Plan

> **This is not legal advice, and Claude never decides compliance.** Claude inventories data, flags regimes worth asking about, and drafts questions. People decide whether a rule applies, what it requires, and what to claim: the business owner, the customer, and a lawyer.

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills include a data map, a classification, customer requirements or a recorded compliance decision, use and update those. Never override a recorded human decision; flag a conflict instead.

**Project state:** Read the project state first, if the project has one. When done, update it, adding any open decisions. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- A new field, table, form, upload, log or third-party service would store or send data.
- A new kind of customer: government (federal, state, local, law enforcement), schools, healthcare, finance, or people in other countries.
- An RFP, security questionnaire, contract or procurement form asks about compliance.
- Before the first paid contract, and when a customer asks "are you X compliant?"

Skip it for changes that store, send or log no new data.

## Workflow

Copy this checklist into the response and tick it off:

```
Compliance screen:
- [ ] 1. Inventory: every place the product stores or sends data (including free text, logs, backups, third parties)
- [ ] 2. Classify each item: allowed / needs review / never without a new decision
- [ ] 3. Regimes to ask about, written as questions (not conclusions)
- [ ] 4. Questions drafted for the customer and for a lawyer
- [ ] 5. Decision record drafted with blanks for the human decision
- [ ] 6. Check: no sentence says or implies "compliant", "not in scope" or "certified"; fix and re-check
```

### 1. Inventory

Read the schema, migrations, forms, API payloads and logging code where available. For each data item, list:
- what it is,
- where it's stored,
- who can see it,
- where it goes (third parties such as email, analytics, error tracking, AI services, backups).

Pay special attention to:
- **Free-text fields** (notes, comments, descriptions). Sensitive data sneaks in here without anyone deciding.
- **Logs and error trackers,** which often copy request bodies.
- **Sub-processors.**
- **Consent.** Where people say yes, keep the proof: what the words said that day, when, and that nothing ran before the yes. The right words can differ by country.

### 2. Classify

| Class | Meaning | Rule |
|---|---|---|
| **Allowed** | Ordinary business data the product was built for (catalog, prices, orders, account emails) | Store normally with access rules |
| **Needs review** | Personal or operational data that might bring rules with it (names and contact details of the customer's staff, IDs tied to a person, locations, anything tied to a case, patient or student) | Not stored until a person decides in writing |
| **Never without a new decision** | Data that clearly belongs to a regulated category (criminal records, health records, card numbers, government ID numbers, biometrics, children's data) | Out of bounds. Needs a new, dated decision with legal input |

Use `references/data-classification-template.md`. When unsure between two classes, pick the stricter one and add a question.

### 3. Regimes to ask about

Use `references/regime-questions.md` to match signals to regimes. Write each one as a question with the reason. Example: "The customer is a police department and the work-order form has a free-text field. Question: could anything typed there count as criminal justice information under the FBI CJIS Security Policy?"

Never write "X applies" or "X does not apply". Write "ask whether X applies, because ...".

### 4. Draft the questions

Split them by who can answer:
- **Customer:** what data they intend to put in, what their own policies and contracts require, which forms they need (for example an accessibility conformance report).
- **Lawyer:** whether a law applies, what it requires, notification duties, contract terms, what to claim publicly.
- **Owner:** business choices (store it or not, change hosts, pay for an audit).

### 5. Record the decision

Draft the decision record in the classification template, with blanks for:
- who decided,
- the date,
- what was decided,
- which answers it relied on,
- when to revisit.

Claude fills in the facts and questions. People fill in the decision.

### 6. Check, fix, re-check

Re-read the output. Remove or rephrase any sentence that:
- states a legal conclusion,
- promises compliance or certification,
- tells the user they are "fine".

Re-check until none remain.

## Output

- `references/data-classification-template.md` for the inventory, classes and decision record.
- `references/regime-questions.md` for the question bank.

Save them where the project keeps compliance or design docs (ask if unclear), so the next screen updates them instead of starting over.

## Common mistakes

- **Claiming "compliant" or "certified".** Some regimes have no certification at all, and a false claim invites trouble. Describe what you store and how you protect it instead.
- **Assuming the host's badge covers you.** A host's certifications describe the host's own controls. How you handle data and set access rules is still your responsibility. Whether the host's controls meet a customer's requirements is a question for the customer.
- **Letting free text collect sensitive data.** Nobody decided, but it's stored.
- **Forgetting logs, backups and third parties.** They hold copies too.
- **Treating Claude's summary as the answer.** It's a starting list of questions for people who can answer them.

## Stays human

Everything that decides anything:
- Whether any regime applies, and what it requires.
- Whether to store any "needs review" or "never" data.
- What to say in an RFP, on the website or in a contract.
- Signing any addendum, data processing agreement or contract.
- Choosing a host, paying for an audit, and whether to notify anyone after an incident.

## Next step

- Decided to store the data → `check-database` or `add-a-table` to build it with access rules.
- New way data flows in or out → `what-could-go-wrong` to look for security holes.
- Record the human decision with `save-a-decision`.
- Government customer (FedRAMP, GovRAMP, CJIS, CMMC, NIST 800-171) → stop and get advice from someone who knows that program before you promise anything. `references/regime-questions.md` has the first questions to ask.
- Cut what you collect and set delete dates → `collect-less-data`; a person asks for their data → `handle-data-requests`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
