# TAD: AI Credentials Dashboard

> Technical architecture document, started from `profiles/embed/TAD.md` and changed per ADR-100 to ADR-104. Status: **Draft**, updated 2026-12-11.

## Users and purpose

A public, searchable list of credentials for AI and emerging-tech jobs, with Maricopa Community Colleges programs first. Visitors are students, employees, and community members, mostly reaching it through an iframe on ai.maricopa.edu. Maricopa employees suggest credentials through a signed-in form, and maintainers review every change in GitHub (`docs/SPEC.md`).

## Platform and hosting

Profile: **embed**, with the departures in ADR-100.

- **Format:** static HTML, CSS, ES-module JavaScript, and JSON. No framework, dependencies, or build step.
- **Hosted at:** GitHub Pages from `main`, root folder. URL: `https://mcccd-arc.github.io/AI_Credentials_dashboard/`. The repo name is kept so this URL stays stable.
- **Area:** `arc` · **Repository:** `mcccd-arc/AI_Credentials_dashboard`
- **Embedded on:** an ai.maricopa.edu (Drupal) page, by iframe in `?embed=1` mode. A full-page link sits under the iframe.
- **Who approved this location:** pending. Gordon is testing whether a Pages iframe works on the Drupal site.
- **Frame size:** 100% wide, about 1100 px tall, with scrolling inside the frame. Drupal is unlikely to allow a host-side script for auto-resizing.

### Repository visibility check (ADR-004)

- **Public** because GitHub Pages on this org serves a public site, and the audience is public.
- Checked 2026-12-08: the repo holds only the prototype page, public credential information, and project docs. No file IDs, internal URLs, rosters, or personal data.
- Keep it that way: ARC operations details belong in private repos or on the ARC shared drive.

## Target file layout

```text
index.html                      Semantic markup only
assets/
  css/styles.css                Maricopa --brand-* tokens, layout, embed-mode rules
  js/main.js                    Load data, read ?embed=1, wire events, first render
  js/filters.js                 Pure functions: match, search, sort (Maricopa first)
  js/render.js                  Cards, filters, stats, FAQ, sources (DOM APIs only)
  js/util.js                    safeUrl, date formatting, debounce
data/
  credentials.json              Credential records
  colleges.json                 The ten colleges: key and full name
  site.json                     Site settings: tuition page URL, submission form URL
  vocab.json                    Allowed values: type, industry, format, region, audience
  faq.json                      FAQ entries
  sources.json                  "Where to find more credentials"
schema/
  credential.schema.json        JSON Schema 2020-12; enums come from vocab.json and colleges.json
  colleges.schema.json
  faq.schema.json
  sources.schema.json
scripts/
  validate.mjs                  Run by CI: schema check, unique ids, vocab and college keys
intake/                         Apps Script for the submission form (ADR-102); no IDs or secrets
  Code.js                       onFormSubmit -> GitHub issue; status updates
  appsscript.json
  README.md                     Setup: form questions, trigger, token, Script Properties
.github/
  workflows/validate.yml        On PRs: validate data, link check, accessibility scan
  ISSUE_TEMPLATE/               Problem report, task (submissions arrive from intake/)
  pull_request_template.md
  CODEOWNERS
CONTRIBUTING.md
```

## Components

| Component | Responsibility | Requirements covered |
|---|---|---|
| `index.html` | Landmarks, headings, labeled controls, status region, EEO footer | BR-7, BR-15, accessibility criteria |
| `main.js` | Load the JSON files, handle load errors, set embed mode, start rendering | BR-14, BR-16, CT-2 |
| `filters.js` | Search, filter groups (college, audience, and the rest), cost limit, sort orders (default: Maricopa first, then most recently checked) | BR-2, BR-4, BR-5, BR-6, BR-9 |
| `render.js` | Cards, college names, tuition link, demand badges with icon and text, empty state, counts, FAQ (`<details>`), sources, Suggest link | BR-1, BR-3, BR-8, BR-10–13, BR-17, SF-2, SF-3 |
| `styles.css` | Brand tokens on a white background, focus ring, reduced motion, 320 px reflow, embed rules | BR-14, ADR-001, ADR-006 |
| `data/*.json` + `schema/` | Content, separate from code, with allowed values | CT-1 |
| `validate.yml` + `scripts/validate.mjs` | Block bad data; report dead links; accessibility scan | CT-3, CT-4, CT-5 |
| Intake: Google Form + sheet + `intake/` Apps Script | Employee submissions become GitHub issues with no personal data | IN-1 to IN-8 |
| `CONTRIBUTING.md` | How submissions are reviewed; how to edit data directly | CT-7 |
| Scheduled workflow (later) | Open an issue listing stale records and dead links | CT-8 |

