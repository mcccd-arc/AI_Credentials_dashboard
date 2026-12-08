# TASKS: AI Credentials Dashboard

> Ordered steps, grouped into phases. Each phase is one pull request and leaves the site working. Check off a task when it passes its check. Requirement IDs are from `docs/SPEC.md`. Background on the prototype is in `docs/PROTOTYPE_REVIEW.md`.

## Phase 0: Project setup (branch `setup/project-docs`)

- [x] **T0.1** Copy the applicable Work Project Template files: ADRs, ARC area, brand and Pages skills, embed profile, `.gitignore`
- [x] **T0.2** Write README, AGENTS, CLAUDE, SPEC, TAD, TASKS, RUNBOOK skeleton, ADR-100, ADR-101, prototype review
- [ ] **T0.3** Gordon reviews SPEC and TAD; answer or assign the Open questions
- [ ] **T0.4** Push the branch and secure the repo (TAD, Repository security), then merge by PR

## Phase 1: Split the file, no visible change

- [ ] **T1.1** Move CSS to `assets/css/styles.css` and JavaScript to `assets/js/` as ES modules, with JSDoc on every function (covers: CT-2)
- [ ] **T1.2** Move the 20 records to `data/credentials.json` (pretty-printed, sorted by `id`), FAQ to `data/faq.json`, and recommendations to `data/sources.json`; load with `fetch` (covers: CT-1)
- [ ] **T1.3** Check: served with `python -m http.server`, the page looks and works the same as `main`

## Phase 2: Remove simulated features and fix the text (ADR-101)

- [ ] **T2.1** Remove Pull Data NOW, Source Manager, `localStorage`, the crawl and scheduler header box, and the Ask box (covers: SF-1, SF-4)
- [ ] **T2.2** Add the static "Where to find more credentials" section from `sources.json` (covers: BR-12)
- [ ] **T2.3** Rewrite the FAQ to match how the dashboard works; draft the demand-level rubric for review (covers: BR-11; needs: SPEC Open question 6)
- [ ] **T2.4** Add the data-load error message (covers: BR-16)

## Phase 3: Data model and validation

- [ ] **T3.1** Write `data/vocab.json`; normalize `type`, `industry`, `format`, `region` in all records
- [ ] **T3.2** Rename fields (`occupations`, `languages`, `lastVerified`); add `maricopa`, `costNote`, `costIsTuition`
- [ ] **T3.3** Write the three schemas and `scripts/validate.mjs` (schema, unique ids, vocab) (covers: CT-3)
- [ ] **T3.4** Add `.github/workflows/validate.yml`: validation (blocking), link check (warning) (covers: CT-3, CT-4)
- [ ] **T3.5** Check: a deliberately broken test PR fails; `main` passes
- [ ] **T3.6** Re-verify all 20 records against provider pages and set `lastVerified`

## Phase 4: Maricopa programs first

- [ ] **T4.1** Default sort: Maricopa programs first, then most recently checked (covers: BR-2, BR-6)
- [ ] **T4.2** Maricopa label on cards and a "Maricopa programs" filter (covers: BR-3, BR-5)
- [ ] **T4.3** Tuition note for Maricopa programs (covers: BR-13)
- [ ] **T4.4** Gather and add Maricopa AI and emerging-tech programs (certificates, degrees, noncredit, badges). Full college names. (needs: SPEC Open questions 3 and 4)
- [ ] **T4.5** Update summary counts (covers: BR-10)

## Phase 5: Maricopa brand, accessibility, and safety

- [ ] **T5.1** Replace the prototype theme with Maricopa `--brand-*` tokens on white, using system fonts; remove Google Fonts (covers: SF-1, ADR-006)
- [ ] **T5.2** Render with DOM APIs (`textContent`); only `https://` links (covers: SF-2, SF-3)
- [ ] **T5.3** Labels for every control, filter `fieldset`/`legend`, `role="status"` count, heading order, skip link, `<details>` FAQ, descriptive provider links (covers: BR-7, accessibility criteria)
- [ ] **T5.4** Focus ring, 12 px minimum text, demand badges with icon and text, reduced motion
- [ ] **T5.5** Empty state with Clear filters; Reset clears search, filters, and sort (covers: BR-8, BR-9)
- [ ] **T5.6** EEO statement in the standalone footer (covers: BR-15)
- [ ] **T5.7** Add an axe or pa11y scan to `validate.yml` (covers: CT-5)
- [ ] **T5.8** Manual pass: keyboard only, NVDA or Narrator spot check, 320 px, 200% zoom

## Phase 6: Contributing

- [ ] **T6.1** `CONTRIBUTING.md`: three paths (issue form, GitHub web editor, local clone), with the field table (covers: CT-7)
- [ ] **T6.2** Issue forms: Suggest a credential (dropdowns from `vocab.json`), Report a problem (covers: CT-6)
- [ ] **T6.3** PR template data checklist; `CODEOWNERS` with reviewers (needs: SPEC Open question 2)
- [ ] **T6.4** Write the AI verification instructions for Tier 2 of the review workflow (TAD)
- [ ] **T6.5** Check: someone outside the project adds a credential without help

## Phase 7: Publish and embed

- [ ] **T7.1** Decide the repo name (SPEC Open question 5) before turning on Pages
- [ ] **T7.2** Turn on GitHub Pages (`main`, root) (`skills/github-pages.md`)
- [ ] **T7.3** Embed mode `?embed=1` (covers: BR-14)
- [ ] **T7.4** Gordon tests the iframe on an ai.maricopa.edu page; record the result and page URL in the TAD (needs: SPEC Open question 1)
- [ ] **T7.5** Complete `docs/RUNBOOK.md`
- [ ] **T7.6** Test every requirement and record the results below

## Later (P2)

- [ ] **T8.1** Monthly scheduled workflow: issue listing stale records and dead links (covers: CT-8)

## Test results

| ID | Pass/Fail | Notes |
|---|---|---|
| BR-1 | | |
