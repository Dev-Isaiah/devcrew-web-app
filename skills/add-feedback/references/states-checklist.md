# States checklist

Every interactive part needs these, unless it truly can't be in that state.

| State | What it looks like | Notes |
|---|---|---|
| Normal | The default | |
| Hover | Slight change on pointer over | Mouse only, phones don't have it; never the only way to find something |
| Focus | Clear visible ring or outline | Must be visible on every background (WCAG 2.4.7, 2.4.11) |
| Pressed / active | Darker or pushed in | Shows the tap was felt |
| Disabled | Lower contrast, no pointer | Say why nearby if it's not obvious; consider leaving it enabled and explaining on tap |
| Loading | Spinner or "Saving..." in place of the label | Keep the button the same width; block double taps |
| Error | Red border plus a message in words | Never color alone |
| Success | Brief confirmation | See `add-feedback` |
| Selected / checked | For toggles, tabs, list items | Not by color alone |
| Empty | For lists, tables, search results | Say what goes here and how to add it |
| Long content | Very long names, many items | Wraps or truncates with the full text available |
