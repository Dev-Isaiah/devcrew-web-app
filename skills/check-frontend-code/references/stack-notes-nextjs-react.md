# Stack notes: Next.js and React (examples only)

Shows how the `check-frontend-code` rules look in Next.js and React code. Use it when the project uses that stack and you need a concrete example.

These are examples of how the general rules look in one popular stack. Framework APIs change between versions, so confirm the current spelling in the official docs (for example through the Context7 MCP) before relying on any line here.

## Server vs browser

| General rule | How it looks in Next.js (App Router) |
|---|---|
| Server by default, browser only where needed | Pages and layouts are Server Components (components that run only on the server) by default. A file starting with `'use client'` becomes a boundary: everything it imports and renders directly goes into the browser bundle. |
| Keep the browser part small | Put `'use client'` on the small interactive component (a search box, a toggle), not on the page or layout. Server Components can be passed into a client component as `children`. |
| Plain data across the boundary | Props passed to client components must be serializable (plain data that can become JSON, no functions). |
| Secrets stay on the server | Only env vars prefixed `NEXT_PUBLIC_` are included in the browser bundle; others are replaced with an empty string there. |
| Server-only modules fail the build if imported in the browser | Add `import 'server-only'` at the top of data access, pricing and auth modules. |

## Server actions and route handlers

- A function marked `'use server'` is reachable by a direct POST request, not only through your form. The Next.js docs say to verify authentication and authorization inside each one.
- A page-level redirect for logged-out users does not protect actions defined on that page.
- Next.js recommends a server-only Data Access Layer (DAL: one module that all database reads and writes go through) that does the permission checks and returns minimal DTOs (small objects with only the fields the screen needs). The `'use server'` action stays thin and calls the DAL.
- Return `{ success: true }` or a small DTO, not the updated row.
- Folders in square brackets (`[id]`) are user input. Validate them.
- Next.js lists `proxy.ts` (code that runs before every request) and `route.ts` (API endpoints) files as high-power areas that deserve extra audit time.

Sketch:

```ts
// data/orders.ts
import 'server-only'
export async function cancelOrder(orderId: string) {
  const user = await requireUser()                // authenticate
  const order = await db.orders.find(orderId)
  if (!order || order.tenantId !== user.tenantId) // authorize this record
    throw new Error('Not found')
  await db.orders.update(orderId, { status: 'cancelled' })
  return { ok: true }                             // minimal result
}

// app/orders/actions.ts
'use server'
import { z } from 'zod'
import { cancelOrder } from '@/data/orders'
export async function cancelOrderAction(input: unknown) {
  const { orderId } = z.object({ orderId: z.string().uuid() }).strict().parse(input) // validate
  return cancelOrder(orderId)
}
```

## Framing headers

Set `Content-Security-Policy: frame-ancestors ...` through the framework's response headers config (for example `headers()` in `next.config.js`) or in the request proxy. Not in a `<meta>` tag.

## React state and effects

| Instead of | Do |
|---|---|
| `useEffect(() => setFullName(first + ' ' + last), [first, last])` | `const fullName = first + ' ' + last` during render |
| An effect that runs when a "submitted" flag flips | Do the work in the submit handler |
| An effect that resets state when a prop changes | Give the component a `key` tied to that prop |
| Recomputing an expensive list every render | `useMemo`, only if measured to be slow |

A `message` event listener for an iframe is a legitimate effect, with cleanup:

```tsx
useEffect(() => {
  function onMessage(event: MessageEvent) {
    if (event.origin !== ALLOWED_ORIGIN) return
    if (event.source !== frameRef.current?.contentWindow) return
    const msg = MessageSchema.safeParse(event.data)
    if (!msg.success) return
    onPick(msg.data.optionIds) // IDs only; the server prices them
  }
  window.addEventListener('message', onMessage)
  return () => window.removeEventListener('message', onMessage)
}, [onPick])
```

*See also: Next.js docs, "Server and Client Components" and "How to think about data security in Next.js"; React docs, "You Might Not Need an Effect"; MDN, "Window: postMessage()" and "CSP: frame-ancestors".*
