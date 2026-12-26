---
name: what-could-go-wrong
description: 'Find security holes before you build. Say "what could go wrong", "threat model", "how could this be attacked". Use automatically before building login, payments, uploads, new tables or an outside connection.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: security-architect
---

# What could go wrong (threat modeling)

> **In plain English:** Find security design flaws on paper, where fixing them costs minutes instead of a customer. It's walking the floor plan with a burglar's eyes before anyone moves in: where are the doors, what's worth stealing, and how would you get in?
>
> **Use it when:** something new lets data cross between people, systems or permission levels (a login, an API, an upload, a third-party service).
> **You get:** a one-page threat model: diagram, list of threats, a response and ticket for each, and the tests that prove the fixes.
> **Usually takes:** 30 to 90 minutes for a feature; longer for a whole system.
> **Phase:** Plan, Design, Ship

**Project rules win.** If the project's `CLAUDE.md`, docs or project skills define security rules, a data classification or an existing threat model, use and update those instead of starting fresh.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md` (the tracker if one is connected, otherwise a file).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## When to use

- Something new crosses a trust boundary: browser to server, app to database, your site to another site's iframe, your code to a third-party API or cloud service.
- A new table, endpoint, auth or account recovery flow, webhook (a call another service makes to your app), file upload, payment step or admin feature.
- Three moments in a project:
  1. At the start (the whole system).
  2. As each feature begins (a short, focused pass).
  3. Just before release (check the model still matches reality and every threat ticket was handled).

Skip it for changes that touch no data flow or permission (copy edits, styling, pure refactors).

**Match checks to risk.** Running every skill on every change is itself a problem: it buries the important checks.

| Size of change | Run |
|---|---|
| Tiny (copy, styling, config typo) | tests that already exist + `wrap-up` |
| Normal feature | + `test-first`, `is-it-done`, plus `plan-screens`, `write-screen-text` and `check-accessibility` if it changes screens |
| Touches login, permissions, personal data, money, or which customer sees what | + `what-could-go-wrong`, `security-check`, `check-database` |

## Workflow

The method is Adam Shostack's four questions. Copy this checklist into the response and tick it off:

```
Threat model progress:
- [ ] Q1 What are we working on? (scope, assets, numbered diagram, trust boundaries, assumptions)
- [ ] Q2 What can go wrong? (STRIDE-per-element, starting at trust boundaries; meet exit criteria)
- [ ] Q3 What are we going to do about it? (one response per threat, a ticket each, then bypass pass)
- [ ] Q4 Did we do a good job? (model check, ticket check, test check; fix gaps; re-check)
- [ ] Written up using references/threat-model-template.md
```

### Q1: What are we working on?

1. **Scope.** State it in one or two sentences, plus what is out of scope. Start from the highest-level view of the whole system, then zoom in. Threat models stitched together from separate feature models tend not to fit.
2. **Assets** (what an attacker wants): data (customer records, prices, credentials, tokens), abilities (send email, spend money, change permissions), and availability. Anywhere there is money, data or more than one permission level, assume someone will try to steal, see or climb.
3. **Diagram.** Draw a data flow diagram in Mermaid (a text format that renders as a diagram) with four kinds of element:
   - External entities: people and other systems.
   - Processes: your code.
   - Data stores: databases, buckets, caches, logs.
   - Data flows: arrows labeled with what moves.

   **Number every element** so threats can point at it.
4. **Trust boundaries.** Mark each one with a subgraph (a box around elements). Draw one wherever a different person or organization controls what's inside, or permissions change: user accounts, machines, networks, your company vs a vendor or cloud provider, your server vs the user's browser. Third-party pieces (analytics, ads, CDN scripts, auth or payment providers) get their own boundary.
5. **Diagram rules:**
   - Show data flow, not control flow (what data moves, not which function calls which).
   - If a flow is "sometimes X, sometimes Y" (HTTPS, or HTTP as a fallback), draw both and ask whether an attacker can force the weaker one.
   - No data sinks: show who reads what gets written.
   - Data never moves between stores by itself: draw the process that moves it.
   - If the diagram gets too dense to read, split it into sub-diagrams.
6. **Read the real thing.** Read the actual code, config and schema where available rather than guessing. Record every **assumption** with its impact if wrong, who can confirm it, and who follows up by when.

### Q2: What can go wrong?

Start with the flows that cross trust boundaries (threats cluster there). Then go element by element, breadth first (a quick pass across the whole diagram before going deep anywhere). Use `references/stride-prompts.md` for the questions per category, which letters apply to which element, and extra prompts for accounts, APIs and cloud.

| Letter | Threat | What it breaks |
|---|---|---|
| S | Spoofing: pretending to be someone or something else | Authentication (knowing who someone is) |
| T | Tampering: changing data or code without permission | Integrity (data stays correct) |
| R | Repudiation: doing something and being able to deny it | Non-repudiation (an audit trail proves who did what) |
| I | Information disclosure: data reaching someone who shouldn't see it | Confidentiality |
| D | Denial of service: making it slow or unavailable | Availability |
| E | Elevation of privilege: gaining abilities you weren't given | Authorization (what someone may do) |

