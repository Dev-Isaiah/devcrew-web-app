---
name: write-the-readme
description: 'Write setup steps that work on a fresh computer. Say "write the readme", "how do I run this". Use automatically when a repo has no README or only the framework default.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: technical-writer
  level: basic
---

# Write the README

> **In plain English:** The README is the note taped to the front of the toolbox: what's inside, what it's for, and how to open it. If a stranger (or you in six months, or a fresh Claude session) can't get the app running from it in 15 minutes, it isn't done.
>
> **Use it when:** the repo has no README, only the framework's default one, or people get stuck setting up.
> **You get:** `README.md`, `.env.example`, and a note saying which steps were tested and which weren't.
> **Usually takes:** 30 to 45 minutes, most of it testing the steps.
> **Phase:** Plan or Build (refresh before anyone new joins)

**Project rules win.** If the project's `CLAUDE.md` or docs already set a README layout, doc folder or setup script, follow and update those. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Where this fits

| Skill | Writes |
|---|---|
| `write-the-readme` (this) | The front door: what it is, how to run it |
| `explain-my-code` | How the code works inside, for whoever changes it |

## Workflow

```
README progress:
- [ ] 1. Gather facts from the repo (never guess)
- [ ] 2. Write the README from the template
- [ ] 3. Write .env.example (names only)
- [ ] 4. Test the setup steps in a clean copy
- [ ] 5. Fix what broke, mark what wasn't tested
- [ ] 6. Strip things that will go stale
```

### 1. Gather facts from the repo

Read, don't guess: `package.json` (or the stack's equivalent) for scripts and the runtime version, lock files for the package manager, `.nvmrc` / `.tool-versions`, every place the code reads a setting (`process.env.`, `import.meta.env.`, config files), database setup (migrations, seed scripts), the test command, and any existing docs folder. Check `docs/decisions/` for the stack decision. Anything you can't confirm goes in as a question, not a fact.

### 2. Write the README from the template

Use `references/readme-template.md`. Rules (each with its why):

- **First lines say what it is and who it's for, in one or two sentences.** That's what a reader decides on. Write it the way the owner would answer "what's this?" from a friend: "A booking site for a small dog grooming shop", not "A robust appointment management solution".
- **Setup is numbered steps, one action each,** with the exact command in a code block and what you should see after it. Readers copy and paste; a step with two actions gets half done.
- **Prerequisites first,** with versions ("Node 22 or newer", "a free Supabase account"). They're the escape hatch: a reader who lacks them knows before step 5 fails.
- **One path, not every option.** Show the main way to run it. Link other options at the bottom.
- **Say how to know it worked:** "Open http://localhost:3000. You should see the sign-in page."
- **Common problems at the bottom,** as "If you see X, do Y". Workaround first, not the theory of why.
- **Links go at the end,** not in the middle of steps. Every mid-step link is a chance to wander off.
- **Keep history and design reasons out of the setup steps**. They belong in `docs/decisions/` (`save-a-decision`) or an architecture doc, linked at the bottom.
- **A Warning callout goes before a step that can delete data or can't be undone** (for example a database reset command), not after it.

### 3. Write `.env.example`

Every setting the code reads, with a fake value or a blank, and a one-line comment saying what it is and where to get it. Mark which are needed to start and which are optional.
Give most settings a sensible default, so a newcomer needs to fill in two or three, not twenty. And put the common commands (start, test, reset the database) in the project's own scripts, so nobody types a long line from the README.

**Never put a real key, password or token in the README or `.env.example`.** Why: these files are committed and often public, and leaked keys get found by bots within minutes. If you spot a real value already in a tracked file, stop and run `fix-a-leaked-key` first.

Check `.env` (the real one) is in `.gitignore`.

### 4. Test the steps in a clean copy

The README isn't done until someone followed it. Ask before running anything, then:

1. Clone the repo into a fresh temporary folder (not the working copy, which hides missing steps because things are already installed). Better still, a throwaway container or a new user account, so nothing you installed months ago helps. Assume nothing about the reader's computer: operating system, versions, company security limits.
2. Follow the README literally, step by step. Don't use knowledge the README doesn't give.
3. Write down every place you had to guess, every error, and every step that was missing, as a **friction log**: at the top, the goal ("run the app locally for the first time") and the setup used (OS, Node version); then one numbered line per action with what you expected, what happened, and how it felt (easy, unsure, stuck). The biggest gaps between expected and actual are the first fixes.
4. Sort each problem: fix it in the README, or fix it in the product (a missing error message, a confusing script). Product fixes become tickets, not paragraphs of workaround.

**Watch for hidden dependencies.** A JavaScript package that quietly needs Python or C build tools to install is the classic one. If the install needs it, the prerequisites list it.

Can't run it here (no shell, needs a paid account, needs real keys)? Say so plainly and mark those steps "not tested" in your note. Never write "tested" for a step you didn't run.

### 5. Fix what broke

Add the missing steps, fix wrong commands, add each error you hit to "Common problems". Re-run the broken part only.

If a person reviews the README, tell them which kind of feedback you want (is it correct? complete? easy to follow?). A reviewer who flags a problem should also suggest a fix. Consider every comment, but keep only what helps the reader.
When someone new joins, ask them to **write down everything that surprised them** in the first days. Nobody else can see those things anymore.

### 6. Strip things that will go stale

Keep the README true for longer:
- **No version numbers typed by hand** ("v2.3.1"). Point to `package.json` or the releases page.
- **No people's names** for roles. Link a team or contact section.
- **No dates** ("launching in March").
- **No "simply" or "just"** before a step: if it fails for the reader, those words make them feel at fault. Word rules: `references/clear-words.md`.
- **No exact numbers that live in code** ("retries 3 times"). Link the file or the test instead.
- **No links into a wiki** from the README: the README is versioned, the wiki isn't, so links rot.
- **Changes go in `CHANGELOG.md`** (`write-release-notes`), not a growing list at the bottom of the README.

## Output

- `README.md` from the template
- `.env.example`
- A short note: "Tested in a clean copy: steps 1 to 6. Not tested: step 7 (needs a real Stripe key). Problems found and fixed: 3."

## Common mistakes

- Leaving the framework's default README ("This is a Next.js project bootstrapped with...").
- Writing steps from memory instead of following them in a clean copy.
- A real key in `.env.example` "just as an example".
- Explaining the architecture in the README. That's `explain-my-code`; link it.
- Every possible install option on one page.

## Stays human

Choosing what the app is called and how it's described to the world, and whether the repo is public. Claude drafts; a person approves.

## Next step

- `explain-my-code` once someone other than the author will change the code.
- `write-release-notes` to start a `CHANGELOG.md`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
