# Prototype review

Findings from reviewing the original `index.html` (commit `d15f95d`, 633 lines, 53 KB) on 2026-12-08. The decisions that came out of this review are in ADR-100 and ADR-101. The fixes are scheduled in `docs/TASKS.md`.

## What's in the file

| Lines | Contents |
|---|---|
| 10–206 | All CSS (Fraunces and Space Mono from Google Fonts, cream "paper" theme) |
| 209–295 | Markup: header, stats strip, filter sidebar, card grid, Source Manager, FAQ, footer |
| 298 | `window.CREDENTIALS`: 20 records on one 12.5 KB line |
| 299–393 | Filters, search, sort, card rendering, stats |
| 395–414 | "Pull Data NOW": timer-driven fake progress messages |
| 416–558 | Source Manager: 20 recommended sources, a user list in `localStorage`, fake "Pull now" |
| 560–630 | 14 FAQ entries and a keyword-match "Ask" box |

## Maintainability

- Data is one 12.5 KB line, so any edit shows the whole line as changed, and editing in the GitHub web UI is error-prone.
- Content (credentials, FAQ, sources) is mixed in with code.
- Filter values have drifted: `format` has 9 values across 20 records ("Online self-paced" vs. "Self-paced online"; "Online proctored exam" vs. "Online proctored, performance-based"). Each variant gets its own checkbox.
- Nothing validates the data. A missing comma breaks the whole page.
- `lang` is stored but never shown or filtered.

## Honesty of the interface

- Pull Data NOW and per-source Pull now do nothing.
- Source Manager additions live only in one visitor's browser.
- The FAQ describes a Supabase database, a crawler, a "System Design doc", weekly exports, and demand scoring from BLS and Lightcast. None of them exist. Demand levels were assigned by hand.
- The header claims "continuously updated" and shows a paused scheduler.

## Accessibility (WCAG 2.2 AA)

- Search, sort, cost slider, and the Ask input have no programmatic label (placeholders only; the Ask `<label>` isn't tied to its input).
- Filter checkbox groups aren't in `fieldset`/`legend`.
- Contrast failures (measured):
  - white on `#d6452b` = 4.43:1 (Pull button, high-demand badge)
  - white on `#b8893a` = 3.14:1 (medium-demand badge)
  - `#d6452b` on paper = 3.86:1 (kicker text, counts, warnings)
  - `#b8893a` on paper = 2.75:1 ("Paused", "Already in your list")
  - white on `#c9a87a` = 2.24:1 (disabled button)
- Much of the text is 9–10 px.
- Heading order jumps from `h1` to `h3`.
- The result count isn't announced when it changes.
- `outline:none` on inputs, and no focus style on buttons and links.
- Animations ignore `prefers-reduced-motion`.
- Decorative glyphs (`⌕`, `▾`, `↗`) are read aloud. "View credential ↗" links don't name the credential or say they open a new tab.
- Demand is shown by badge color plus a word, with no icon (ADR-001 asks for icon and text).

## Security and privacy

- Every record field goes into `innerHTML` unescaped. Once outside contributors edit data, an entry could inject markup or script.
- URLs aren't restricted to `https:`.
- Loads Google Fonts (a third-party request) and uses `localStorage`, both outside the embed profile's rules.

## Brand

- The editorial cream-and-red look doesn't match the Maricopa district brand and would clash on a white ai.maricopa.edu page.
- No EEO statement.
