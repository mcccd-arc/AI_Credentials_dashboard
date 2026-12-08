# SPEC: AI Credentials Dashboard

- **Owner:** Gordon Inman, ARC Tri-chair
- **Status:** Draft
- **Last updated:** 2026-12-08

## Area

- **Primary area:** `arc` (see `docs/areas/arc/AREA.md`)
- **Also involves:** none
- **Departures from area defaults:** public repository and current repo name (see Open questions 5); public site with no sign-in (ADR-100)

## Purpose

Help students, employees, and community members find certifications, microcredentials, and training for AI and other emerging-tech jobs, with Maricopa Community Colleges programs shown first.

## Profile

- **Track:** Build
- **Project profile:** `embed`, with the departures in ADR-100 (several static files and same-origin JSON data instead of one self-contained file)
- **Why this profile:** it's a public page that stores nothing about visitors and lives inside an iframe on ai.maricopa.edu. The data has to be editable by people who don't write code, so it lives in separate JSON files.

## Users and roles

| Role | Who | What they can do |
|---|---|---|
| Visitor | Students, employees, and community members, often arriving from ai.maricopa.edu | Search, filter, sort, read, follow links to providers |
| Contributor | Anyone with a GitHub account | Suggest a credential (issue form) or propose a data change (pull request) |
| Reviewer | ARC-designated people (to be decided, Open question 2) | Review and approve data pull requests |
| Maintainer | Gordon Inman, ARC Tri-chair | Merge, publish, change code and settings |

- **Sign-in organization:** none. The site is public and stores nothing, so ADR-005 sign-in doesn't apply (ADR-100). Contributors use their own GitHub accounts.
- **Device and setting:** any. Many visitors will be on phones, and most will see it inside an ai.maricopa.edu page on a white background.
- **What they already know:** visitors may know nothing about credentials or tech jobs. Contributors may not know Git or JSON.

## Requirements

### Browsing (BR)

| ID | Requirement | Priority |
|---|---|---|
| BR-1 | The dashboard shall show each credential as a card with its name, provider, type, field, skills, cost, time to complete, format, region, related jobs, last-checked date, and a link to the provider's official page. | P0 |
| BR-2 | While the visitor hasn't chosen a sort order, the dashboard shall list Maricopa programs before all other credentials. | P0 |
| BR-3 | The dashboard shall label each Maricopa program with visible text, not color alone. | P0 |
| BR-4 | When the visitor types in the search box, the dashboard shall show only credentials whose name, provider, description, skills, related jobs, or field contain that text. | P0 |
| BR-5 | When the visitor selects filter options, the dashboard shall show only credentials that match every active filter group: Maricopa program, field, type, format, demand, region, and maximum cost. | P0 |
| BR-6 | When the visitor chooses a sort order (Maricopa first, recently checked, demand, cost low to high, cost high to low, name), the dashboard shall reorder the results. | P0 |
| BR-7 | When the number of results changes, the dashboard shall announce the new count to assistive technology. | P0 |
| BR-8 | If no credential matches, then the dashboard shall say so and offer a button that clears the filters. | P0 |
| BR-9 | When the visitor selects Reset, the dashboard shall clear the search, every filter, and the sort order. | P0 |
| BR-10 | The dashboard shall show summary counts: credentials listed, Maricopa programs, fields covered, and free options. | P1 |
| BR-11 | The dashboard shall show an FAQ that explains what each field means, how the data is gathered and checked, and what the demand levels mean. | P0 |
| BR-12 | The dashboard shall show a list of places to find more credentials. | P1 |
| BR-13 | Where a Maricopa program's cost is tuition, the card shall add the note "\*Maricopa County Residents". | P0 |
| BR-14 | Where the page is opened with `?embed=1`, the dashboard shall hide its masthead and footer and stay fully usable in a frame 320 px wide or wider. | P0 |
| BR-15 | While not in embed mode, the page shall show the district EEO / non-discrimination statement. | P0 |
| BR-16 | If the data can't be loaded, then the dashboard shall show a plain-language message and a way to try again. | P0 |

### Safety and privacy (SF)

| ID | Requirement | Priority |
|---|---|---|
| SF-1 | The dashboard shall not use cookies, browser storage, analytics, or requests to any domain other than its own. Links visitors choose to follow are the only exception. | P0 |
| SF-2 | The dashboard shall insert record text as text, never as HTML. | P0 |
| SF-3 | If a record's URL doesn't start with `https://`, then the dashboard shall not render it as a link. | P0 |
| SF-4 | The dashboard shall not show any feature that pretends to do work it doesn't do (ADR-101). | P0 |

