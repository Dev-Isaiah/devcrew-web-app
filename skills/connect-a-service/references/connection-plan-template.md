# Connection plan: <service>

Used for: · Outage level: can't work / works with less / can wait · Date:

| Item | Plan |
|---|---|
| Calls we make | |
| Timeout per call | |
| Retry rule | which errors, how many tries, wait between |
| Safe to repeat? | idempotency key: yes / no |
| Circuit breaker | stop calling after __ failures for __ seconds |
| When down, users see | |
| Work that can wait goes to | queue / scheduled job |
| Webhooks | signature checked: yes · event IDs stored: yes · slow work in background: yes · daily sync: yes |
| Keys | env var names (no values): test ____ live ____ |
| Rate limits | |
| Logs and alert | |
| Our wrapper file | |
| Exit plan | other provider: ____ · effort: ____ |
