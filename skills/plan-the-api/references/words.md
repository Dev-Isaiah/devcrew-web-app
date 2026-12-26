# Words you'll see: Plan the API

| Term | Plain meaning |
|---|---|
| API | The agreed way one program asks another for things. |
| Endpoint (call, route) | One thing you can ask for, like "list my orders". |
| Resource | A thing the API is about, like orders or products. |
| REST | A common API style using web addresses and GET/POST/PATCH/DELETE. |
| Breaking change | A change that makes existing apps fail. |
| Versioning | Labeling the API (v1, v2) so old apps keep working. |
| Pagination | Returning long lists a page at a time. |
| Idempotency key | A unique tag so a repeated request doesn't charge twice. |
| Status code | The number that says how a request went (200 OK, 404 not found). |
| API profile | A one-page summary of an API: its purpose, who it's for, its operations, who may run them and what events they cause. |
| Safe / idempotent / unsafe | Whether repeating a call changes nothing, gives the same result, or might do it twice. |
| Associative resource | A thing that exists to describe a link between two others, like a cart item linking a cart and a book. |
| Deprecated | Still works, but scheduled to be removed; switch away. |
| Sunset | The date a deprecated call stops working. |
| 202 Accepted | "Got it, working on it"; check back at the address given. |
| CORS | Browser rule for which websites may call your API. |
