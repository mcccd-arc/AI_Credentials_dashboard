# RUNBOOK: AI Credentials Dashboard

> Required before others use the site (ADR-007). **Status: skeleton**, completed in TASKS T7.5. Never put secret values here, only their names and where they live.

## At a glance

| | |
|---|---|
| **What it does** | Public, searchable list of AI and emerging-tech credentials, with Maricopa programs first |
| **Who uses it** | Visitors (public); contributors and reviewers through GitHub |
| **Profile** | `embed`, with ADR-100 departures (static site with JSON data) |
| **Live URL** | [Pages URL, once turned on] |
| **Embedded on** | [ai.maricopa.edu page URL] |
| **Area** | `arc` (`docs/areas/arc/AREA.md`) |
| **Repository** | `mcccd-arc/AI_Credentials_dashboard` |
| **Business owner** | Gordon Inman, ARC Tri-chair |
| **Technical owner** | Gordon Inman |
| **Backup technical contact** | [second `mcccd-arc` org owner] |

## Where things live

| Thing | Location | Owned by |
|---|---|---|
| Source code and data | `mcccd-arc/AI_Credentials_dashboard` | `mcccd-arc` org |
| Live site | GitHub Pages from `main`, root | `mcccd-arc` org |
| Embed | [Drupal page and block] | ai.maricopa.edu content editor |

## Secrets and credentials

None. The site has no backend, API keys, or tokens. Workflows use the built-in `GITHUB_TOKEN` (read-only by default). If a secret is ever added, list it here with its owner and how to rotate it.

## Deploy

- **Normal deploy:** merge a pull request into `main`. GitHub Pages republishes in a minute or two. Check the **Actions** tab ("pages build and deployment").
- **Preview locally:** `python -m http.server 8000` in the repo folder, then open `http://localhost:8000` (or `?embed=1`).
- **Roll back:** revert the merge commit in GitHub and merge the revert.

## Scheduled jobs

| Job | Workflow | When |
|---|---|---|
| [Stale-record and link check (T8.1)] | [`.github/workflows/...`] | [Monthly] |

## Routine tasks

| Task | How often | Steps |
|---|---|---|
| Review data PRs | As they arrive | Follow the review workflow in `docs/TAD.md` |
| Re-verify stale records | Monthly | Work through the scheduled issue; update `lastVerified` |
| Add new Maricopa programs | Each term | [steps] |

## Transfer ownership

1. Make sure the new owner is an owner of the `mcccd-arc` org.
2. Update `CODEOWNERS` and the branch ruleset's reviewers.
3. Give the new owner edit access to the ai.maricopa.edu page that embeds the site.
4. Update the table at the top of this runbook.

## Known issues and gotchas

- Opening `index.html` directly from disk won't load data after Phase 1. Use a local server.
- Renaming the repository changes the Pages URL and breaks the iframe. Update the embed if that happens.
