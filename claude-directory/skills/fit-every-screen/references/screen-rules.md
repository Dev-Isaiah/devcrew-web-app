# Screen rules

Layout: Viewport tag on every page, never `user-scalable=no` or `maximum-scale=1`. Wide tables: cards, or fix first column.

Menu: Phone: top or bottom bar with 3 to 5 sections, else "Menu" button. Tablet: top bar or narrow sidebar. Computer: always visible, current marked. Same sections and names everywhere.

Touch: Hover extras in `@media (hover: hover) and (pointer: fine)`. Frequent phone actions low.

Typing: `type`, `inputmode`, `autocomplete` (`build-a-form`). Fields 16 px+, or iPhone zooms.

Edges: Bottom bars: `padding-bottom: calc(1rem + env(safe-area-inset-bottom))`, needs `viewport-fit=cover`. Full height: `min-height: 100vh`, then `100dvh`.

Computers: Survive two tabs on one record. Printed pages omit menus.

Home screen: HTTPS manifest on every page: `name`, `icons` (192, 512 px), `start_url`, `display: "standalone"`, `id`. iPhone: show a short how-to (Share > Add to Home Screen). Chrome, Edge offer install; Mac Safari: File > Add to Dock; not desktop Firefox. No Back button, so give every screen one.
