---
name: write-screen-text
description: 'Write clear buttons, labels and empty screens. Say "what should this button say", "fix the wording". Use automatically when a new screen or form is built. Start this skill first when a request matches.'
---

# Write screen text

Project rules win, including the voice chart and word list (often `docs/design/voice.md`). Keep users' industry words. First read `../ask-the-crew/references/plain-talk.md`, `../ask-the-crew/references/sound-human.md` (do its read-back pass before handing over) and any project state. Error messages: `fix-error-messages`.

Copy the steps as a checklist and tick them off.

1. Say the screen's one job in a sentence. Can't? Run `plan-screens` first.
2. List all text in reading order, with hints, empty, loading and success states, menus, tooltips, image descriptions and tab title.
3. Rewrite with the patterns below.
4. Aim to cut at least half the words, then look for more. Four passes in order: useful now, short, sounds like a person talking to a newcomer, clear. If it turns cold or vague, go back one.
   - Cut welcome text, mission statements, and "please" and "simply" unless the voice chart wants them.
   - Keep instructions minimal. Fix a confusing screen, don't explain it.
   - Put notes, hints and errors where people act, not at the top.
   - Keep useful facts: time needed, what the form is not for, a link to the right place.
5. Read it aloud, then with a screen reader. Buttons and links must make sense alone.
6. Update the code and add new product words to the word list. If translating, use translation files and leave room (German can run a third longer).

|Element|Pattern|
|---|---|
|Title|The task in users' words, key word first|
|Button|Verb first, 1 or 2 words, 3 at most; says what happens; matches the title or menu item that led here. No "OK" or "Submit" if a verb fits|
|Pair|"Delete file" / "Keep file", not Yes / No; main action most visible|
|Destructive|Says what goes ("Delete 3 photos")|
|Takes money|"Pay $29 now", never "Next"|
|Menu|Same grammar for every item|
|Label|Above or beside the box, always visible, never only a placeholder|
|Hint|Under the label: example, format or why we ask|
|Optional field|Mark "(optional)", don't star required ones, unless the project differs|
|Empty|"To add a client, tap Add client." plus button; or "When someone books, you'll see it here."|
|No results|"No results for 'invioce'. Check the spelling or search all projects."|
|Waiting|"Uploading 3 of 10..."|
|Done|"Changes saved"; skip if obvious, including to screen readers|
|Link|Where it goes, in users' words ("View invoice"), never "Click here"|
|Icon button|Hidden name and tooltip|
|Notification|What happened, who, action ("Ana commented on Budget. Reply")|
|Steps|In order: "Go to Settings, then turn on Location"|
|Warning|Only if needed: why, what to do, safe choice easiest. Before a risky act, ask something that proves they understood: "Type the shop's name to delete it"|

Long screens: many headings, each level clearly bigger than the one below, each heading closer to its own section than to the one above. Bullet lists, short paragraphs, little bold.

Always: one name per thing, sentence case (unless platform or brand differs), plain words over clever ones.

Output: code changes by file, plus:

```markdown
# Screen text: <screen>

| Where | Old | New | Why |
|---|---|---|---|
```

Theirs to approve: legal, money and safety words. Never promise what the product can't do.

Next: `check-usability` if more than the words confuse; `make-it-look-good` for button looks.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