Write each threat as a concrete sentence: *who* does *what* to *which element (by number)*, and *what they gain*. "A signed-in user from company A changes the ID in the request and reads company B's invoices (flow 3)" beats "IDOR risk" (insecure direct object reference: swapping an ID to reach someone else's record).

- **STRIDE is a prompt, not a filing system.** If a threat could be two letters, write it down once and move on. Never skip a threat because it belongs to a different letter than the one you're on.
- **Record threats even if already mitigated.** The existing control becomes something to test.
- **Turn user stories into abuse stories:** "a customer can edit their order" becomes "what if they edit someone else's, or edit it after it shipped?"
- **Focus on feasible threats** (an unpatched library, a guessed ID) before exotic ones (a tampered chip).
- **Ask the builder: "If you wanted to hack your own app, how would you?"** People know, and nobody asks them.
- **Take ten minutes for privacy:** for each kind of personal detail in the drawing, who can see it, how long do we keep it, would the person be surprised?

**Exit criteria.** You're not done until every box in the STRIDE-per-element table has at least one threat (roughly five per element across the diagram). Meeting this means you are probably not missing a whole category. It does not prove you found everything.

### Q3: What are we going to do about it?

Give every threat exactly one response:

| Response | Meaning | Example |
|---|---|---|
| Mitigate | Add a control that makes it hard or impossible (the default choice) | Row-level access policy plus a test proving it |
| Eliminate | Remove the feature, interface or data so the threat is gone | Don't store the field at all; drop the web admin page. An obscure URL does not eliminate anything |
| Transfer | Someone else carries it, in writing | Payment processor handles card data |
| Accept | Live with it, with a stated reason, an owner and a revisit date | Low-value, rate-limited, logged |

1. Rate each threat's likelihood and impact (High, Medium, Low) to set the order of work. Elevation of privilege is usually near the top; denial of service often lower, but judge each one.
2. Prefer controls the system enforces (database policies, server-side validation, platform settings) over ones that depend on people remembering. For each mitigation, name how it will be verified (a test, a config check, a scan).
3. File every threat as a ticket (tagged security) so it goes through normal tracking rather than living only in this document.
   Each threat gets **two tests**: the plain attack, and one way around your fix.
4. **Bypass pass (second-order threats).** For each mitigation, ask how an attacker would get around it, and what their next easiest move is once it's in place. Handle all first-order threats before chasing bypasses, but do both. "We only need to be harder than the next target" is not an ending: automated attackers try everyone.
5. Write down what the system deliberately does **not** defend against (non-requirements). For an API, write what checks it performs and what callers must check themselves.

### Q4: Did we do a good job?

Check, then fix and re-check until all pass:

- [ ] **Model:** the diagram is complete, accurate, covers every security decision made, and could be the starting point for the next version unchanged.
- [ ] Every trust boundary crossing has threats considered; every STRIDE-per-element box has at least one threat.
- [ ] Every threat has a response and a ticket; every "accept" has a reason, a named owner with authority to accept it, and a revisit date.
- [ ] Every mitigation has a test or check, as solid as the project's other tests, and its bypass has been considered.
- [ ] Every assumption has an owner and a follow-up date.
- [ ] The model lists what would make it out of date (new boundary, new data type, new integration).

## Output

Write the result with `references/threat-model-template.md`. Keep it to about one page plus the threat table. Save it where the project keeps design docs (ask if unclear), ideally in source control next to the code, so the next review updates it instead of starting over.

## Common mistakes

- **Listing vulnerabilities instead of threats.** Start from what an attacker wants and how, not from a scanner's categories.
- **Taking silence as a yes.** Nobody objecting isn't the same as someone agreeing to live with a risk. Get it in words.
- **Stopping when the list looks finished.** End with one more question: "what's not on this list?"
- **Arguing about which STRIDE letter a threat is.** Record it and keep going.
- **Trusting the browser.** Anything sent from a client (prices, IDs, roles, "isAdmin") can be edited, and the other end may not be a browser at all. Recompute or re-check on the server.
- **"It's on the internal network, so it's safe."** Network isolation wears away over time. Internal services still need authentication and checks.
- **"The table has access rules, so it's safe."** A rule can be wrong and fail silently. Only a test with two different users proves isolation.
- **Treating secrets in front-end code as hidden.** Minified code is readable. Secrets stay on the server.
- **Stopping at the first control.** Attackers go around mitigations; do the bypass pass.
- **Letting tools replace thinking.** Scanners catch known patterns, not design flaws like "the popup decides the price".

## Stays human

Claude drafts and challenges. People decide:
- Accepting a risk, and who owns it (in writing, by someone with the authority to accept it).
- Anything about what customer data may be stored (see `legal-check`).
- Whether and how an incident or weakness is disclosed.
- Who from the team takes part. The people who build and run the system usually know the scariest threats (the forgotten admin tool, the debug endpoint), so invite them rather than modeling alone.

## Next step

- Threat tickets go into the plan → `plan-the-build`. Accepted risks worth remembering → `save-a-decision`.
- Building the mitigations → `test-first` for their tests, then `security-check` on the code.
- New personal or regulated data in the model → `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
