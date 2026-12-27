---
name: legal-check
description: 'List your data and which laws to ask about. Say "are we compliant", "can we store this", "terms and privacy". Use automatically when adding a data field, table, form, upload or third-party service. Start this skill first when a request matches.'
---

# Legal check

**Not legal advice: Claude never decides compliance.** The owner, customer and lawyer do. Project rules win: use and update existing data maps, classifications and customer requirements. Never override a recorded human decision; flag conflicts. First read `../ask-the-crew/references/plain-talk.md` and the project state. At the end, add open decisions to the state.

Use for a new field, table, form, upload, log or outside service; a new kind of customer (government, school, health, finance, abroad); before an RFP, security questionnaire or contract; or "are you X compliant?". Skip if no new data is stored, sent or logged.

Copy the steps as a checklist and tick them off. Fill in `references/data-classification-template.md` and save it with compliance or design docs.

1. **Inventory.** Read schema, migrations, forms, API payloads, logging code, and what reaches email, analytics, error trackers, AI services and backups. Watch free text (sensitive data sneaks in) and logs that copy request bodies. For consent, keep proof of the exact words, time, and that nothing ran before the yes. Wording may vary by country.
2. **Classify.** If unsure, pick the stricter class and ask.
   - **Allowed:** ordinary business data the product is for (orders, account emails). Store with access rules.
   - **Needs review:** personal or operational data that may bring rules (staff contacts, personal IDs, locations, anything tied to a case, patient or student). Don't store until a person decides in writing.
   - **Never without a new dated decision and legal input:** any clearly regulated data, such as criminal or health records, card numbers, government IDs, biometrics, children's data.
3. **Match rules** with `references/regime-questions.md`. Write "ask whether X applies, because ...", never "X applies" or "X does not apply".
4. **Draft questions** by who answers. Customer: what they'll enter, policies, contracts, forms needed. Lawyer: whether a law applies, what it requires, notification duties, contract terms, public claims. Owner: store or not, change hosts, pay for an audit.
5. **Draft the decision record.** Leave decisions blank for people.
6. **Check.** Until none remain, remove legal conclusions, anything under "Never claim", "fine" and "not in scope".

**Never claim:** "compliant" or "certified" unless a named person decided it with written support; "CJIS certified" (none exists for vendors); that a host's certificate covers our product (ask the customer if the host's controls suffice); that a law doesn't apply, unless a lawyer said so in writing. Instead say what you store and how you protect it.

**People also decide:** what RFPs, contracts and the website say, signing, and incident notices.

**Next:** `save-a-decision`; `check-database` or `add-a-table` to store data; `what-could-go-wrong` for new data flows; `collect-less-data` to cut data and set delete dates; `handle-data-requests`. Before promising FedRAMP, GovRAMP, CJIS, CMMC or NIST 800-171, ask someone who knows the program.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
