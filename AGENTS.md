# AGENTS.md

Instructions for any AI agent or assistant (Claude Code, Copilot, Codex, Cursor, and others) working in this repository. Read this file before doing anything else. People should start with [README.md](README.md).

This repository follows Gordon Inman's **Work Project Template**. It holds one project, the **AI Credentials Dashboard**, in the **`arc`** area (AI Resource Center, Maricopa Community Colleges district), on the **build** track, using the **`embed`** profile with the departures in ADR-100.

## What this project is

A public, searchable list of credentials for AI and emerging-tech jobs, with Maricopa programs shown first. It's hosted on GitHub Pages and embedded by iframe on ai.maricopa.edu (Drupal). Visitors are students, employees, and community members, many of them not technical. Contributors are often not developers either.

## Order of work

1. **Read first:** `docs/SPEC.md`, `docs/TAD.md`, `docs/TASKS.md`, every file in `docs/ADRs/`, `docs/areas/arc/AREA.md`, `profiles/embed/PROFILE.md`, and `skills/brand-maricopa.md`. `docs/PROTOTYPE_REVIEW.md` explains why things are changing.
2. **Check the current state.** The rebuild is in progress. See which TASKS are checked, and whether `data/credentials.json` exists yet, before following instructions that assume one state or the other.
3. **Work the task list in order.** One phase per pull request. Check off each task in `docs/TASKS.md` when it passes its check.
4. **Make only what the plan calls for.** Anything under "Out of scope" stays out. If something seems missing, ask; don't add it.
5. **Stop for review** after changing the SPEC, TAD, or TASKS.
6. **If a value says [CONFIRM]** or a SPEC Open question blocks the task, ask Gordon.
7. **Check against the plan** when done: list each requirement the change covers with pass or fail.

## Decisions already made

Don't reopen these unless Gordon asks. To change one, write a new ADR.

- **ADR-001, accessibility:** WCAG 2.2 AA target, 2.1 AA minimum. Part of done, not a later step.
- **ADR-002 + ADR-100:** a static site with no framework, no build step, and no runtime dependencies. Several files are allowed (HTML, CSS, ES-module JS, JSON). No requests to other domains (no web fonts, CDNs, or analytics), no cookies, no browser storage. Works inside an iframe from 320 px wide.
- **ADR-003, profiles:** `embed`, with ADR-100's changes.
- **ADR-004, data:** data level is **Public**. The repo is public, so it holds only public-level content: no personal data, internal ARC details, file IDs, or secrets.
- **ADR-006, brand:** Maricopa district tokens from `skills/brand-maricopa.md`, on a white background so the page blends into ai.maricopa.edu. Accent and companion colors are never text on a light background.
- **ADR-007, ownership:** the repo lives in `mcccd-arc`. Changes arrive by pull request. Keep `docs/RUNBOOK.md` current.
- **ADR-008, areas:** values come from `docs/areas/arc/AREA.md`.
- **ADR-101, no simulated features:** no button, status, or FAQ text for work that doesn't happen. Pull Data NOW, Source Manager, and the Ask box are removed. Bringing one back requires a real process and a new ADR.
- **ADR-102, intake (proposed):** employees suggest credentials through an MCCCD-only Google Form. An Apps Script opens a GitHub issue with credential details only. Submitter emails stay in the intake sheet on the ARC shared drive and never reach GitHub.
- **ADR-103, native HTML:** use the native element or input type (`button`, `select`, `fieldset`, `details`, `dialog`, `input type="date|url|number|search|range"`) and style it. Never imitate a control with `div`s, ARIA, and scripts.
- **ADR-104, college accents and logos (proposed):** one-college cards get that college's accent and its official Identifier logo beside the name. No watermarks, no altered logos, and college colors aren't used as text unless they pass 4.5:1.

ADR-005 (sign-in) and ADR-009 (document track) aren't copied here. The site is public and stores nothing; the intake form uses MCCCD sign-in through Google Forms.

## Project rules

