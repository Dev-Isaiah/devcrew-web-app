# Postmortem: <incident name>

*A postmortem is a written review after an incident: what happened, why the system allowed it, and what we will change. Root cause means the underlying reason in the system, not the person who pressed the button.*

**Date of incident:** <yyyy-mm-dd> · **Severity:** SEV_ · **Author:** <name> · **Reviewed by:** <name> · **Status:** Draft / Reviewed

*Write this for any SEV1 or SEV2, any data loss, any rollback or manual intervention, and anything a user found before monitoring did. Anyone involved may ask for one; near misses get a short one. Draft within a few days and finish within a week while memories are fresh (the project may set its own deadline).*

*Blameless means: assume everyone involved, including Claude, acted in good faith with the information they had. Ask what in the system allowed this to happen, not who made the mistake. Use roles, not names, when describing actions. Ask "why did that make sense at the time?"; avoid "should have" and "could have". No customer names or personal data anywhere in this document.*

*Who to ask for input: whoever made the decisions involved, whoever noticed the problem, whoever responded and diagnosed it, and whoever was affected.*

## Summary

<Two or three sentences: what broke, for whom, for how long, and how it was fixed.>

## Impact

- **Who was affected:** <which customers or users, how many>
- **For how long:** <start time to resolved time>
- **What data:** <none / which data, and whether it was lost, corrupted or exposed>
- **What money:** <wrong totals, refunds, lost sales, or none>

## Detection

- How did we find out? <monitoring alert / a user / a teammate>
- How long from start to detection? <time>
- If a person found it before monitoring did, why did monitoring miss it?
- What signal (log line, metric, alert) would have shown it sooner? Each one becomes a "detect" action item.

## Timeline

*Build it from records (chat messages, deploy log, graph screenshots), not memory. Include paths tried that did not work and fixes considered but not used.*

| Time | What happened / what we did | Source (chat, log, graph) |
|---|---|---|
| | | |

## Root causes

*Usually more than one. Keep asking "why" until you reach something you can change in the system.*

1.
2.

## What went well

-

## What went wrong

-

## Where we got lucky

-

## Action items

| Action | Type (prevent / detect / recover) | Owner | Ticket | Due |
|---|---|---|---|---|
| Add a test or guard so this exact failure breaks CI | prevent | | | |
| Add or tune an alert so we'd see it sooner | detect | | | |
| Update the runbook with what we learned | recover | | | |

## Checklist changes

Which skill or project checklist gets a new rule because of this? <skill name and the rule>

## Review check

*A second person reviews before it is shared. An unreviewed postmortem is usually forgotten.*

- [ ] No sentence blames a person; no "should have" or "could have".
- [ ] The key records (chat, logs, graph screenshots) are saved or linked.
- [ ] Impact is stated in numbers where possible, and is complete (users, time, data, money).
- [ ] Root causes go deep enough to reach something in the system we can change.
- [ ] Every root cause has at least one action item.
- [ ] No action item says "be more careful" or "remember to"; each is a test, alert, check, review rule, doc change or practice run.
- [ ] Every action item has a type, an owner, a due date and a priority that matches the harm.
- [ ] No customer names or personal data.
- [ ] Shared with the people who need to know, and filed where past postmortems live.

---

*See also: Atlassian, "Blameless postmortems".*
