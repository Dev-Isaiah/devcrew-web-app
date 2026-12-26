# Put Stronghold in a project

Copy, don't retype. The files are finished and checked: contrast in all four themes, and the parts in Chrome, Firefox and WebKit (the engine inside Safari).

1. Copy `tokens.css`, `components.css` and the `fonts/` folder, with `OFL.txt`, into the project's styles folder. Keep `fonts/` next to `tokens.css`. Copy `components.js` only if the app uses Tabs or Menu.
2. Load `tokens.css` first, then `components.css`, once for the whole app.
3. Set the theme on the `<html>` tag: `data-theme="light"`. Blue is `blue`.
4. Copy `design-rules.md` and `parts.md` to `docs/design/`, so every later screen follows them.
5. Build the first real screen with the parts, then look at it at phone and computer size.

Not allowed to copy files from here? Ask for that one permission first. Still no: write out `tokens.css`, `components.css`, `design-rules.md` and `parts.md` in full, and load Archivo and Archivo Condensed through the framework's font loader or Google Fonts.

Then add one line to the project's `CLAUDE.md`: "Look: Stronghold (yellow). Rules in `docs/design/design-rules.md`, parts in `docs/design/parts.md`."

## With Tailwind (version 4)

Load `tokens.css`, then point Tailwind's names at the tokens. `inline` keeps the themes working:

```css
@import "tailwindcss";
@import "./tokens.css";

@theme inline {
  --color-page: var(--page);
  --color-surface: var(--surface);
  --color-line: var(--line);
  --color-text: var(--text);
  --color-muted: var(--text-muted);
  --color-action: var(--action);
  --color-on-action: var(--on-action);
  --color-danger: var(--danger);
  --font-sans: "Archivo", system-ui, sans-serif;
}
```

Add more names only when a screen needs them. Loading `components.css` too? Put it in Tailwind's components layer (`@import "./components.css" layer(components);`), so a utility class can still adjust a part.

## With a component kit (shadcn/ui, Material UI and others)

Keep the kit's parts. Give them these colors, the fonts and square corners through the kit's own theme settings. Skip `components.css`: two sets of buttons is worse than one.

## Light and dark

Light is the default. If the app offers both, save the person's choice, and set `data-theme` before the page draws so it doesn't flash.
