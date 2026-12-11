# ADR-103: Use native HTML elements and input types; don't rebuild them

- **Status:** Accepted
- **Date:** 2026-12-11
- **Applies to:** this project. Proposed for the Work Project Template as an addition to ADR-001.

## Context

ADR-001 already says "semantic HTML first". In practice, AI-generated and hand-built interfaces often still create a `div` with ARIA roles, `tabindex`, and key handlers to imitate a button, or a text box plus a script to imitate a date picker. Those imitations miss behavior browsers and assistive technology give the real element for free: keyboard support, form validation, mobile keyboards and pickers, screen reader announcements, autofill, and high-contrast mode. They're also more code for non-developer maintainers to keep working.

## Decision

- **Use the element that does the job:** `button` for actions, `a href` for navigation, `select` for picking from a list, `input type="checkbox"` and `"radio"` for choices, `fieldset` + `legend` for groups, `details` + `summary` for show and hide, `dialog` for modals, `table` for tabular data, landmarks (`header`, `nav`, `main`, `aside`, `footer`) for page regions, and headings for structure.
- **Use the input type that matches the data:** `search`, `url`, `email`, `number`, `date`, `range`, `tel`. Use built-in validation attributes (`required`, `min`, `max`, `step`, `pattern`) before adding script validation. Let the browser supply the picker.
- **Style the native element** instead of replacing it. Hide it and rebuild it only if a requirement truly can't be met, and record why in the TAD (ADR-001 A5).
- **ARIA fills gaps only:** for example `role="status"` for live result counts, `aria-describedby` for hints, and `aria-expanded` where no native element exists. Never add ARIA that repeats or contradicts native semantics.
- **`div` and `span` are for layout and styling only.** They're never interactive.

## Consequences

- Less code, fewer accessibility bugs, and better behavior on phones.
- Native controls look a little different in each browser. That's acceptable, and CSS can bring them close to the brand.
- Reviewers can reject a PR for an imitation control without needing to argue its accessibility details.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| N1 | The interface shall use a native HTML element or input type wherever one provides the needed behavior. |
| N2 | The interface shall not attach click or key handlers to `div` or `span` elements to make them act as controls. |
| N3 | If a native control is replaced, then the TAD shall record the requirement that forced it and how the replacement meets ADR-001. |
