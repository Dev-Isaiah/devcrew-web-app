# Speed for streaming AI screens

| Number | Starting budget |
|---|---|
| First token | < 0.5 s in a chat, 1 s on first request |
| Useful token (real answer text) | < 1 s, simple questions |
| Stalls (no new text) | < 200 ms (p95) |
| Text arrived to on screen | < 50 ms (p95) |
| INP while streaming | <= 200 ms |
| Tokens per second, time to last token | Watch p95 |

Add `performance.mark()` at prompt sent, first token, useful token, each screen update and last token. Send the gaps to analytics; alert when stalls rise.

- **Draw:** add text every 50 to 100 ms (or 5 to 10 tokens), never per token. Parse markdown and highlight code in a web worker. Reserve space, fix line height, add nothing above the reader. Virtualize long chats. Pause hidden streams. Check for input between batches; split tasks over 16 to 50 ms. Wait for whole characters (emoji, Arabic, Hindi). Test right-to-left.
- **Stop button:** `AbortController`, clean up, ready for the next prompt, keyboard reachable.
- **Send:** server-sent events or `fetch` streaming; WebSockets only if both sides talk at once. Send sentences or lines; cap chunk rate. Over ~100 pending items, slow the server. Preconnect before the first prompt; keep connections and models warm.
- **Feel:** show an outline, sources and partial results first, not a spinner. Tool calls: say "Searching your files..." at once, with cancel or retry. Edit code or docs in place.
- **Access:** `aria-live="polite"` on answers; `assertive` only for short errors.
- **Safety:** if a check trips, stop, remove the bad part, say it was filtered. Network error: keep the text, offer retry. Never send sensitive typing (passwords, card numbers) before submit.
- **Cost, battery:** cap answer length; consider a cheaper fast model.

**Before launch:** input box shows fast, dashboard and alerts set, tested on a cheap phone and slow network, INP checked during a long answer.
