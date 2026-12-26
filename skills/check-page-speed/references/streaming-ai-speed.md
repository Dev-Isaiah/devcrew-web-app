# Speed for streaming AI screens (chat, AI answers, generated UI)

Open this when the page streams AI answers.

A chat screen isn't one page load. It's a long session with three loops running at once: the model making text (server), the network carrying it, and the browser drawing it. The goal changes from "finish loading fast" to "answer fast and stay responsive the whole time".

## Numbers to track

| Number | What it means | Starting budget |
|---|---|---|
| Time to first token | Prompt sent → first real character shown | Under 0.5 s in an ongoing chat; under 1 s on the first request |
| Time to useful token | First text that actually answers (not "Let me think...") | Under 1 s for simple questions |
| Stall rate | Share of time with no new text for 200 ms or more | Gaps under 200 ms (p95) |
| Screen update delay | Text arrived → text on screen | Under 50 ms (p95) |
| INP **while streaming** | Taps and typing during an answer | Same "good" line as normal (200 ms); measure during streams, not just on page load |
| Tokens per second, time to last token | Flow rate and total time | Watch the slow tail (p95), not just the average |

Add `performance.mark()` calls at prompt sent, first token, useful token, each screen update and last token; send the gaps to your analytics. Alert when stalls rise.

## Drawing the text

- **Batch updates:** add text to the page every 50 to 100 ms (or every 5 to 10 tokens), never one token at a time. Dozens of page changes a second freeze the screen.
- **Heavy formatting off the main thread:** markdown parsing and code highlighting go in a web worker.
- **Reserve space** for the answer (min-height, fixed line height) so the page doesn't jump (CLS). Don't add content above where the user is reading.
- **Long chats:** only draw messages on screen (virtualize); `content-visibility: auto` lets the browser skip drawing offscreen parts.
- **Stop button:** cancel the request with `AbortController`, clean up, be ready for the next prompt. Keyboard reachable.
- **Typing and clicks come first:** check for waiting input between batches; split any task over about 16 to 50 ms.
- **Pause hidden streams** (collapsed sections, background tabs).
- Don't split characters: wait for whole characters (emoji, Arabic, Hindi) before drawing. Test right-to-left text.

## Getting it there

- Server-sent events or `fetch` streaming for text; WebSockets only if both sides talk at once.
- Send whole sentences or lines, not single words; cap how often chunks are sent.
- Preconnect to the AI endpoint before the first prompt; keep connections and models warm to avoid cold starts.
- If the browser falls behind (queue over about 100 pending items), slow the server down (backpressure).

## Feels faster

- Show an outline first, then fill it in.
- Show sources found (RAG) before the answer.
- When the AI calls a tool, show "Searching your files..." right away, with cancel or retry.
- Show partial results, not a spinner. For edits to code or docs, change the text in place instead of redrawing it all.

## Safety, access, privacy

- `aria-live="polite"` on the answer area so screen readers read along without interrupting; `assertive` only for short errors.
- If a safety check trips halfway, stop the stream, remove the bad part and say it was filtered. On network errors, keep what arrived and offer retry.
- Never stream sensitive typing (passwords, card numbers) to the server before the user submits.
- Each token costs money and battery: cap answer length, and consider a cheaper "fast" model option.

## Before launch

Fast shell (input box on screen quickly), marks and a dashboard in place, tested on a cheap phone with a slow network, INP checked during a long answer, stall alerts set.
