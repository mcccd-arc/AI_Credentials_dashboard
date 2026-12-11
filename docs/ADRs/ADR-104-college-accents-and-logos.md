# ADR-104: College accent colors and logos on Maricopa program cards

- **Status:** Deferred (2026-12-11). A nice-to-have, not a requirement. Revisit in a future sprint if it becomes important.
- **Date:** 2026-12-11
- **Applies to:** this project

## Decision

For now, Maricopa program cards show **college names as text only**. No college colors and no logos. SPEC BR-18 and BR-19 are deferred. The `colleges` field (keys from `colleges.json`) leaves room to add both later without changing any records.

## Why deferred

Getting logos right means working through each college's identity rules (minimum sizes, clear space, approved versions), the district's pairing rule, and a District Marketing and Communications review. That's more effort than the feature is worth right now.

## Notes for whoever picks this up

**Design agreed in principle (2026-12-11):**

- A thin top border in the college's primary color on one-college cards.
- The college's official Identifier mark at minimum size in the card header, beside the college name, with `alt=""` because the name is right there.
- Multi-college cards show names only.
- If the colors make the page too loud, drop them and keep the logo.
- No watermark: the district guide forbids effects on logos, and text over an image fails contrast unpredictably.
- No large logo beside the title: the guide says a logo shouldn't be the dominant element.

**Logo files** (`D:\AI\work\Logos`, 2026 sets):

- All ten colleges have Identifier marks as PNG, JPG, and EPS.
- SVG exists only for the district (MCCCD horizontal and stacked) and some Scottsdale Community College marks.
- For crisp scaling, ask District Marketing or each college for SVG Identifiers, or export SVG from the EPS files.

**Where logos would live:**

- Storing logos outside the repository is a rule from the Work Project Template (ADR-006), not from the district brand guide as summarized in `skills/brand-maricopa.md`. That guide covers using logos (unaltered, not dominant, paired with the MCCCD logo), not where files are kept.
- A website has to serve the files somewhere. The repository (`assets/logos/`) is the right place: same origin, versioned, and reviewed.
- Linking to public files on the ARC shared drive isn't a good alternative. Google Drive isn't an image host (direct image links are unreliable and can be rate-limited), and it would be a cross-domain request, which ADR-100 doesn't allow.
- If this is built, record a project exception to ADR-006's storage rule here, or relax the rule in the template.

**Before building:** check each college color's contrast (it's decorative only, never text unless the pairing passes 4.5:1), then get District Marketing and Communications approval.
