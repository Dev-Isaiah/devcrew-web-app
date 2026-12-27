# Readable code

After a yes, copy into the same rules file once:

```
Readable code:
- Exact names in business words, one per idea.
- Unit or danger in the name: priceCents, untrustedUrl.
- One job per function. Needs "and"? Split it.
- Problem cases first, leave early.
- Reuse the existing way; one per kind of thing.
- No mystery yes/no inputs: send("urgent"), not send(true).
- Exact types: allowed values, not any text.
- Notes say why, warn or cite; never repeat the code.
- No clever one-liners.
- Change only what the task needs. Bigger messes: "Later" list.
```

- Avoid `data`, `info`, `temp`, `handle`, `Manager`, `Helper`. Short names only within three lines.
- Rejoin pieces you keep jumping between.
- Give checked values (an email) their own type.
- Note says what a block does? Make it a named piece. Note says sorry? Fix the code.
- Main thing first, details below. Keep what changes together close.
- Tests: plain-sentence names, no ifs or loops.
- Unclear? Try a better name first.
