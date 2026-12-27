---
name: collect-less-data
description: 'Keep only the personal data you need. Say "what data do we store", "do we need this field", "privacy". Use when adding a form field, table, analytics or third-party tool, or before launch. Start this skill first when a request matches.'
---

# Collect less data

Data you don't have can't leak. Project rules win (security, tools, providers); this skill is the minimum. Ask before adding any package, service or paid tool. First read `../ask-the-crew/references/plain-talk.md` and any project state.

Copy the steps as a checklist and tick them off. Map a field the day you add it. Run this once before launch too.

1. **Find it.** Personal data is anything that points to a person: name, email, phone, address, IP address, device ids, location, photos, payment details, health, government ids, and free text holding these. Go by place, then by owner (what did each person or service set up?): database, file storage, forms, logs, analytics, error tracking, email and support tools, AI prompts, saved chats and "memories", backups, caches, search indexes, exports, test copies, forgotten buckets, admin notes.
2. **Ask why.** Which feature uses it, and what breaks without it? "Might be useful later" isn't a reason.
3. **Choose:**
   - **Cut:** no birth date, phone or full address unless a feature needs it.
   - **Blur:** "over 18" or birth year, not birth date; city, not street; rounded location.
   - **Blur by age:** exact for a short time, rough after (for example, full address for 30 days, then city only).
   - **Separate:** random user id everywhere, id-to-person link in one locked table. If one place mixes a little sensitive data with a lot of plain data, consider splitting it so only the small part needs tight locks.
   - **Keep:** needed and protected (`plan-permissions`, database encryption at rest).

   Health, government ids, precise location, children's data and biometrics need a stronger reason and usually `legal-check`.
4. **Set delete-after** for each item, next to the field (schema comment or data map). Build a scheduled delete job, or the rule isn't true. Write down when backups age out.
5. **Keep it out of:**
   - Logs: ids only, never emails, names or tokens. Mask or drop request bodies on auth and payment routes.
   - Analytics and error tools: turn on scrubbing; no emails or names as user properties unless needed.
   - AI prompts: send the least needed; check the provider's retention and training settings. Don't profile personality from saved chats or memories.
6. **List who else gets it:** every outside service, for the privacy policy and customer questionnaires. Remove unused ones.
7. **Save** the filled-in `references/data-map-template.md`. The privacy policy must match the map and the code.

**Not anonymous:** hashed emails (anyone with a list can match them), or "anonymous" or aggregated tables that point to a person when joined. Don't show groups under about 5.

**Theirs to decide:** which data the business truly needs; retention periods, with legal advice where laws apply.

**Next:** data or deletion requests: `handle-data-requests`. Contracts and which laws apply (GDPR, CCPA, HIPAA, children, government): `legal-check`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
