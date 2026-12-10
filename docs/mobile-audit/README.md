# Phone view audit against the mobile-web-app standard (WP0.1)

Date: 2026-12-10. Chromium (Playwright) at 320×640, 390×844 and 1280×800, the dev server with an empty
database (one Todo task). Screenshots: `before-<width>-<screen>.png` in this folder. Phone layout is
below 640 px (SPEC 14).

## Already meets the standard

- `viewport-fit=cover`, `apple-mobile-web-app-*` meta tags, theme colour that follows the theme.
- One 56 px top bar with the only `h1`; a fixed bottom bar with 3 tabs (icon + label), `aria-current`, safe-area padding.
- Bottom sheets for adding a task, full-screen pages for Report and Backup, with Escape and the phone's Back closing them.
- Sheet stays above the on-screen keyboard (`visualViewport` inset).
- No sideways scroll on any phone screen at 320 or 390 px (`scrollWidth - clientWidth = 0`), nor at 1280 px.
- No input under 16 px on phone screens.

## Findings

| # | Severity | Finding | Rule | Fix in |
| --- | --- | --- | --- | --- |
| 1 | high | Page pinch and double-tap zoom are possible: no `maximum-scale=1`, `touch-action` is `auto`, no `gesturestart` block for iOS | §3 | WP0.2 |
| 2 | medium | No `@media (pointer: coarse)` 16 px floor for inputs; the 1280 px layout has one input under 16 px, so a tablet or touch laptop would zoom in | §3 | WP0.2 |
| 3 | medium | No e2e test for sideways scroll across 320/390/768/1024/1280 (only spot checks at iPhone SE size) | §4, §9 | WP0.3 |
| 4 | high | Touch targets under 40 px on cards: status chip 66×24, drag handle 24×32, card menu ⋯ 36×36, hh:mm / Decimal toggle 32 px high | §5 | WP0.4 |
| 5 | medium | Statistics: month arrows 32×32, calendar days ~38–42×36, Workday hours row 34 px high | §5 | WP0.4 |
| 6 | high | Sheets, full-screen pages and the card menu don't trap focus, and focus doesn't return to the opener on close | §5 | WP0.4 |
| 7 | low | No press feedback (`:active` scale/brightness) on buttons | §5 | WP0.4 |
| 8 | low | Standalone mode: no `overscroll-behavior` on the page, so iOS rubber-band scrolling shows behind the fixed bars | §8 | WP0.5 |

Not applicable: sidebar at `lg` (the app's desktop layout is a single-column page by design, SPEC 14);
"Me" tab and sign-out (no accounts); growing-list filters (one person's task list; revisit if lists get long).
Decision for WP0.2, to confirm with the user: blocking page zoom is an accessibility trade-off; the
standard blocks it, and the user asked for the standard.

## After (WP0.2–WP0.5)

Screenshots: `after-<width>-<screen>.png`. Same measurements: no sideways scroll at any width,
`touch-action: pan-x pan-y`, no field under 16 px on touch screens. Findings 1–8 are fixed. The
probe still lists the status chip, drag handle, card menu, month arrows and Workday hours by their
visible size; each has a 44 px tap area (`.hit-area`, checked by the e2e test). Calendar days are
40 px high, which the standard allows in dense grids.

Seen while checking, not fixed: the Statistics screen has a second `h1` ("Statistics") below
"Task Tracker", where the standard asks for one per page.