1. **Escape all data.** Contributors outside the team edit the data. Insert record fields with `textContent` or DOM APIs, never `innerHTML` with data. Render a URL as a link only if it starts with `https://`.
2. **Don't invent credential facts.** Costs, durations, formats, and URLs come from the provider's official page. If you can't verify a value, leave it out and say so in the PR.
3. **Maricopa programs first.** A record is a Maricopa program when its `colleges` list isn't empty. The default sort puts those first. Use full college names in text ("Rio Salado College", not "RSC"). Tuition programs use `costType: "tuition"` and link to the official tuition page instead of showing a dollar amount.
4. **Brand content rules:** no superlatives or comparisons ("the best program"), no emoji, and the EEO statement on the standalone page.
5. **Separate data commits from code commits**, and separate PRs where practical, so content reviewers don't need to read code.
6. **Document every function with JSDoc.** Keep the code readable over clever. The maintainers may not be developers.
7. **Ask before adding** any library, tool, or dependency. Dev-only tooling may run in GitHub Actions only.

## Data conventions

The field table is in `docs/TAD.md` (Data → Credential record). In short:

- `id`: unique kebab-case slug; never change an existing one.
- `costType`: `fixed` (with `cost` in whole US dollars, `0` = free) or `tuition` (no `cost`; add `credits` if known). Ongoing fees go in `costNote`.
- `colleges`: keys from `data/colleges.json`, never spelled-out names. `org` stays the issuer as displayed.
- `audience`: one or more of the `audience` values in `vocab.json`.
- `lastVerified`: `YYYY-MM-DD`, the date a person (or an AI check a person approved) last confirmed the record against the provider page.
- `type`, `industry`, `format`, `region`: values must come from `data/vocab.json`, exactly as written there. To add a value, change `vocab.json` in the same PR and say why.
- Keep `credentials.json` sorted by `id` with two-space indentation, so diffs stay small.
- Before Phase 1 is done, the data is still the `window.CREDENTIALS` array in `index.html`, using the prototype's field names.

## Verifying a credential (Tier 2 review)

When asked to check data PRs or stale records (`docs/TAD.md`, Data review workflow):

- Open the record's `url` and compare name, cost, duration, format, and organization.
- Report a table: field | record value | provider page value | match / mismatch / couldn't find.
- Don't guess. If the page is unclear, blocks automated access, or has moved, mark it for human review.
- Never change `signal` or `colleges`, and never merge. Those are human decisions.
- For intake submissions, work only from the GitHub issue. Never copy submitter identity from anywhere into GitHub.

## Working locally

- Prototype (before Phase 1): open `index.html` directly.
- After Phase 1: `python -m http.server 8000`, then `http://localhost:8000` (and `?embed=1`).
- Check every UI change at 320 px wide, with the keyboard only, and in embed mode.

## Before you finish a change

- [ ] Data validates (after Phase 3: the same command `validate.yml` runs).
- [ ] No console errors; search, every filter, every sort, and Reset work.
- [ ] Keyboard pass with visible focus; contrast checked for new colors.
- [ ] No requests to other domains (browser Network tab).
- [ ] README, FAQ, SPEC, TAD, and TASKS reflect the change.

## Git

- `main` deploys to GitHub Pages. Work on a branch and open a PR. Never push directly to `main`.
- Commit messages say what changed and why. Mention the task ID (T3.2) where there is one.

## Where things go

| What | Where |
|---|---|
| Site | repo root: `index.html`, `assets/`, `data/` (ADR-100) |
| Schemas and validation script | `schema/`, `scripts/` |
| Submission intake Apps Script (no IDs or secrets) | `intake/` |
| College logos | `assets/logos/` (official Identifier files only) |
| Requirements, design, tasks, runbook | `docs/` |
| Decisions | `docs/ADRs/`; project ADRs are numbered from ADR-100 |
| Area details | `docs/areas/arc/AREA.md` |
| Brand and hosting know-how | `skills/` |
| Profile rules | `profiles/embed/` |
