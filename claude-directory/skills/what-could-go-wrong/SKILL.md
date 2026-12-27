---
name: what-could-go-wrong
description: 'Find security holes before you build. Say "what could go wrong", "threat model", "how could this be attacked". Use automatically before building login, payments, uploads, new tables or an outside connection. Start this skill first when a request matches.'
---

# What could go wrong

First read `../ask-the-crew/references/plain-talk.md`, then any project state. Project rules win: use and update existing security rules, data classification or threat model.

**When:** project start (whole system), each new feature (short pass), before release (model matches reality, every threat ticket handled). Covers anything new crossing a trust boundary. Skip if no data flow or permission changes.

**Match checks to risk.** Tiny changes (copy, styling): existing tests, `wrap-up`. Normal features: add `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text`, `check-accessibility` if screens change. Login, permissions, personal data, money or who sees what: add this skill, `security-check`, `check-database`.

Copy the steps as a checklist and tick them off.

## 1. What are we working on?
- **Scope** in 1-2 sentences, and what's out. Start from the whole system, then zoom in; separate feature models rarely fit together.
- **Assets:** data, abilities (send email, spend money), availability.
- **Diagram:** Mermaid data flow, not control flow, with every external entity, process, store and labeled flow numbered. Show who reads each store and what moves data between stores.
- **Trust boundaries** (subgraphs) where control or permissions change: accounts, machines, networks, browser vs server, each third party.
- "Sometimes HTTP": draw both; can an attacker force the weaker?
- Read the real code, config and schema. Record each assumption: impact if wrong, who confirms, who follows up by when.

## 2. What can go wrong?
Open `references/stride-prompts.md`. Start with flows crossing boundaries, then every element.
- Write who does what to which element and what they gain: "A user changes the ID and reads another company's invoices (flow 3)", not "IDOR risk".
- Record a threat once even if it fits two letters. Never skip one over its letter.
- Record mitigated threats too; test the control.
- Turn user stories into abuse stories: what attackers want, feasible before exotic.
- Ask the builder: "If you wanted to hack your own app, how would you?"
- Ten minutes on privacy: for each personal detail, who sees it, how long is it kept, would the person be surprised?
- **Done when** every element has a threat for each STRIDE letter that applies (about five per element). Then ask "what's not on this list?"

## 3. What will we do about it?
One response per threat:
- **Mitigate** (default): add a control.
- **Eliminate:** remove the feature, interface or data. An obscure URL doesn't count.
- **Transfer:** someone else carries it, in writing.
- **Accept:** reason, owner, revisit date and a written yes from someone with authority. Silence isn't a yes.

1. Rate likelihood and impact (High, Medium, Low) to order work.
2. Prefer controls the system enforces. Name how each is verified.
3. File every threat as a security-tagged ticket with two tests: the plain attack, and one way around the fix.
4. Bypass pass, after all first-order threats, never skipped: how is each control beaten, and what's the next easiest move? Bots try everyone.
5. List what the system deliberately does not defend against.

**Don't trust** the browser (prices, IDs and roles can be edited; re-check on the server), the internal network (services still need authentication) or front-end code to hide secrets. Table access rules fail silently: only a test with two different users proves isolation.

## 4. Did we do a good job?
Fill in `references/threat-model-template.md`, about one page plus the threat table. Fix and re-check until its section 4 checks pass. Save in source control with the design docs (ask if unclear).

**Theirs to decide:** accepting a risk and who owns it, what customer data is stored, disclosing an incident or weakness, who takes part (invite those who build and run it).

**Next:** `plan-the-build` for tickets, `save-a-decision` for accepted risks, `test-first` then `security-check` for fixes, `legal-check` for customer, personal or regulated data.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
