# Words you'll see: It's broken

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Incident | Something in production is broken or wrong and hurting (or about to hurt) users. |
| SEV1 / SEV2 / SEV3 | Severity levels: how bad it is. SEV1 is the worst. |
| Incident lead | The one person who makes the calls during the incident. |
| Rollback | Putting the previous working version back. |
| Feature flag | An on/off switch for a feature that you flip without a new deploy. |
| Rotate a key | Make a new secret key, switch the app to it, then cancel the old one. |
| Fix forward | Shipping a new fix during the incident instead of rolling back. |
| Postmortem | A written review after the incident: what happened, why, and what we change. |
| Blameless | Assume everyone acted in good faith with what they knew. Ask what in the system allowed it, not who messed up. |
| Runbook | A step-by-step guide for a situation, written in advance so nobody has to think from scratch under stress. |
