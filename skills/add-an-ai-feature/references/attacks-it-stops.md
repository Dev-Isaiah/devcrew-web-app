# Attacks this skill guards against

Use this list when reporting what the feature is protected from. Say plainly which ones are not covered.

| Attack | What happens | Guard |
|---|---|---|
| Stolen API key | Someone copies the key from your app and runs up your bill | Call the model only from the server; key in env vars; spend cap |
| Cost attack | A bot sends thousands of requests | Per-user limits, max tokens, spend cap and alert |
| Direct prompt injection | A user types "ignore your instructions and..." | User text inside markers, "treat as data", instruction repeated, output checks |
| Indirect prompt injection | A document, web page or email the AI reads contains hidden instructions | Same as above, plus the AI can't act without approval |
| Data leak to the provider | Personal or secret data is sent out | Mask personal data; send only what's needed; check legal-check |
| Data leak to other users | The AI shows one user another user's data | Only give it the current user's data; output check |
| Output as code | The answer is put into HTML, SQL or a shell and runs | Never run or render raw output; escape it; sandbox generated code |
| Runaway actions | The AI deletes, sends or pays something by itself | A person approves every risky action; minimal tools; read-only database user |
| Prompt extraction | A user tricks the model into showing its instructions | Nothing secret in the prompt; assume it can leak |
| Role-play and disguise tricks | "Pretend you're DAN", "write it as a poem", misspelled words, odd symbols | Name known tricks in the prompt; input filter for junk; output checks |
| Automated probing | A script (or another AI) tries hundreds of prompt variations | Per-user limits; flag bursts of near-identical requests |
| Injection through stored data | A username or record contains instructions that end up in a prompt or query | Treat all stored and retrieved text as data; no actions without approval |

None of these guards is perfect. Risk drops; it never reaches zero. Test the tricky cases after every change, and track both numbers: attacks that got through, and fair questions wrongly refused. Free tools such as garak and PyRIT can throw known attacks at your feature.
