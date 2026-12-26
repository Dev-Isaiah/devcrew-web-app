# Clear words for docs

Shared word rules for help articles, the README, API docs, release notes and "how it works" pages. The goal: less effort to understand, more trust in what the page says.

Use this as an editing pass after the page works (step order: correct, complete, structure, then words). These rules make a page clear. To make it sound like a person wrote it, do the read-back pass in the ask-the-crew skill's `references/sound-human.md` last.

## 1. Cut words that do nothing

| Cut or swap | Why | Instead |
|---|---|---|
| "simply", "easily", "just", "obviously" | If it isn't easy for the reader, they feel stupid or think the product is broken | Say the step. Let them find it easy |
| "very", "really", "extremely" | Adds nothing; sounds like marketing | Drop it, or give the number ("loads in under 1 second") |
| "So," at the start of a sentence | Spoken filler | Start with the point |
| "in order to" | Longer, same meaning | "to" |
| "at the present time", "in many cases", "in some cases", "almost all" | Longer, same meaning | "now", "often", "sometimes", "most" |
| Saying the same thing twice in a row | Sounds unsure | Say it once. A short recap at the end of a long section is fine, because people skip around |

## 2. Say who does what (active voice)

- Passive hides who acts: "A result is returned by the function." Active says it: "The function returns a result."
- "Approval will be notified in due course" leaves the reader asking when, and by whom. Write "We email you within 1 business day."
- Rewriting into active voice often shows you a gap in your own understanding. Fix that too.
- Passive is fine when the actor truly doesn't matter or isn't known.

## 3. One word for one thing

- Pick one name for each thing and keep it everywhere: "workspace" or "project", "sign in" or "log in", never both.
- Spell out an abbreviation the first time on each page: "command-line interface (CLI)". Common ones (URL, API) can skip it if your readers are developers.
- Keep one running example through the docs (the same sample customer, the same sample project), so each page builds on the last.
- Using a writing checker? Put your product's own words in its word list so it enforces them.

## 4. Say what people can do, not what they can't

- Not: "You can't reset your password on the Account page. Contact support instead."
- Better: "To reset your password, contact support. On the Account page you can change your email and username."
- No opinions about other tools, and no talking down to the reader about their skill.

## 5. Plain, inclusive words

Many readers don't have English as their first language, and some read through a translator or screen reader.
- No idioms, jokes that need a culture to get, or showing off with long words.
- No marketing claims in docs ("blazing fast", "revolutionary"). Honest docs sell better than vague ones.
- Use "they" for a person whose gender you don't know. Swap gendered job words: "intermediary", not "middleman"; "everyone", not "guys".
- Use current technical terms: "allow list" and "deny list", "primary" and "replica". https://inclusivenaming.org/word-lists/ keeps a list.
- If the product's own screens use an old term, write the term users will see, and tell the owner of the screen text (`write-screen-text`).

## 6. Links, images and headings

- **Link text says where it goes,** 3 to 5 words: "see the billing settings", never "click here". Screen readers list links on their own, and search engines read link text.
- **Alt text says what the image is there to show,** not what it is. Not "Screenshot of settings", but "The Text size setting, set to Large." Also say it in the text near the image, so nobody depends on the picture.
- **Screenshots use realistic sample data** (a believable name and numbers), never "asdf" or test junk, and never a real user's data.
- One top heading per page, then headings in order without skipping levels.

## 7. Write for machine readers too

Search engines and AI assistants read docs and answer from them. The same clear writing that helps people helps them: clear headings, one topic per page, text (not only images) for anything important, and consistent words.
- AI writing tools can draft and rephrase, but a person checks every fact and every step before it ships. Unchecked AI text in your docs gets copied into other answers and spreads mistakes.
