# Status Code Reference — README

## Project Overview

A static, client-side web app that displays two reference tables extracted from a furnace service label PDF:

- **Status Code Table** — major/minor fault codes with descriptions
- **Menu Navigation Table** — system status display codes and main menu options

Both tables support live search filtering and render responsively: a standard `<table>` on desktop, card-based layout on mobile.

---

## File Structure

```
/
├── index.html          # Markup, layout, and section structure
├── css/
│   └── styles.css      # Responsive styles; desktop table + mobile card views
├── js/
│   └── app.js          # Deduplication, render functions, search filter logic
└── data/
    └── tables.js       # Raw data arrays: statusCodes[], menuNavigation[]
```

---

## How It Works

**Data (`tables.js`)** exports two plain arrays of objects — `statusCodes` (keys: `major`, `minor`, `description`) and `menuNavigation` (keys: `display`, `description`). No framework, no fetch, no build step.

**app.js** runs on page load and does four things:
1. Deduplicates both arrays via `removeDuplicates()`, keying on `["major","minor"]` and `["display"]` respectively to guard against accidental duplicate entries in the source data.
2. Renders the full dataset into both the `<table>` and the mobile card container.
3. Attaches an `input` listener to the search field.
4. On each keystroke, filters both datasets with a `JSON.stringify` lowercase includes check and re-renders.

**Responsive layout** is handled purely with CSS: `.desktop-table` is visible by default; `.mobile-cards` has `display:none`. A `@media (max-width: 768px)` block swaps them.

---

## Tradeoffs

### Data as a JS file vs. JSON / fetch
Keeping data in `tables.js` as a plain script means zero infrastructure — no server, no CORS handling, no async logic. The tradeoff is that the data is not truly portable (you can't `fetch()` it from another origin easily) and the file has to be loaded synchronously. For a local reference tool this is fine; for anything deployed it would be cleaner as a `data.json` loaded via `fetch`.

### `JSON.stringify` search
Using `JSON.stringify(item).toLowerCase().includes(term)` to filter is simple and covers all fields automatically. The downside is it can produce false positives — searching `"1"` matches every row that has a `1` anywhere in any field value. A more precise implementation would search each field independently and allow field-scoped queries (e.g., `major:34`).

### `innerHTML +=` for card rendering
The mobile card render loop uses `cards.innerHTML += \`...\`` inside a `forEach`. This re-parses the entire DOM on each iteration — fine for a few dozen rows, but would become slow with hundreds. Switching to a `DocumentFragment` with `appendChild` would fix this at essentially no cost.

### No sorting
Rows render in source order (the order they appear in `tables.js`). Adding a click-to-sort on column headers would make it much more useful for quick lookup, especially on the status code table.

### Search resets on every keystroke
The search filter re-renders both full table bodies on every `input` event. There's no debouncing. For this dataset size it's imperceptible, but a `setTimeout`-based debounce (e.g., 150ms) would be the right call at any meaningful scale.

---

## What I'd Add With More Time

- **Column sorting** — clickable `<th>` elements that toggle ascending/descending sort by that column. Most useful on Major/Minor for the status table.
- **Highlighted search matches** — wrap matched substrings in `<mark>` so users can see exactly why a row appeared in results.
- **Field-scoped search** — allow `major:34` or `display:CLn` style queries for power users.
- **Persistent search state** — sync the search term to the URL query string (`?q=34`) so a filtered view can be bookmarked or shared.
- **Anchor links per row** — give each status code a stable `id` so you can deep-link directly to a specific fault code.
- **Accessible sort/filter announcements** — add `aria-live` region to announce result counts to screen reader users when the table updates.
- **`fetch`-based data loading** — move `tables.js` to `tables.json` and load it async; decouples data from application logic and makes it easy to update without touching JS files.
- **Print stylesheet** — a `@media print` block that shows both tables cleanly on paper, useful for technicians who want a physical reference copy.
