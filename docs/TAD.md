# TAD: AI Credentials Dashboard

> Technical architecture document, started from `profiles/embed/TAD.md` and changed per ADR-100. Status: **Draft**, 2026-12-08.

## Users and purpose

A public, searchable list of credentials for AI and emerging-tech jobs, with Maricopa Community Colleges programs first. Visitors are students, employees, and community members, mostly reaching it through an iframe on ai.maricopa.edu. Contributors add and update credentials through GitHub, and reviewers approve changes (`docs/SPEC.md`).

## Platform and hosting

Profile: **embed**, with the departures in ADR-100.

- **Format:** static HTML, CSS, ES-module JavaScript, and JSON. No framework, dependencies, or build step.
- **Hosted at:** GitHub Pages from `main`, root folder. Expected URL: `https://mcccd-arc.github.io/AI_Credentials_dashboard/` (changes if the repo is renamed, SPEC Open question 5).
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
  vocab.json                    Allowed values: type, industry, format, region
  faq.json                      FAQ entries
  sources.json                  "Where to find more credentials"
schema/
  credential.schema.json        JSON Schema 2020-12; enums come from vocab.json
  faq.schema.json
  sources.schema.json
scripts/
  validate.mjs                  Run by CI: schema check, unique ids, vocab check
.github/
  workflows/validate.yml        On PRs: validate data, link check, accessibility scan
  ISSUE_TEMPLATE/               Suggest a credential (form), problem report, task
  pull_request_template.md
  CODEOWNERS