## Data

### Stored about visitors

Nothing (SF-1). No cookies, browser storage, analytics, or outside requests.

### Credential record

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | Unique kebab-case slug. Never changes. |
| `name` | string | yes | Official name |
| `org` | string | yes | Who issues the credential, as shown on the card (e.g. "Google", "Rio Salado College", "Maricopa Community Colleges") |
| `colleges` | string[] | no | Keys from `colleges.json` (e.g. `rio-salado`) for every Maricopa college that offers it. Non-empty means it's a Maricopa program (BR-2, BR-3). |
| `audience` | enum[] | yes | From `vocab.json`: Students, Employees, Community |
| `type` | enum | yes | From `vocab.json`: Certification, Certificate, Microcredential, Digital Badge, Industry Credential (plus any Maricopa program types added, such as Certificate of Completion) |
| `industry` | enum | yes | From `vocab.json` |
| `skills` | string[] | yes | 3 to 6 short tags |
| `desc` | string | yes | One or two plain-language sentences |
| `costType` | enum | yes | `fixed` or `tuition`. `tuition` shows "Tuition varies by residency" and links to the district tuition page in `site.json` (BR-13). |
| `cost` | integer | when `fixed` | US dollars; `0` = free. Leave out for `tuition`. |
| `credits` | number | no | Credit hours for credit programs, so visitors can estimate cost |
| `costNote` | string | no | Renewal fees, memberships, or what the cost covers |
| `duration` | string | yes | e.g. "~3 months prep", "2 semesters" |
| `format` | enum | yes | From `vocab.json` (normalizes the prototype's 9 variants) |
| `region` | enum | yes | Global, United States, Arizona |
| `languages` | string[] | no | Stored for future filtering |
| `url` | string | yes | Official page; must start with `https://` |
| `occupations` | string[] | yes | Related job titles |
| `signal` | enum | yes | `high`, `medium`, `low`, by the rubric in the FAQ (SPEC Open question 6) |
| `lastVerified` | date | yes | `YYYY-MM-DD` when a person last checked the provider page |

Renamed from the prototype: `occ` → `occupations`, `lang` → `languages`, `updated` → `lastVerified`. Added: `colleges`, `audience`, `costType`, `credits`, `costNote`.

**Why `colleges` and not just `org`:** `org` is display text for the issuer, and it holds only one name. `colleges` is a list of fixed keys, which gives:

- programs offered at several colleges (one record, every college credited and filterable)
- reliable lookups by key instead of matching spelled-out names (and room for college colors or logos later, ADR-104)
- a college credited even when the issuer is someone else (a Google certificate taught through a college)
- a clean "College" filter
- the Maricopa flag derived from it (non-empty `colleges`), so there's no separate field to keep in step

Tuition-based records ignore the max-cost filter and stay visible. The filter's hint says so.

### Other files

- `faq.json`: `[{ "id", "question", "answer" }]`. Answers are plain text; paragraphs are separated by blank lines.
- `sources.json`: `[{ "name", "url", "category", "why" }]`. `category` comes from `vocab.json`.
- `vocab.json`: `{ "type": [], "industry": [], "format": [], "region": [], "audience": [], "sourceCategory": [] }`. Filter labels are generated from these lists in this order.
- `colleges.json`: `[{ "key", "name" }]` for the ten colleges.
- `site.json`: `{ "tuitionUrl": "https://www.maricopa.edu/students/tuition-payment-information/tuition-fees", "suggestFormUrl": "..." }`. One place to change links the page uses.

### Intake sheet (internal, ARC shared drive)

Form response columns match the credential fields, plus: timestamp, submitter email (verified by Google), submission ID, GitHub issue URL, and status (new, in review, approved, declined, merged). It's kept while the credential is listed, plus one year. It never leaves the shared drive (ADR-004, ADR-102).

### Backup and export

Git history is the backup and the change log. The JSON files are the export.

## Data review workflow (draft, SPEC Open question 2)

Three tiers, cheapest first. AI handles the routine checks, and people make the judgment calls. **Start small and adjust:** Gordon is the only maintainer at first. Once the routine settles, ARC domain members join as a GitHub team (named in `CODEOWNERS`), and the tiers stay the same.

| Tier | Who | What | When |
|---|---|---|---|
| 1. Automated | GitHub Actions | Schema, unique ids, vocab values, `https://` URLs, dead-link report, records with `lastVerified` older than 6 months | Every PR; monthly schedule |
| 2. AI-assisted | An AI assistant following `AGENTS.md` | Opens the provider page and checks name, cost, duration, format, and URL against the record. Posts a pass/mismatch table on the PR. Never merges. | Every data PR; monthly stale-record sweep |
| 3. Human | Maintainers (`CODEOWNERS`) | Required for: new credentials and submissions, `signal` changes, `colleges` changes, anything Tier 2 marks as a mismatch or unsure. Routine `lastVerified` bumps that pass Tier 2 need only a quick approval. | Before merge |

## Brand and layout

- Maricopa district brand (`skills/brand-maricopa.md`): `--brand-*` tokens, system font stack, **white background**, and minimal chrome so the page blends into an ai.maricopa.edu page.
- Brand blue for headings and primary buttons, brand black for body text, teal only at 14 px or larger, companion colors as fills only (at most two companions). Status fills carry brand-black text.
- Demand badges: high, medium, and low each pair a fill with a distinct icon and the word.
- College names as text only. College colors and logos are deferred (ADR-104).
- Standalone header: "Maricopa Community Colleges · AI Resource Center" set in text. The official MCCCD logo (an RGB SVG exists) can be added later. In embed mode the host page carries the branding.
- Native controls styled with CSS, never rebuilt (ADR-103).
- Remove the prototype's Fraunces and Space Mono Google Fonts, the dotted paper background, and the editorial styling.

## Constraints

- Accessibility: ADR-001 (WCAG 2.2 AA). Key criteria are in the SPEC.
- Static site: ADR-100. Simulated features removed: ADR-101. Submission intake: ADR-102. Native HTML: ADR-103. College accents and logos: ADR-104 (deferred).
- Brand: ADR-006, `skills/brand-maricopa.md`, including its content rules (full college names on first reference, EEO statement, no superlatives, no emoji). Tuition is linked rather than shown as an amount, so the residency note isn't needed (BR-13).
- Data level: Public (ADR-004).
- No login.

## Repository security

Applied 2026-12-11 (ADR-007). Change these settings only on purpose, and update this table when you do.

| Setting | Current value | Change when |
|---|---|---|
| Ruleset "Protect main" | Pull request required; review threads resolved; force pushes and deletion blocked; **0 approvals** (one maintainer can't approve their own PR) | Phase 3: add the `validate` check as required. T10.4: require 1 approval plus code owner review once the maintainers team exists |
| `CODEOWNERS` | Gordon for everything | T10.4: an ARC maintainers team for `data/`; code paths (`.github/`, `schema/`, `scripts/`, `assets/`, `intake/`) stay with people who maintain code |
| Dependabot alerts, secret scanning, push protection | On | |
| Actions `GITHUB_TOKEN` | Read-only; can't approve PRs | |
| Allowed actions | GitHub-owned only | When a workflow needs another action (such as a link checker), add it by name, pinned to a commit SHA |
| Workflow runs from forks | Approval required for all outside contributors | |
| Org owners | Two (`ExploreLearnMake`, `jim-ierley-mcccd`) | |
| Issues / Wiki / Projects | On / off / off | |
| Delete branch after merge | On | |
| Intake token | Not created yet | T7.4: a fine-grained PAT for this repo only, with Issues: write and an expiry date; owner and rotation in the runbook |

## Out of scope

Carried from the SPEC: no live crawling or pipeline, no Source Manager, no Ask box, no accounts or saved favorites.

## Open questions

See `docs/SPEC.md`, Open questions.
