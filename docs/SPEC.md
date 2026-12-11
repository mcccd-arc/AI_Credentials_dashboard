# SPEC: AI Credentials Dashboard

- **Owner:** Gordon Inman, ARC Tri-chair
- **Status:** Draft
- **Last updated:** 2026-12-11

## Area

- **Primary area:** `arc` (see `docs/areas/arc/AREA.md`)
- **Also involves:** none
- **Departures from area defaults:**
  - Public repository with no sign-in on the site (ADR-100).
  - The repo keeps its original name, `AI_Credentials_dashboard`, instead of `arc-<short-name>`, so the Pages URL stays stable (decided 2026-12-11).
  - The submission intake uses the district Google Workspace (ADR-102).
  - College logos are served from the repo (ADR-104).

## Purpose

Help students, employees, and community members find certifications, microcredentials, and training for AI and other emerging-tech jobs, with Maricopa Community Colleges programs shown first.

## Profile

- **Track:** Build
- **Project profile:** `embed`, with the departures in ADR-100. The submission intake is a second, smaller part (ADR-102).
- **Why this profile:** it's a public page that stores nothing about visitors and lives inside an iframe on ai.maricopa.edu. The data has to be editable by people who don't write code, so it lives in separate JSON files.

## Users and roles

| Role | Who | What they can do |
|---|---|---|
| Visitor | Students, employees, and community members, often arriving from ai.maricopa.edu | Search, filter, sort, read, follow links to providers |
| Submitter | Any Maricopa employee (MCCCD Google sign-in), no GitHub account needed | Suggest a credential through the submission form |
| Contributor | Anyone with a GitHub account | Propose data changes by pull request |
| Maintainer | Gordon Inman to start; ARC domain members as the work grows | Review submissions and data PRs, merge, change code and settings |

- **Sign-in organization:** none for the dashboard (public). The submission form requires the Maricopa County Community College District Google Workspace, so it reaches employees at every college and the District Office, but not students (ADR-005, ADR-102).
- **Device and setting:** any. Many visitors will be on phones, and most will see the dashboard inside an ai.maricopa.edu page on a white background.
- **What they already know:** visitors may know nothing about credentials or tech jobs. Submitters and many maintainers don't know Git or JSON.

## Requirements

### Browsing (BR)

| ID | Requirement | Priority |
|---|---|---|
| BR-1 | The dashboard shall show each credential as a card with its name, provider, type, field, skills, cost, time to complete, format, region, related jobs, last-checked date, and a link to the provider's official page. | P0 |
| BR-2 | While the visitor hasn't chosen a sort order, the dashboard shall list Maricopa programs (records with at least one college) before all other credentials. | P0 |
| BR-3 | The dashboard shall label each Maricopa program with the full name of each college that offers it, as visible text. | P0 |
| BR-4 | When the visitor types in the search box, the dashboard shall show only credentials whose name, provider, colleges, description, skills, related jobs, or field contain that text. | P0 |
| BR-5 | When the visitor selects filter options, the dashboard shall show only credentials that match every active filter group: college, audience, field, type, format, demand, region, and maximum cost. | P0 |
| BR-6 | When the visitor chooses a sort order (Maricopa first, recently checked, demand, cost low to high, cost high to low, name), the dashboard shall reorder the results. | P0 |
| BR-7 | When the number of results changes, the dashboard shall announce the new count to assistive technology. | P0 |
| BR-8 | If no credential matches, then the dashboard shall say so and offer a button that clears the filters. | P0 |
| BR-9 | When the visitor selects Reset, the dashboard shall clear the search, every filter, and the sort order. | P0 |
| BR-10 | The dashboard shall show summary counts: credentials listed, Maricopa programs, fields covered, and free options. | P1 |
| BR-11 | The dashboard shall show an FAQ that explains what each field means, how the data is gathered and checked, and what the demand levels mean. | P0 |
| BR-12 | The dashboard shall show a list of places to find more credentials. | P1 |
| BR-13 | Where a credential's cost is tuition, the card shall say "Tuition varies by residency" and link to the official tuition page, instead of showing a dollar amount. | P0 |
| BR-14 | Where the page is opened with `?embed=1`, the dashboard shall hide its masthead and footer and stay fully usable in a frame 320 px wide or wider. | P0 |
| BR-15 | While not in embed mode, the page shall show the district EEO / non-discrimination statement. | P0 |
| BR-16 | If the data can't be loaded, then the dashboard shall show a plain-language message and a way to try again. | P0 |
| BR-17 | The dashboard shall link to the submission form as "Suggest a credential (Maricopa employees)", opening in a new tab. | P0 |
| BR-18 | Where a Maricopa program is offered by one college, the card shall show that college's accent color and identifier logo, as set out in ADR-104. | P1 |
| BR-19 | Where a Maricopa program is offered by more than one college, the card shall list the colleges by name and use the district accent instead of one college's. | P1 |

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
| CT-1 | The repository shall keep credentials, colleges, FAQ entries, sources, and allowed filter values in separate JSON files under `data/`. | P0 |
| CT-2 | The site shall run from the repository's files with no build step. | P0 |
| CT-3 | When a pull request changes a data file, an automated check shall fail if any record breaks the schema, repeats an `id`, or uses a value not listed in `data/vocab.json` or `data/colleges.json`. | P0 |
| CT-4 | When a pull request changes a data file, an automated check shall report provider URLs that don't respond, without blocking the merge. | P1 |
| CT-5 | When a pull request changes code or styles, an automated check shall run an accessibility scan of the page. | P1 |
| CT-7 | The repository shall document how submissions are reviewed and how to edit data directly, in `CONTRIBUTING.md`. | P0 |
| CT-8 | Where a credential's last-checked date is more than 6 months old, a scheduled check shall list it in an issue for review. | P2 |