CONTRIBUTING.md
```

## Components

| Component | Responsibility | Requirements covered |
|---|---|---|
| `index.html` | Landmarks, headings, labeled controls, status region, EEO footer | BR-7, BR-15, accessibility criteria |
| `main.js` | Load the JSON files, handle load errors, set embed mode, start rendering | BR-14, BR-16, CT-2 |
| `filters.js` | Search, filter groups, cost limit, sort orders (default: Maricopa first, then most recently checked) | BR-2, BR-4, BR-5, BR-6, BR-9 |
| `render.js` | Cards, Maricopa label, tuition note, demand badges with icon and text, empty state, counts, FAQ (`<details>`), sources | BR-1, BR-3, BR-8, BR-10–13, SF-2, SF-3 |
| `styles.css` | Brand tokens on a white background, focus ring, reduced motion, 320 px reflow, embed rules | BR-14, ADR-001, ADR-006 |
| `data/*.json` + `schema/` | Content, separate from code, with allowed values | CT-1 |
| `validate.yml` + `scripts/validate.mjs` | Block bad data; report dead links; accessibility scan | CT-3, CT-4, CT-5 |
| Issue form + `CONTRIBUTING.md` | No-code and low-code ways to contribute | CT-6, CT-7 |
| Scheduled workflow (later) | Open an issue listing stale records and dead links | CT-8 |

## Data

### Stored about visitors

Nothing (SF-1). No cookies, browser storage, analytics, or outside requests.

### Credential record

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | Unique kebab-case slug. Never changes. |
| `name` | string | yes | Official name |
| `org` | string | yes | Issuing organization. For Maricopa programs, the college's full name. |
| `maricopa` | boolean | no (default `false`) | `true` for programs offered or supported by a Maricopa college. Drives BR-2 and BR-3. |
| `type` | enum | yes | From `vocab.json`: Certification, Certificate, Microcredential, Digital Badge, Industry Credential (plus any Maricopa program types added, such as Certificate of Completion) |
| `industry` | enum | yes | From `vocab.json` |
| `skills` | string[] | yes | 3 to 6 short tags |
| `desc` | string | yes | One or two plain-language sentences |
| `cost` | integer | yes | US dollars; `0` = free |
| `costNote` | string | no | Renewal fees, memberships, or what the cost covers |
| `costIsTuition` | boolean | no | `true` adds "\*Maricopa County Residents" (BR-13) |
| `duration` | string | yes | e.g. "~3 months prep", "2 semesters" |
| `format` | enum | yes | From `vocab.json` (normalizes the prototype's 9 variants) |
| `region` | enum | yes | Global, United States, Arizona |
| `languages` | string[] | no | Stored for future filtering |
| `url` | string | yes | Official page; must start with `https://` |
| `occupations` | string[] | yes | Related job titles |
| `signal` | enum | yes | `high`, `medium`, `low`, by the rubric in the FAQ (SPEC Open question 6) |
| `lastVerified` | date | yes | `YYYY-MM-DD` when a person last checked the provider page |

Renamed from the prototype: `occ` → `occupations`, `lang` → `languages`, `updated` → `lastVerified`. Possible additions, pending SPEC Open questions 3 and 4: `audience` and `colleges`.

### Other files

- `faq.json`: `[{ "id", "question", "answer" }]`. Answers are plain text; paragraphs are separated by blank lines.
- `sources.json`: `[{ "name", "url", "category", "why" }]`. `category` comes from `vocab.json`.
- `vocab.json`: `{ "type": [], "industry": [], "format": [], "region": [], "sourceCategory": [] }`. Filter labels are generated from these lists in this order.

### Backup and export

Git history is the backup and the change log. The JSON files are the export.

## Data review workflow (draft, SPEC Open question 2)

Three tiers, cheapest first. AI handles the routine checks, and people make the judgment calls.

| Tier | Who | What | When |
|---|---|---|---|
| 1. Automated | GitHub Actions | Schema, unique ids, vocab values, `https://` URLs, dead-link report, records with `lastVerified` older than 6 months | Every PR; monthly schedule |
| 2. AI-assisted | An AI assistant following `AGENTS.md` | Opens the provider page and checks name, cost, duration, format, and URL against the record. Posts a pass/mismatch table on the PR. Never merges. | Every data PR; monthly stale-record sweep |
| 3. Human | ARC reviewers (`CODEOWNERS`) | Required for: new credentials, `signal` changes, the `maricopa` flag, anything Tier 2 marks as a mismatch or unsure. Routine `lastVerified` bumps that pass Tier 2 need only a quick approval. | Before merge |

## Brand and layout

- Maricopa district brand (`skills/brand-maricopa.md`): `--brand-*` tokens, system font stack, **white background**, and minimal chrome so the page blends into an ai.maricopa.edu page.
- Brand blue for headings and primary buttons, brand black for body text, teal only at 14 px or larger, companion colors as fills only (at most two companions). Status fills carry brand-black text.
- Demand badges: high, medium, and low each pair a fill with a distinct icon and the word.
- No logo inside embed mode (the host page carries it). The standalone page uses the official MCCCD logo file with alt text, if used at all.
- Remove the prototype's Fraunces and Space Mono Google Fonts, the dotted paper background, and the editorial styling.

## Constraints

- Accessibility: ADR-001 (WCAG 2.2 AA). Key criteria are in the SPEC.
- Static site: ADR-100. Simulated features removed: ADR-101.
- Brand: ADR-006, `skills/brand-maricopa.md`, including its content rules (full college names on first reference, EEO statement, tuition note, no superlatives, no emoji).
- Data level: Public (ADR-004).
- No login.

## Repository security (when syncing to GitHub)

Apply when this branch is first pushed (ADR-007):

- Ruleset on `main`: require a pull request, at least one approving review, and the `validate` status check. Block force pushes and deletion.
- `CODEOWNERS`: data reviewers for `data/`; maintainers for `.github/`, `schema/`, `scripts/`, and `assets/`.
- Turn on Dependabot alerts, secret scanning, and push protection.
- Actions: read-only `GITHUB_TOKEN` by default. Allow GitHub-authored actions plus a short named list (for example the link checker), each pinned to a commit SHA.
- Require approval before workflows run for first-time outside contributors.
- At least two org owners on `mcccd-arc`.
- Turn on Issues (currently off) for the suggestion form. Leave Wiki and Projects off unless needed.

## Out of scope

Carried from the SPEC: no live crawling or pipeline, no Source Manager, no Ask box, no accounts or saved favorites.

## Open questions

See `docs/SPEC.md`, Open questions.
