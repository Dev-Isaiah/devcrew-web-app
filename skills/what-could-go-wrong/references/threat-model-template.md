# Threat model: <feature or system name>

*Fill-in template used by `what-could-go-wrong` to write up a threat model (a one-page list of what could go wrong security-wise and what we'll do about each). A trust boundary is a line where data passes between things controlled by different people or permission levels. STRIDE letters: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.*

**Date:** <yyyy-mm-dd> · **Author:** <name> · **Participants:** <people who build and run it> · **Reviewed by:** <name> · **Status:** Draft / Reviewed

## 1. What are we working on?

**Scope:** <one or two sentences>
**Out of scope:** <what this model does not cover>

**Assets (what an attacker wants):**
- <e.g. customer records, prices, login sessions, ability to send email>

**Data flow diagram** (number every element; each trust boundary is a subgraph):

```mermaid
flowchart LR
  subgraph internet["Trust boundary: public internet"]
    user([1. User in browser])
  end
  subgraph app["Trust boundary: our servers"]
    api[2. API / server actions]
  end
  subgraph data["Trust boundary: database"]
    db[(3. Database)]
  end
  subgraph vendor["Trust boundary: third-party service"]
    ext([4. Email provider])
  end
  user -- "5. form input, session cookie" --> api
  api -- "6. SQL with row policies" --> db
  api -- "7. send email request" --> ext
```

**Assumptions:**

| Assumption | Impact if wrong | Who can confirm | Who follows up, by when | Ticket |
|---|---|---|---|---|
| | | | | |

## 2. What can go wrong?

Start with flows that cross a trust boundary. One threat per line; a threat may touch several elements.

| # | Element (number) | STRIDE | Threat (who does what, gaining what) | Likelihood (H/M/L) | Impact (H/M/L) |
|---|---|---|---|---|---|
| T1 | | | | | |
| T2 | | | | | |

**Exit check:** every "yes" box in the STRIDE-per-element table has at least one threat for every element (about five per element on average). <done / gaps: ...>

## 3. What are we going to do about it?

| # | Response (mitigate / eliminate / transfer / accept) | Control | How it's verified | Bypass considered (how could it be got around?) | Ticket / owner |
|---|---|---|---|---|---|
| T1 | | | | | |
| T2 | | | | | |

**Accepted risks:** <threat #, reason, owner with authority to accept, date to revisit>

**Non-requirements (what this system deliberately does not defend against):** <e.g. a fully compromised admin laptop>

**Notes for callers or customers (if this is an API or platform):** <checks we perform; checks callers must perform>

## 4. Did we do a good job?

- [ ] Diagram is complete, accurate, covers every security decision, and matches the code today
- [ ] Every boundary crossing has threats considered; exit check met
- [ ] Every threat has a response and a ticket; every accept has a reason, an owner and a revisit date
- [ ] Every mitigation has a verification and a bypass check
- [ ] Every assumption has an owner and a follow-up date

**Revisit this model when:** <new trust boundary, new data type, new integration, start of each major feature, before release to real users>

*See also: Adam Shostack's Four Question Framework; Microsoft SDL threat modeling and STRIDE-per-element.*
