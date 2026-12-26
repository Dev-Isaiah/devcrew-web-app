# Words you'll see: Build an endpoint

| Term | Plain meaning |
|---|---|
| Endpoint / route | One address on your server the app can call, like `POST /orders`. |
| API | The list of things your app can ask your server to do. |
| Server action | A server function a screen can call directly (Next.js and others). |
| Session | Proof the caller is logged in, kept by the server. |
| 401 / 403 / 404 | Not logged in / not allowed / not found. |
| 400 / 422 | The request's input was wrong. |
| 429 | Too many requests; slow down. |
| 500 / 503 | Something broke on the server / a service is down. |
| Schema | Written rules for what input must look like. |
| Transaction | Several database changes that all happen or none do. |
| Idempotency key | A unique ID so a repeated request does nothing the second time. |
| Rate limit | A cap on how many requests a user can make in a time window. |
