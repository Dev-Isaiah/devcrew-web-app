---
name: collect-less-data
description: 'Keep only the personal data you need. Say "what data do we store", "do we need this field", "privacy". Use when adding a form field, table, analytics or third-party tool, or before launch.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: privacy-engineer
  level: basic
---

# Collect less data

> **In plain English:** Data you don't have can't be stolen, leaked or subpoenaed. A to-do app doesn't need your birthday. This skill goes through every field and asks "what do we use this for?", and anything without a good answer goes.
>
> **Use it when:** when adding fields, tables or tracking, and once before launch.
> **You get:** a data map (`references/data-map-template.md`): every personal data item, why it's kept, where it goes, and when it's deleted.
> **Usually takes:** 30 to 90 minutes.
> **Phase:** Plan and Build (Lock 1)

**Project rules win.** If the project's `CLAUDE.md` or docs set security rules, tools or providers, use those. Don't add a package, service or paid tool without asking. This skill is the floor (the minimum).

**Project state:** Read the project state first, if the project has one. Where it lives, and where each update goes, is set by `../ask-the-crew/references/project-state-source.md`.

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it. Short, plain words, answer first. Teach only when asked or when the project's `CLAUDE.md` says `Teach: on`.

## Words

Plain meanings for the terms used here are in `references/words.md`. Open it only when the user asks what a word means or teaching is on.

## Workflow

Copy this checklist into the response and tick it off:

```
Collect less progress:
- [ ] 1. Find every piece of personal data
- [ ] 2. Ask why for each
- [ ] 3. Cut, blur or keep
- [ ] 4. Set how long to keep it
- [ ] 5. Keep it out of logs, analytics and AI prompts
- [ ] 6. List who else gets it
- [ ] 7. Save the data map; hand off legal questions
```

### 1. Find it

Database tables and columns, file storage, forms, logs, analytics events, error tracking, email and support tools, AI prompts, backups, caches and search indexes, data exports someone downloaded, and **free-text "notes" fields** (support and admin notes often hold names, phone numbers and complaints).

Work it two ways so nothing hides: **by place** (each database, bucket and tool: what's in it, does it hold personal data) and **by owner** (each person or service: what did they set up). A forgotten bucket or a test copy of the database is where surprises live. If one place mixes a little sensitive data with a lot of plain data, consider splitting it so only the small part needs tight locks.

**Do it now, not later.** Data spreads: it gets copied, joined and fed into analytics. Mapping a field the day you add it takes a minute; finding it a year later in exports and backups can take days. Personal data is anything that points to a person: name, email, phone, address, IP address, device ids, location, photos, payment details, health, government ids, and free text where people type these.

### 2. Why

For each item: which feature uses it, and what breaks without it? "Might be useful later" isn't a reason.

### 3. Cut, blur or keep

| Choice | Example |
|---|---|
| **Cut** | Don't ask for birth date, phone or full address unless a feature needs it |
| **Blur** | Store birth year or "over 18" instead of birth date; city instead of street; round location |
| **Blur by age** | Exact for a short time, rough after: full address for 30 days, then only the city |
| **Separate** | Use a random user id everywhere; keep the id-to-person link in one locked table (pseudonymization) |
| **Keep** | Needed, and protected (`plan-permissions`, encryption at rest from the database provider) |

Sensitive kinds (health, government ids, precise location, children's data, biometrics) need a stronger reason and usually a `legal-check`.

### 4. How long

Each item gets a delete-after rule: "deleted 30 days after account closure", "logs kept 90 days". Write the rule next to the field when you create it (a comment in the schema or a line in the data map), so changing a rule later is one edit. Build the delete as a scheduled job, not a promise. Backups age out on their own schedule; write it down. A user's own deletion request → `handle-data-requests`.

### 5. Out of logs, analytics and prompts

- Logs record ids, not emails, names or tokens. Mask or drop request bodies on auth and payment routes.
- Analytics and error tools: turn on their scrubbing settings; don't send emails or names as user properties unless needed.
- AI prompts: send the least personal data the feature needs; check the AI provider's retention and training settings.

### 6. Who else gets it

List every outside service that receives personal data (host, database, email, analytics, error tracking, payments, AI). This list feeds the privacy policy and customer questionnaires. Remove services nobody uses.

### 7. Save and hand off

Save `references/data-map-template.md` filled in. Questions about which laws apply (GDPR, CCPA, HIPAA, children's privacy, government rules) go to `legal-check`. The privacy policy must match what the map says.

## Common mistakes

- **Collecting "just in case".**
- **No delete job**, so "we keep it 30 days" isn't true.
- **Emails and tokens in logs.**
- **Forgetting backups, analytics, support tools and notes fields** in the map.
- **Mapping only the main database** and missing test copies, exports and storage buckets.
- **Thinking aggregated or "anonymous" data is safe** when joining two tables can point back to a person.
- **Hashing an email and calling it anonymous.** Anyone with a list of emails can hash those too and match them.
- **Showing tiny groups.** "1 person in Bedford, over 80" is a name. Don't show groups under about 5.
- **Forgetting what an AI feature remembers.** Saved chats and "memories" are personal data. Don't build a picture of someone's personality from them.
- **A privacy policy that doesn't match the code.**

## Stays human

- Which data the business truly needs.
- Retention periods, with legal advice where laws apply.

## Next step

- Users asking for their data or deletion → `handle-data-requests`.
- Laws and contracts → `legal-check`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
