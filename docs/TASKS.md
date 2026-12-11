# TASKS: AI Credentials Dashboard

> Ordered steps, grouped into phases. Each phase is one pull request and leaves the site working. Check off a task when it passes its check. Requirement IDs are from `docs/SPEC.md`. Background on the prototype is in `docs/PROTOTYPE_REVIEW.md`.

## Phase 0: Project setup (branch `setup/project-docs`)

- [x] **T0.1** Copy the applicable Work Project Template files
- [x] **T0.2** Write README, AGENTS, CLAUDE, SPEC, TAD, TASKS, RUNBOOK skeleton, ADRs 100–104, prototype review
- [ ] **T0.3** Gordon reviews SPEC and TAD (ADR-102 accepted; ADR-104 deferred, 2026-12-11)
- [x] **T0.4** Push the branch and secure the repo (TAD, Repository security), 2026-12-11. Merge by PR.

## Phase 1: Split the file, no visible change

- [x] **T1.1** Move CSS to `assets/css/styles.css` and JavaScript to `assets/js/` as ES modules, with JSDoc on every function (covers: CT-2)
- [x] **T1.2** Move the 20 records to `data/credentials.json` (pretty-printed, sorted by `id`), FAQ to `data/faq.json`, and recommendations to `data/sources.json`; load with `fetch` (covers: CT-1)
- [x] **T1.3** Check: served with `python -m http.server`, the page looks and works the same as `main` (2026-12-11: compared side by side in Chrome. Cards, stats, search, filters, sorts, reset, FAQ, Ask box, Source Manager, and Pull button all match. The only difference is the order of ties: same-count filter options are now A→Z, and same-cost cards in the cost sorts are by name, so the display doesn't depend on record order in the file. No console errors.)

## Phase 2: Remove simulated features and fix the text (ADR-101)

- [ ] **T2.1** Remove Pull Data NOW, Source Manager, `localStorage`, the crawl and scheduler header box, and the Ask box (covers: SF-1, SF-4)
- [ ] **T2.2** Add the static "Where to find more credentials" section from `sources.json` (covers: BR-12)
- [ ] **T2.3** Rewrite the FAQ to match how the dashboard works; draft the demand-level rubric for review (covers: BR-11; needs: SPEC Open question 6)
- [ ] **T2.4** Add the data-load error message (covers: BR-16)

## Phase 3: Data model and validation

- [ ] **T3.1** Write `data/vocab.json` (including `audience`), `data/colleges.json` (ten colleges, key and full name), and `data/site.json` (tuition URL; form URL once it exists)
- [ ] **T3.2** Migrate records: normalize the vocab fields; rename `occ`, `lang`, `updated`; add `audience`, `costType`, and optional `colleges`, `credits`, `costNote`
- [ ] **T3.3** Write the schemas and `scripts/validate.mjs` (schema, unique ids, vocab and college keys) (covers: CT-3)
- [ ] **T3.4** Add `.github/workflows/validate.yml`: validation (blocking), link check (warning) (covers: CT-3, CT-4)
- [ ] **T3.5** Check: a deliberately broken test PR fails; `main` passes
- [ ] **T3.6** Re-verify all 20 records against provider pages and set `lastVerified`

## Phase 4: Maricopa programs first

- [ ] **T4.1** Default sort: Maricopa programs first, then most recently checked (covers: BR-2, BR-6)
- [ ] **T4.2** College names on cards; College and Audience filters (covers: BR-3, BR-5)
- [ ] **T4.3** Tuition display: "Tuition varies by residency" with a link to the district tuition and fees page; tuition records ignore the cost filter (covers: BR-13)
- [ ] **T4.4** Gather Maricopa AI and emerging-tech programs (certificates, degrees, noncredit, badges) with full college names and `credits`
- [ ] **T4.5** Update summary counts (covers: BR-10)

## Phase 5: Maricopa brand, accessibility, and safety

- [ ] **T5.1** Replace the prototype theme with Maricopa `--brand-*` tokens on white, using system fonts; remove Google Fonts (covers: SF-1, ADR-006)
- [ ] **T5.2** Render with DOM APIs (`textContent`); only `https://` links (covers: SF-2, SF-3)
- [ ] **T5.3** Native elements throughout (ADR-103): labels, `fieldset`/`legend`, `input type="search"` and `"range"`, `select`, `details` FAQ, landmarks; `role="status"` count; heading order; skip link; descriptive provider links (covers: BR-7, accessibility criteria)
- [ ] **T5.4** Focus ring, 12 px minimum text, demand badges with icon and text, reduced motion
- [ ] **T5.5** Empty state with Clear filters; Reset clears search, filters, and sort (covers: BR-8, BR-9)
- [ ] **T5.6** Text header ("Maricopa Community Colleges · AI Resource Center"); EEO statement in the footer (covers: BR-15)
- [ ] **T5.7** Add an axe or pa11y scan to `validate.yml` (covers: CT-5)
- [ ] **T5.8** Manual pass: keyboard only, NVDA or Narrator spot check, 320 px, 200% zoom

## Phase 7: Submission intake (ADR-102)

- [x] **T7.1** Decide the intake tool: Google Form, employees only (2026-12-11)
- [ ] **T7.2** Build the Google Form on the ARC shared drive (MCCCD-only, verified emails; native question types; choices from `vocab.json` and `colleges.json`) and its response sheet with status columns (covers: IN-1, IN-2, IN-3, IN-5)
- [ ] **T7.3** Write `intake/Code.js`: on submit, open a `submission` issue with credential details only; write the issue URL back to the sheet (covers: IN-4)
- [ ] **T7.4** Create the fine-grained token (Issues: write, this repo, with an expiry); store it in Script Properties; record the owner in the runbook
- [ ] **T7.5** Add "Suggest a credential (Maricopa employees)" to the dashboard (covers: BR-17)
- [ ] **T7.6** Check: a test submission becomes an issue with no personal data, then a PR that passes validation, then a merged record (covers: IN-6)

## Phase 8: Contributing docs

- [ ] **T8.1** `CONTRIBUTING.md`: how submissions are reviewed (the three tiers), how to edit data in GitHub's web editor, and how to clone for code changes (covers: CT-7)
- [ ] **T8.2** `CODEOWNERS` (Gordon to start); PR template data checklist
- [ ] **T8.3** Write the instructions for Tier 2 AI verification

## Phase 9: Publish and embed

- [x] **T9.1** Turn on GitHub Pages (`main`, root) (`skills/github-pages.md`). On since 2026-12-11, HTTPS enforced: https://mcccd-arc.github.io/AI_Credentials_dashboard/
- [ ] **T9.2** Embed mode `?embed=1` (covers: BR-14)
- [ ] **T9.3** Gordon tests the iframe on an ai.maricopa.edu page; record the result and page URL in the TAD (needs: SPEC Open question 1)
- [ ] **T9.4** Complete `docs/RUNBOOK.md`
- [ ] **T9.5** Test every requirement and record the results below

Pages was turned on early (2026-12-11, after Phase 1) so Gordon can test the iframe. Until Phase 9, the live site shows each phase as it merges, including the prototype's simulated features until Phase 2.

## Later (P2)

- [ ] **T10.1** Monthly scheduled workflow: issue listing stale records and dead links (covers: CT-8)
- [ ] **T10.2** GitHub Action: an issue labeled `approved` opens the PR (covers: IN-8)
- [ ] **T10.3** Email the submitter the outcome (covers: IN-7)
- [ ] **T10.4** Add ARC domain members as a maintainers team; update `CODEOWNERS` and the ruleset
- [ ] **T10.5** College accents and Identifier logos (ADR-104, deferred): see that ADR for what's known; drop the colors if the page gets too loud (covers: BR-18, BR-19)
- [ ] **T10.6** MCCCD logo (RGB SVG) in the standalone header

## Test results

| ID | Pass/Fail | Notes |
|---|---|---|
| BR-1 | | |
