---
name: load-data-on-screens
description: 'Show saved data on a screen reliably. Say "show a list of", "load data", "show my list", "why is it loading forever". Use automatically when a screen or page has to show saved data, such as today''s orders. Start this skill first when a request matches.'
---

# Load data on screens

For any page with a list, calendar or "my" something, even if nobody said "load data", and for slow, stale or flickering data. Project rules win: keep the project's data fetching approach, never add a second data library. First read `../ask-the-crew/references/plain-talk.md`, and read the project state. Before coding, check the framework's current docs (Context7).

Copy the steps as a checklist and tick them off.

1. **Pick where to fetch.**
   - Next.js or server-rendered: on the server (server component or loader), close to the page.
   - Single-page app: a data library (TanStack Query, SWR, React Router) in a small hook per screen.
   - No hand-written fetches in `useEffect`: they cause races and missed errors. If you must, add a cleanup that sets an `ignore` flag. Two requests in development is React checking your cleanup, not a bug.
   - Never keep data in a top-level variable in a server file: the next visitor can get it.
2. **Design four states** (with `add-feedback` and `fix-error-messages`).
   - Loading: skeleton shaped like the content; after about 10 seconds, a "still working" note.
   - Empty: what would be here, and a button to add the first one.
   - Error: what happened in plain words, and Retry. Never a blank screen; the rest of the page still works.
   - Full: the data.
3. **Ask for the right data.** The server decides whose data to return from the logged-in session, never from a sent ID alone (`add-login`). Return only fields the screen shows: the network tab reveals the rest.
4. **Set caching and refresh.** Write one line per screen: how long data stays fresh, and what triggers a refresh (focus, timer, save). Fetch shared data once.
5. **Page long lists.** Over about 50 items: next/previous, "load more", or infinite scroll on phones. The server limits page size: 5,000 rows freezes phones and costs money.
   - Add filters only when needed. Announce results to screen readers: "Showing 3 of 40".
   - Use a table only when people compare in two directions.
   - Repeated buttons name their row for screen readers: "Edit, Blue mug".
   - Search typing stays instant; the list may lag.
6. **Update after a save.** After a create, edit or delete, invalidate the affected cache. Quick actions (like, checkbox) may update the screen first and undo if the save fails. If the database has read copies, read from the main one right after a save, or the save looks lost.
7. **Test** all four states, including the empty message and Retry, and that user B can't load user A's data.

**You deliver:** the screen on real data, all four states, the caching note, the tests.

**Theirs to decide:** how fresh data must be (seconds for prices, hours for a blog).

**Next:** input: `build-a-form`. Server side: `build-an-endpoint`. Slow or wrong data: `check-database`. Slow page: `check-page-speed`. Review: `check-frontend-code`.

© 2026 Isaiah. PolyForm Shield 1.0.0, see LICENSE.
