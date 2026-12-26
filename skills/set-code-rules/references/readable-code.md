# Readable code: the ten lines

Code is read far more often than it is written. These are habits while writing, not a separate pass. Copy the short list into the project's `CLAUDE.md`; the table is for when someone asks why.

```
Readable code (follow while writing, no separate clean-up pass):
- Names say exactly what the thing is, in the business's own words. One word per idea.
- Put the unit or the danger in the name: delaySeconds, priceCents, untrustedUrl.
- One function does one job. If you need "and" to describe it, split it.
- Deal with the problem cases first and leave early. Keep the normal path flat.
- One way of doing each kind of thing. Look for the existing way before adding a second.
- No mystery yes/no inputs: send("urgent"), not send(true).
- Exact types over loose ones: a list of allowed values, not any text.
- Notes say why, warn about a trap, or give the source. They never repeat the code.
- No clever one-liners. If it takes two reads, make it plainer.
- Change only what the task needs. Bigger messes go on the "Later" list.
```

| Line | Why, and where to stop |
|---|---|
| Exact names | `data`, `info`, `temp`, `handle`, `Manager` and `Helper` say nothing. A longer clear name beats a short vague one; a short name is fine when it lives for three lines |
| Unit or danger | Mixing seconds with milliseconds, or cents with dollars, is a real and expensive kind of bug. A name catches it at a glance |
| One job | Split until each piece has a name that is easier to read than its code, then stop. If you keep jumping between two pieces to follow them, join them again |
| Problem cases first | The reader can forget each problem once it is handled |
| One way | Two ways of fetching data or showing errors make a reader wonder what the difference is. There usually isn't one |
| Yes/no inputs | Nobody reading the call can tell what `true` means |
| Exact types | A wrong type stops the build. A wrong comment just sits there and lies. A checked email can have its own type, so nobody passes unchecked text by mistake |
| Notes | A comment that says what a block does is a hint: make the block a named piece. A comment that says sorry for the code means fix the code |
| Order | Main thing first, details below. Keep things that change together close together |
| Tests | A test's name is a plain sentence about what the app does. No ifs or loops inside a test |

**Quick test:** could someone who has never seen this file say what it does after one read? If not, the first thing to try is a better name.
