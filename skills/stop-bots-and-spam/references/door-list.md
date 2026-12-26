# Door list

| Door | Costs money per call? | Rate limit (IP / account) | Bot check | Other guard | Done |
|---|---|---|---|---|---|
| Sign-up | Email | | Turnstile | Email verification, honeypot | |
| Login | | Growing delay | After 3 failures | | |
| Password reset | Email | | Yes | Same message for unknown emails | |
| Contact form | Email | | Yes | Honeypot, size limit | |
| AI chat | Yes | | Login required | Token cap, spend alert | |
| Stripe webhook | | | n/a | Signature + timestamp check | |