CT-6 (GitHub issue form) was replaced by the intake requirements below.

### Submission intake (IN), ADR-102

| ID | Requirement | Priority |
|---|---|---|
| IN-1 | The intake shall let any Maricopa employee submit a credential without a GitHub account. | P0 |
| IN-2 | The submission form shall require MCCCD Google sign-in. | P0 |
| IN-3 | The submission form shall use native field types: URL fields for links, number fields for cost, and choice lists built from `vocab.json` and `colleges.json` (ADR-103). | P0 |
| IN-4 | When a submission arrives, the intake shall open a GitHub issue labeled `submission` containing only the credential details, never the submitter's name or email. | P0 |
| IN-5 | The intake shall keep the submitter's email only in the intake sheet on the ARC shared drive. | P0 |
| IN-6 | When a maintainer approves a submission, the record shall reach `data/credentials.json` through a pull request that passes the CT-3 checks. | P0 |
| IN-7 | When a submission is approved or declined, the intake shall email the submitter the outcome. | P2 |
| IN-8 | Where a maintainer labels a submission issue `approved`, a GitHub Action shall open the pull request automatically. | P2 |

## Data

- **Data level (ADR-004):**
  - **Dashboard and repo: Public.** Credential information comes from providers' public pages.
  - **Intake sheet: Internal.** It holds submitter emails, on the ARC shared drive, behind MCCCD sign-in.
- **What it must remember:** nothing about visitors. The repo holds credential records (fields in `docs/TAD.md`), colleges, FAQ entries, sources, and allowed values. The intake sheet holds submissions and who sent them.
- **What it must never store:** anything about visitors; submitter names or emails in GitHub (issues, PRs, commits, data); anything internal to ARC operations in the repo.

## Accessibility criteria

- **Native HTML first (ADR-103).** Use the element or input type that already does the job (`button`, `a`, `select`, `input type="search|url|number|date|range|checkbox"`, `fieldset`/`legend`, `details`/`summary`, `dialog`, `table`). Never rebuild one out of `div`s with ARIA and scripts.
- Every control has a visible, programmatically associated `<label>`. Filter groups use `fieldset` and `legend`.
- The result count is a `role="status"` region (BR-7).
- Demand badges and college labels pair text with an icon or logo. Color is never the only signal.
- College accent colors are decorative and never carry text unless the pairing passes 4.5:1. College logos next to the college's name have empty `alt` so the name isn't read twice.
- Visible focus on every interactive element (sky ring with a brand-blue outer ring, per `skills/brand-maricopa.md`).
- Headings in order: `h1` page title, `h2` for Results, Where to find more, and FAQ; `h3` card titles.
- Text contrast of at least 4.5:1. Minimum text size 12 px; teal text no smaller than 14 px.
- Reflows at 320 px with no horizontal scroll, works at 200% zoom, and works inside the iframe.
- Animations only under `prefers-reduced-motion: no-preference`.
- Provider links name the credential and say they open in a new tab.

## Out of scope

- "Pull Data NOW", the Source Manager, crawling, and any live data pipeline (ADR-101).
- The keyword "Ask a question" box.
- Visitor accounts, saved favorites, or comparisons.
- Storing anything a visitor types.
- Submissions from students and the public through the form. They can't sign in to it. The FAQ points them to the ARC contact instead (Open question 8).
- Calculating tuition amounts (BR-13 links to the official page instead).

## Done when

- [ ] Every P0 requirement passes when tested by hand.
- [ ] The page meets ADR-001: keyboard pass, automated scan, and screen reader spot check, standalone and inside an iframe.
- [ ] Colors come from the Maricopa `--brand-*` tokens on a white background (ADR-006), plus approved college accents (ADR-104).
- [ ] The page passes the checklist in `profiles/embed/PROFILE.md`, except the items ADR-100 changes.
- [ ] A test submission travels from the form to a merged record without anyone needing GitHub except the maintainer.
- [ ] `docs/RUNBOOK.md` is complete, including the intake token and its owner.
- [ ] Gordon has tested the iframe embed from GitHub Pages on an ai.maricopa.edu page.

## Open questions

| # | Question | Owner |
|---|---|---|
| 1 | Does an iframe from `mcccd-arc.github.io` work on ai.maricopa.edu? If not, link to the Pages site instead. | Gordon (testing) |
| 2 | Review plan: start with Gordon as the only maintainer, adjust as we go, then add ARC domain members as a GitHub team. When to expand, and who? | Gordon |
| 3 | Does this replace the "Professional Development Opportunities in AI" Google Sheet or absorb it? The `audience` field is added either way. | Gordon (research) |
| 6 | Who writes the demand-level rubric (high, medium, low), and is a level required for Maricopa programs? | Gordon + tri-chairs |
| 7 | Will District Marketing and Communications approve college logos and accent colors on cards (ADR-104)? | Gordon → Marketing |
| 8 | Official tuition page: one district page, or each college's own page? (URL **[CONFIRM]**.) And which contact should students and the public use to suggest a credential? | Gordon |
| 9 | Intake tool: start with a Google Form (recommended, ADR-102) or go straight to a custom Apps Script form? | Gordon |

Resolved 2026-12-11: repo name stays as is (was 5); `colleges` and `audience` fields added (was 4).
