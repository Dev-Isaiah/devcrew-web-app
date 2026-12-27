---
name: write-release-notes
description: 'Tell people what changed. Say "release notes", "changelog", "what''s new". Use automatically after ship-it or a deploy to real users, or when merging a batch of work. Start this skill first when a request matches.'
---

# Write release notes

Project rules win, including changelog format, release tool or "what's new" place. Claude drafts, a person sends: never post or send without asking. First read `../ask-the-crew/references/plain-talk.md` and the project state. Before drafting, read `../ask-the-crew/references/sound-human.md` and do its read-back pass.

Outages, maintenance: `tell-users-its-down`. Commit and PR text: `wrap-up`.

Copy the steps as a checklist and tick them off.

1. **Collect** merged PRs and closed tickets since the last release (tracker, `git log <last tag>..HEAD`, `Unreleased`), not from memory. Take the why from PRs. Never paste the git log. Skip refactors and test-only changes unless they fix something a user reported, and don't write notes for changes that haven't shipped yet.
2. **Sort:** Added, Changed, Deprecated (going later), Removed, Fixed, Security. Put breaking changes, removals and deprecations first, never hidden under "Changed".
3. **`CHANGELOG.md` entry.** Add to `Unreleased` as work merges; at release rename it to version and date. Give each notable change one plain line, starting with what a user notices: "Invoices can now be downloaded as PDF", not "Add pdfkit". Explain only if they must act or would be surprised. Say if you use semantic versioning: breaking = major, feature = minor, fix = patch. Pulled releases stay, marked `[YANKED]` after the date. Credit reporters who agreed.
4. **User note**, not a changelog copy. At most three changes, top one first: what changed, why it helps, any action needed. Write to one customer, in users' words, following any voice chart and `../write-the-readme/references/clear-words.md`. Show visual changes with a picture or clip. No hype. Charts say what is compared. Support gets it first, with likely questions.
5. **Migration note** if users must act: what goes, date, replacement, link. Publish the how-to-switch guide before announcing. Put "Deprecated on <date>, use <new thing> instead" on the old docs page. Update API docs and changelog too.
6. **Check** (read it aloud):
   - Every item traces to a merged PR or ticket.
   - No secrets, internal hostnames, customer names or exploit details.
   - Fixed docs, help articles and screenshots go live with the release.
   - Every step works on a fresh test copy, with no missing OS, tools or permissions.
   - One named person says go or stop, by a rule agreed in advance: awkward wording ships; errors that could break an app or lose data stop the release.
   - The note links to the most useful page, not docs home.

Ship notes with the release, patch later. Do it by hand a few times before automating.

**Changelog:** newest first, no empty groups.

```markdown
# Changelog
This project follows [Semantic Versioning](https://semver.org).
## [Unreleased]
## [1.4.0] - 2026-12-14
### Deprecated
- <Old> works until <date>. Use <new>. [How to switch](<link>)
### Added
### Fixed
### Security
```

**User note:** under 120 words; one sentence can do.

```markdown
## What's new, <Month day, year>
<Biggest change, 1-3 sentences: what they can do now, where.>
<Second change, if people care.>
We also fixed <reported problems, their words>.
<If going away: what, date, replacement, link.>
[See everything that changed](<link>)
```

**Output:** changelog entry, version bump, user note, any migration note, open questions, outdated docs.

**Theirs to decide:** sending, a big release's version number, security or removal wording.

**Next:** `write-the-readme` if setup changed, `whats-next`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
