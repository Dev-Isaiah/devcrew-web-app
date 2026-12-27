# Threat model: <name>

Date, Author, Participants, Reviewed by, Status: Draft / Reviewed

## 1. What are we working on?
Scope, Out of scope, Assets:

```mermaid
flowchart LR
  subgraph internet
    u([1. User])
  end
  subgraph servers
    api[2. API]
  end
  u -- "3. form input" --> api
```

| Assumption | Impact if wrong | Who confirms | Follow-up, by when | Ticket |
|-|-|-|-|-|

## 2. What can go wrong?
| # | Element | STRIDE | Threat (who, what, gain) | Likelihood | Impact |
|-|-|-|-|-|-|

Exit check: <done / gaps>

## 3. What will we do about it?
| # | Response | Control | How verified | Bypass considered | Ticket / owner |
|-|-|-|-|-|-|

Accepted risks: <#, reason, owner with authority, revisit date>
Not defended against:
API notes: <we check; callers must check>

## 4. Did we do a good job?
- [ ] Diagram matches the code and covers every security decision
- [ ] Every boundary crossing considered, exit check met
- [ ] Every threat has a response and ticket; accepted risks are complete
- [ ] Every mitigation has a solid test and a bypass check
- [ ] Every assumption has an owner and date

Revisit when: <new boundary, data type, integration, major feature, release>
