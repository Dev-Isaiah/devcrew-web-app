# Heuristics for exploring (cheat sheet)

Pick a few that fit the feature, and combine them: CRUD x Beginning/Middle/End, Zero/One/Many x Some/None/All.

## Values and inputs
| Heuristic | Try | Watch for |
|---|---|---|
| Zero | 0, empty, nothing selected | Dividing by zero; empty sets that crash |
| Zero, One, Many | 0, 1, lots | "1 records found"; slowdowns as counts grow |
| Too Few / Too Many | Below a minimum; past every limit (sessions, uploads, items) | Silent truncation; no message |
| Goldilocks | Too small, too big, just right | Raw stack traces; silent failure to save |
| Boundaries (on and off points) | Exactly on the edge and the nearest value past it: 0/1, max/max+1, 255/256/257 | Off-by-one; vague specs like "between 5,000 and 15,000" |
| Equivalence groups | One value from each group the app treats the same, including bad groups (negative, letters, symbols) | A group nobody handled |
| Violate data format rules | 31 Feb, negative age, wrong file type, corrupt or empty file | Crashes; bad data saved |
| Formats | Every valid date, phone and address format | Valid input rejected |
| Depth | Folders in folders, replies to replies, deeply nested data | Recursion limits; layout breaks |
| Beginning, Middle, End | Add, edit or delete the first, middle and last item; sort "9" vs "10" | Truncation; wrong item changed |
| Some / None / All | Permissions, selections, filters | None treated like All (no-role user acting as admin) |

## Flows and data
| Heuristic | Try | Watch for |
|---|---|---|
| CRUD | Create, read, update, delete each thing; delete with 0, 1, many children | Orphans; deletes that leave ghosts |
| Follow the Data | Odd characters in, then view, search, report, export, import | A path (bulk import, API) that skips validation; script injection |
| All the Ways | Every route to the same result (form, bulk edit, import, API) | One route skipping a rule or the audit log |
| Reverse | Undo everything; reach the end, then Back and change each step | State that doesn't undo |
| Centralize / Decentralize | Everything in one folder or account; everything spread out | Limits; slow pages |
| Repeat | Do it twice; add the same thing again; resubmit | Duplicates |
| Multiple users | Two accounts at once on the same thing | Lost updates; last item sold twice |

## Time and interruptions
| Heuristic | Try | Watch for |
|---|---|---|
| Interrupt | Cancel, log out, close tab, go offline, refresh, kill the server mid-step | Can't restart; data lost or half-saved |
| Timing | Double click; click before the page finishes loading | Double actions; errors from unready code |
| Duration | Leave it open overnight; let the session expire with unsaved work | Silent loss of work |
| Time zones and dates | Different zones, midnight, month end, leap day, DST change | Edited "before" created; wrong day |
| Starve | Slow 3G, offline, blocked request, low memory | Spinner forever; no error shown |

## Web-specific
| Heuristic | Try | Watch for |
|---|---|---|
| Back, Forward, History | Back after submit or pay; Forward again | "Resend data?" prompts; duplicate orders; half-loaded pages |
| Bookmark It | Bookmark mid-flow (step 3 of checkout), return later or signed out | 404s; skipped checks; another user's data |
| URL tampering | Change an ID in the URL to another record's ID | Seeing someone else's data |
| Cookies and storage | Delete or edit cookies; clear storage mid-flow | Crashes; stale login |
| Browsers and sizes | The main browsers and a phone width | Layout breaks; features missing |

## Error guessing (common web bugs)
- Blank or missing input accepted, or rejected with a useless message.
- Wrong or unclear HTTP status codes (200 with an error body; 500 for bad input).
- Server down or slow, and the screen never says so.
- Leftover UI after navigating, refreshing or closing a modal.
- Caches not cleared after a change; session timeout not defined.
- Back button resubmits a form.
- File uploads: big, wrong type, same name twice, from a phone.
- Security basics: SQL or script text in inputs; card or personal data in logs or URLs; an action that works without permission.
