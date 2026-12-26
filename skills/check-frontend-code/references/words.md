# Words you'll see: Check screens

Plain meanings for the terms this skill uses. Load this only when the user asks what a word means, says "teach me" or "why?", or the project's `CLAUDE.md` has `Teach: on`.

| Term | Plain meaning |
|---|---|
| Server action / route handler | A function in your app that the browser calls over the network, but which runs on your server. Anyone can call it directly. |
| Browser bundle | All the JavaScript sent to the visitor's browser. Anyone can read it, even when it's minified (squashed). |
| DTO (data transfer object) | A small object holding only the fields a screen needs, instead of a whole database row. |
| IDOR (insecure direct object reference) | A bug where a user changes an ID in a request and gets someone else's record. |
| Tenant | One customer company or account whose data must stay separate from the others. |
| Origin | The scheme + domain + port of a site, like `https://shop.example.com`. Browsers use it to decide who may talk to whom. |
| `postMessage` | The browser feature that lets one window or iframe send a message to another. |
| Accessible name | The text a screen reader announces for a control, such as a button's label. |
| Effect (`useEffect`) | React code that runs after a render to sync with something outside React. |
