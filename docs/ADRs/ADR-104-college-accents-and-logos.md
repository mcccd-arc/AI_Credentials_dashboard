# ADR-104: College accent colors and identifier logos on Maricopa program cards

- **Status:** Proposed (needs a design comparison, then District Marketing and Communications review; SPEC Open question 7)
- **Date:** 2026-12-11
- **Applies to:** this project
- **Changes:** ADR-006 for this project. College colors appear alongside the district brand, and logo files are kept in the repo.

## Context

Maricopa programs are the dashboard's top priority. Showing each college's own color and logo on its cards makes those programs easy to spot and credits the right college. But:

- The district brand guide (`skills/brand-maricopa.md`) says logos are never altered (no recoloring, effects, rotation, or cropping) and are never the most dominant element. It also says the MCCCD logo goes with a college logo whenever both apply.
- Ten college palettes on one page can get loud, and many primary colors fail contrast as text on white.
- ADR-006 keeps logo files outside the repo. A website has to serve them, so they need to live in the repo.

## Options for the logo

| Placement | Assessment |
|---|---|
| Subtle background watermark | **Not recommended.** Fading a logo is an "effect" the brand guide forbids. Text over an image makes contrast unpredictable (WCAG 1.4.3). It also adds visual noise across many cards. |
| Large logo next to the title | Competes with the credential name and risks making the logo the dominant element. |
| **Small identifier badge in the card header, next to the college name** | **Recommended.** Uses each college's official *Identifier* mark at its minimum approved size, next to the college's name in text, so it's never the only signal. |

## Decision (proposed)

- **Accent:** one-college cards get a top border (about 4 px) in that college's primary color. It's decorative only, since the college name is in text. College colors are never used for text unless the pairing passes 4.5:1. Multi-college cards and the "Maricopa program" label use the district brand blue.
- **Logo:** the college's official Identifier PNG (RGB, full-color, or black where color fails), unaltered, at the guide's minimum size, in the card header beside the college name. It has `alt=""` because the name is right next to it. Multi-college cards show names only, no logo row.
- **District mark:** the standalone page header carries the MCCCD logo, which covers the guide's pairing rule. In embed mode the host page carries it.
- **Files:** web-sized copies of the official Identifier marks go in `assets/logos/<college-key>.png`, exported from `D:\AI\work\Logos`. Colors, logo paths, and full names go in `data/colleges.json`.
- **Before building:** make a small side-by-side comparison of the three placements with real cards, choose one, then send it to District Marketing and Communications.

## Consequences

- Maricopa programs stand out, and colleges are credited visibly.
- Needs Marketing approval, and the college colors must be checked before use.
- Logo files in the repo must be kept in step with official updates. This adds a runbook task.

## Requirements (EARS)

See SPEC BR-18 and BR-19, plus:

| ID | Requirement |
|---|---|
| L1 | The interface shall show college logos only as unaltered official files. |
| L2 | The interface shall not place text over a logo or use a logo as a background image. |
| L3 | If a college color is used as text or behind text, then the pairing shall meet 4.5:1. |
