---
name: load-data-on-screens
description: 'Show saved data on a screen reliably. Say "show a list of", "load data", "show my list", "why is it loading forever". Use automatically when a screen or page has to show saved data, such as today''s orders.'
license: LicenseRef-PolyForm-Shield-1.0.0
metadata:
  role: frontend-engineer
  level: intermediate
---

# Load data on screens

> **In plain English:** Every screen that shows server data can be in four states: still loading, nothing there, something went wrong, or here's your stuff. Plan all four, fetch in one place, and reuse what you already fetched, like checking the fridge before going to the shop.
>
> **Use it when:** a screen shows data from your server, or data on screen is slow, stale or flickering.
> **You get:** the screen on real data, all four states, a caching note, and tests.
> **Usually takes:** 30 minutes to 2 hours per screen.
> **Phase:** Build

**Project rules win.** Use the project's data fetching approach. Don't add a second data library.

**Project state:** Read the project state first (`../ask-the-crew/references/project-state-source.md`).

**How to talk:** open `../ask-the-crew/references/plain-talk.md` before your first reply and follow it.

**Look up current APIs.** Data fetching changes between framework versions. Check current docs (Context7) for the project's framework before writing code.

## Words

Plain meanings are in `references/words.md`. Open it only when asked or when teaching is on.

**Part of a bigger ticket?** This skill still applies when the page came from a plan or a ticket and nobody said "load data". Any page with a list, a calendar or "my" something counts.

## Workflow

```
Data progress:
- [ ] 1 Picked where fetching happens
- [ ] 2 Designed loading, empty, error and full states
- [ ] 3 Server only returns this user's data, only needed fields
- [ ] 4 Caching and refresh rule set
- [ ] 5 Long lists paged
- [ ] 6 Screen updates after a save
- [ ] 7 Tests for each state
```

### 1. Where to fetch

| App type | Usual place |
|---|---|
| Next.js / server-rendered web | On the server (server component or loader), close to the page |
| Single-page web app | A data library (TanStack Query, SWR) in a small hook per screen |

Avoid hand-written fetches inside effects (`useEffect` in React) scattered across components. Why: they cause double requests, race conditions and missing error handling. React's own docs say: use your framework's built-in data fetching, or a client cache (TanStack Query, SWR, React Router).

If you truly must fetch in an effect, add a cleanup that ignores stale answers (an `ignore` flag set in the cleanup), so a slow old answer can't overwrite a newer one when the user switches quickly. In development you'll see two requests; that's React checking your cleanup, not a bug.

### 2. Four states

| State | Show |
|---|---|
| Loading | A skeleton shaped like the content (not a blank page); after about 10 seconds, a "still working" note |
| Empty | What would be here, and the button to add the first one |
| Error | What happened in plain words, and a Retry button. The rest of the page still works |
| Full | The data |

Design them with `add-feedback` and `fix-error-messages`.

### 3. Ask for the right data

The server decides whose data you get from the logged-in session, never from an ID the screen sends alone (`add-login`). Return only fields the screen shows. Why: everything you send can be seen in the browser's network tab.

### 4. Caching and refresh

Write down, in one line per screen: how long data counts as fresh, and what triggers a refresh (on focus, on a timer, after a save). Shared data like the user's profile is fetched once and reused.

### 5. Long lists

Over about 50 items: page it (next/previous or "load more") or use infinite scroll on phones. The server limits page size. Why: loading 5,000 rows freezes phones and costs money.
Filters only when the list is long enough to need them. When one is used, say the result out loud for screen readers too: "Showing 3 of 40". Use a table only when people compare in two directions. Ten buttons that all say "Edit" need the row's name for a screen reader ("Edit, Blue mug").

Typing in a search box must stay instant; the list may follow a moment later.

### 6. After a save

After a create, edit or delete, refresh the affected data (invalidate the cache) so the screen matches. For quick actions (like, check a box), you may update the screen first and undo if the save fails (optimistic update).
If your database has read copies, read from the **main** one right after a save. The copies run a moment behind, and people think their save was lost.

### 7. Tests

One test per state: loading shows, empty shows its message, error shows retry, data shows. Plus: user B can't load user A's data.

## Common mistakes

- **Only the happy path.** A blank screen when the request fails.
- **Fetching in many little effects.** Double requests and flicker.
- **Trusting an ID from the screen** to decide whose data to return.
- **Data kept in a variable at the top of a server file.** The next visitor can get the last one's list.
- **No paging.** Fine with 10 test rows, broken with real data.

## Stays human

- Deciding how fresh data must be (seconds for prices, hours for a blog).

## Next step

- The page also takes input → `build-a-form`.
- Server side of the request → `build-an-endpoint`. Slow or wrong data → `check-database`. Slow page → `check-page-speed`. Review → `check-frontend-code`.

---

Copyright © 2026 Isaiah (https://github.com/Dev-Isaiah). Licensed under the PolyForm Shield License 1.0.0. See LICENSE and ADDITIONAL-PERMISSIONS.md.