### Content and contributions (CT)

| ID | Requirement | Priority |
|---|---|---|
| CT-1 | The repository shall keep credentials, FAQ entries, sources, and allowed filter values in separate JSON files under `data/`. | P0 |
| CT-2 | The site shall run from the repository's files with no build step. | P0 |
| CT-3 | When a pull request changes a data file, an automated check shall fail if any record breaks the schema, repeats an `id`, or uses a value not listed in `data/vocab.json`. | P0 |
| CT-4 | When a pull request changes a data file, an automated check shall report provider URLs that don't respond, without blocking the merge. | P1 |
| CT-5 | When a pull request changes code or styles, an automated check shall run an accessibility scan of the page. | P1 |
| CT-6 | The repository shall offer an issue form for suggesting a credential without editing files. | P1 |
| CT-7 | The repository shall document how to add or update a credential in `CONTRIBUTING.md`, for people who don't use Git. | P0 |
| CT-8 | Where a credential's last-checked date is more than 6 months old, a scheduled check shall list it in an issue for review. | P2 |

## Data

- **Data level (ADR-004):** Public. Credential information comes from providers' public pages.
- **What it must remember:** nothing about visitors. The repository holds credential records (fields in `docs/TAD.md`), FAQ entries, sources, and allowed filter values.
- **What it must never store:** anything about visitors; personal names or contact details of contributors or reviewers (Git history and GitHub profiles are enough); anything internal to ARC operations.

## Accessibility criteria

- Every control (search, sort, each filter, cost slider, reset, FAQ items) has a visible, programmatically associated label. Filter groups use `fieldset` and `legend`.
- The result count is a `role="status"` region (BR-7).
- Demand and Maricopa badges pair text with an icon or shape; color is never the only signal.
- Visible focus on every interactive element (sky ring with a brand-blue outer ring, per `skills/brand-maricopa.md`).
- Headings in order: `h1` page title, `h2` for Results, Where to find more, and FAQ; `h3` card titles.
- Text contrast of at least 4.5:1. Minimum text size 12 px; teal text no smaller than 14 px.
- Reflows at 320 px with no horizontal scroll, works at 200% zoom, and works inside the iframe.
- Animations only under `prefers-reduced-motion: no-preference`.
- Provider links name the credential and say they open in a new tab.

## Out of scope

- "Pull Data NOW", the Source Manager, crawling, and any live data pipeline (ADR-101). Automated refresh may come back later as a scheduled GitHub Action that opens issues or draft PRs for people to review.
- The keyword "Ask a question" box.
- Visitor accounts, saved favorites, or comparisons.
- Storing anything a visitor types.

## Done when

- [ ] Every P0 requirement passes when tested by hand.
- [ ] The page meets ADR-001: keyboard pass, automated scan, and screen reader spot check, standalone and inside an iframe.
- [ ] Colors come from the Maricopa `--brand-*` tokens on a white background (ADR-006).
- [ ] The page passes the checklist in `profiles/embed/PROFILE.md`, except the items ADR-100 changes.
- [ ] `docs/RUNBOOK.md` is complete.
- [ ] Gordon has tested the iframe embed from GitHub Pages on an ai.maricopa.edu page.

## Open questions

| # | Question | Owner |
|---|---|---|
| 1 | Does an iframe from `mcccd-arc.github.io` work on ai.maricopa.edu? If not, link to the Pages site instead. | Gordon (testing) |
| 2 | Review plan: who reviews data PRs, and which checks can AI do (URL and price match the provider page) versus people (new credentials, demand level, Maricopa flag)? Draft in `docs/TAD.md`. | Gordon + tri-chairs |
| 3 | Does this replace the "Professional Development Opportunities in AI" Google Sheet, or merge it in? If so, records likely need an `audience` field (students, employees, everyone). | Gordon (research) |
| 4 | Should Maricopa records list which colleges offer them (a `colleges` field), so visitors can filter by college? | Gordon |
| 5 | The area's naming rule is `arc-<short-name>`. Rename the repo to `arc-credentials-dashboard` before Pages goes live? Renaming later changes the Pages URL and breaks embeds. | Gordon |
| 6 | Who writes the demand-level rubric (high, medium, low), and should a level be required for Maricopa programs? | Gordon + tri-chairs |
