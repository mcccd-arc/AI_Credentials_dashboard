# ADR-100: A small static site with JSON data, not a single-file embed

- **Status:** Accepted
- **Date:** 2026-12-08
- **Applies to:** this project
- **Changes:** parts of ADR-002 (single-file embed) and the `embed` profile for this project only

## Context

The dashboard is a public page that stores nothing about visitors and will be embedded on ai.maricopa.edu, which fits the `embed` profile. But the profile's single-file rule doesn't fit its main need: **many people, most of them not developers, will add and update credentials over time.** In the prototype the 20 records sit on one 12.5 KB line inside `index.html`, so every data edit is a code edit, diffs are unreadable, and one missing comma breaks the page.

ADR-005 requires a project ADR when a tool serves people outside the district's Workspace organization. This tool serves students and the public.

## Decision

Keep everything about the embed profile except the single-file rule:

- **Several static files.** `index.html`, `assets/css/`, `assets/js/` (ES modules), and `data/*.json`, served by GitHub Pages. No framework, no build step, no runtime dependencies.
- **Data in JSON, checked automatically.** `data/credentials.json`, `faq.json`, `sources.json`, and `vocab.json`, each with a JSON Schema in `schema/`. A GitHub Action validates every pull request. Dev-only tools (validators, link checker, accessibility scanner) run in GitHub Actions only.
- **Same-origin requests only.** The page loads its own JSON files with `fetch`. It makes no request to any other domain: no web fonts, CDNs, analytics, cookies, or browser storage (same as ADR-002).
- **Site at the repository root**, not `builds/<name>/`. The repository holds one deliverable, and a short Pages URL is easier to embed and share.
- **Public, no sign-in (ADR-005).** The site is public and stores nothing, so there is nothing to protect behind sign-in. The repository is public in `mcccd-arc` and must hold only public-level content (ADR-004, D7).
- **Embed mode.** `?embed=1` hides the masthead and footer for use inside an iframe on a white page.

## Consequences

**Positive:**

- Contributors edit one readable JSON file, or fill out an issue form, and never touch code.
- Validation catches broken data before it reaches the live site.
- Data and code changes are reviewed separately.

**Negative:**

- Opening `index.html` straight from disk no longer works, because browsers block `fetch` from `file://`. Preview with a local server (`python -m http.server`).
- More files to understand than a single embed. `AGENTS.md` and `docs/TAD.md` map them.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| S1 | The site shall run from the repository's static files on GitHub Pages with no build step. |
| S2 | The site shall not request any resource from another domain. |
| S3 | The site shall not store or transmit anything a visitor types. |
| S4 | When a pull request changes `data/`, the validation workflow shall check it against `schema/` and block the merge on failure. |
| S5 | While displayed inside an iframe 320 px or wider, the site shall remain fully usable. |
