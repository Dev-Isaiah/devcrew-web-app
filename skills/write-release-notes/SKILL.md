---
name: write-release-notes
description: 'Tell people what changed. Say "release notes", "changelog", "what''s new". Use automatically after ship-it or a deploy to real users, or when merging a batch of work.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: technical-writer
  level: intermediate
---

# Write release notes

> **In plain English:** When a restaurant changes its menu, the kitchen gets the exact list (what's new, what's gone, what's changed), and diners get a friendly card on the table ("New: spicy tacos. The salad moved to lunch only."). Same news, two readers.
>
> **Use it when:** something just went live, or is about to, or something is going away.
> **You get:** a `CHANGELOG.md` entry, a short "what's new" note for users, and any open questions.
> **Usually takes:** 10 to 20 minutes per release.
> **Phase:** Ship (and Run, each release)

**Project rules win.** If the project already has a changelog format, release tool or "what's new" place, follow it. Don't send anything to users or post publicly without asking: Claude drafts, a person sends.

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

**How to write:** before you write anything people will read, open `../ask-the-crew/references/sound-human.md`. Do its read-back pass on the draft before you hand it over.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Who owns what

| Message | Skill |
|---|---|
| What changed in a release (developers and users) | `write-release-notes` (this) |
| "We're down" and maintenance notices | `tell-users-its-down` |
| Commit title and pull request text | `wrap-up` |

## Workflow

```
Release notes progress:
- [ ] 1. Collect what shipped (from merged work, not memory)
- [ ] 2. Sort into the six groups, breaking changes first
- [ ] 3. Write the CHANGELOG.md entry
- [ ] 4. Write the user note
- [ ] 5. Add a migration note if users must act
- [ ] 6. Read it aloud, check and hand over
```

### 1. Collect what shipped

Read the merged pull requests and closed tickets since the last release (the tracker, `git log <last tag>..HEAD`, or the `Unreleased` section). Use the PR descriptions from `wrap-up` for the "why". **Don't paste the git log:** it's full of noise like merges and typo fixes, and a changelog entry describes the change that matters, often across many commits (Keep a Changelog).

Leave out changes nobody outside the code would notice (refactors, test-only changes), unless they fix something a user reported.

### 2. Sort into the six groups

| Group | For |
|---|---|
| Added | New features |
| Changed | Changes to existing features |
| Deprecated | Still works, but going away later |
| Removed | Gone now |
| Fixed | Bug fixes |
| Security | Security fixes (no exploit details) |

**Breaking changes, removals and deprecations go first and loud.** If you do nothing else, list those (Keep a Changelog). A user who learns something broke from the changelog is annoyed; one who learns it from their app breaking is gone.

### 3. Write the `CHANGELOG.md` entry

Template in `references/changelog-template.md`. Rules:
- One entry per release, **newest at the top**, with the date as `2026-12-14` (year-month-day: no confusion between countries).
- Keep an **`## [Unreleased]` section** at the top and add to it as work merges. At release time, rename it to the version and date. This turns release day into a 2-minute job.
- One line per change, in plain words, starting with what a user would notice: "Invoices can now be downloaded as PDF", not "Add pdfkit to invoice service". Most lines need no explanation. Add one only when the reader has to do something or would be surprised.
- Say whether you follow semantic versioning (major.minor.patch) and bump the number to match: breaking change = major, new feature = minor, fix = patch.
- A release that had to be pulled stays in, marked `[YANKED]`.
- **Be consistent.** A changelog that lists only some changes is as dangerous as none, because people trust it as the full truth.

Mention a user who reported a fix, if they agreed to be named.

### 4. Write the user note

Users don't read changelogs. They read a short note in the app, an email or a help page. Template in `references/whats-new-template.md`. Rules:
- **Lead with the one change users will care about most.** Three items at most up top; link the full list.
- Each item: what changed, why it helps them, what (if anything) they need to do.
- Their words, not code words. Follow the project's voice chart if it has one.
- A picture or short clip for anything visual.
- Write it like a message to one customer. No "We're excited to announce", and no hype words ("revolutionary", "game-changing"). Say what it does. Charts only to inform (say what is compared, against what), never a bare line going up.
- **Send the user note to whoever answers support before it goes out,** with the questions it will raise.
- Word rules (active voice, one name per feature, say what users *can* do): `../write-the-readme/references/clear-words.md`.

### 5. Migration note when users must act

When something is deprecated or removed, or a change breaks how people use it:
- Say what is going away, **the date**, and what replaces it, with a link.
- **Publish the how-to-switch guide before announcing the deprecation**, so the announcement has a path forward.
- Put a "Deprecated on <date>, use <new thing> instead" callout on the old feature's docs page.
- For an API, also update its docs pages and changelog.

### 6. Check and hand over

- Every item traces to a merged PR or ticket.
- No secrets, internal hostnames, customer names or exploit details.
- Help articles and screenshots that the change made wrong are listed and fixed.
- **Docs ship with the code.** Updated docs, help articles and the migration guide go live in the same release as the change, not "later". Missing docs can't be covered up by a nice screen.
- **Follow every step yourself** in the notes and migration guide, on a fresh test copy. You know more than the reader, so watch for "obvious" steps you skipped (which OS, which tool must be installed, which permission is needed).
- **One person says "go".** Name the one person who approves or stops the release notes. Decide the stop rule in advance: awkward wording ships and gets fixed later; anything wrong that could break someone's app or lose data stops the release.
- Hand the user note to a person to post or send, and link it to the most useful starting page (for example "Getting started" or the migration guide), not the docs home page.

## Output

- The new `CHANGELOG.md` entry (and the version number bump)
- The user note, ready to paste
- A migration note, if needed
- Open questions ("Is the export limit change user-visible?")
- Docs and help articles now out of date

## Common mistakes

- Pasting commit messages.
- Hiding a breaking change under "Changed".
- A note to users that is just the developer changelog.
- Forgetting the `Unreleased` section, so release day means digging through two weeks of history.
- Writing notes for changes that haven't shipped yet.
- Holding the notes back for "just a few more fixes". Ship them with the release and patch them afterward, like code.
- Automating the notes process before doing it by hand a few times. Start with a checklist; automate the steps that actually hurt.

## Stays human

Posting, emailing or showing the note to users; the version number for a big release; and the wording of anything about security or removed features.

## Next step

- `write-the-readme` if the release changed the setup steps.
- `whats-next` to pick up the next ticket.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
