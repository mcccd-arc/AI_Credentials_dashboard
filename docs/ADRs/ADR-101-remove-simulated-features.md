# ADR-101: Remove the prototype's simulated features

- **Status:** Accepted
- **Date:** 2026-12-08
- **Applies to:** this project

## Context

The prototype includes features that look real but aren't:

- **Pull Data NOW** and each source's **Pull now** button show progress messages on a timer and change nothing.
- The **Source Manager** saves added sources only in the visitor's own browser (`localStorage`). No one else sees them, and nothing crawls them.
- The **FAQ** describes a Supabase database, a crawler with content hashing, a "System Design doc", a weekly export, and demand scores calculated from BLS and Lightcast data. None of these exist.
- The header shows "Crawl cadence", "Scheduler Paused", and "continuously updated".
- The **Ask a question** box is a keyword match against the FAQ, but its label suggests an assistant.

A public page that speaks for the district can't claim things that aren't true. Visitors can't tell what's simulated, and `localStorage` use breaks the embed profile's no-storage rule (ADR-002, ADR-100).

## Decision

- Remove Pull Data NOW, the Source Manager, the `localStorage` code, the crawl and scheduler header box, and the Ask box.
- Keep the 20 recommended sources as a static **Where to find more credentials** list in `data/sources.json`.
- Rewrite the FAQ so every answer describes how the dashboard actually works.
- The removed code stays in Git history (commit `d15f95d` and earlier). It can come back once something real stands behind it.

## Consequences

- The page is smaller and every statement on it is true.
- "Keeping the data fresh" becomes a people-plus-automation process (scheduled link and staleness checks, AI-assisted verification, human review) instead of a button. See `docs/TAD.md`, Data review workflow.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| SIM1 | The dashboard shall not show a control or status message for work it doesn't perform. |
| SIM2 | The FAQ and interface text shall describe only processes and systems that exist. |
| SIM3 | If a simulated feature is brought back, then it shall first be connected to a real process and recorded in a new ADR. |
