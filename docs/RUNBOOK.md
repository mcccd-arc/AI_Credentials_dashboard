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
| Submission form and intake sheet | [form and sheet names], ARC shared drive | ARC shared drive |
| Intake Apps Script | Bound to the intake sheet; source in `intake/` | [Google account that owns the trigger] |

## Secrets and credentials

The site itself has none. Workflows use the built-in `GITHUB_TOKEN` (read-only by default).

| Secret | Where it lives | Owner | How to rotate |
|---|---|---|---|
| `GITHUB_TOKEN` for intake (fine-grained PAT: this repo, Issues: write) | Intake Apps Script → Project Settings → Script Properties | [person] | Before it expires (expiry: [date]): create a new token with the same scope, replace the Script Property, revoke the old one |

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
| Process submissions | As they arrive | Review the `submission` issue → open a PR → merge or decline → set the sheet row's status |
| Refresh college logos | When a college updates its identity | Re-export the Identifier PNG to `assets/logos/`; update `colleges.json` |

## Transfer ownership

1. Make sure the new owner is an owner of the `mcccd-arc` org.
2. Update `CODEOWNERS` and the branch ruleset's reviewers.
3. Give the new owner edit access to the ai.maricopa.edu page that embeds the site.
4. Intake: the new owner re-creates the `onFormSubmit` trigger under their account and deletes the old one, creates a new token, and replaces the Script Property.
5. Update the table at the top of this runbook.

## Known issues and gotchas

- Opening `index.html` directly from disk won't load data after Phase 1. Use a local server.
- Renaming the repository changes the Pages URL and breaks the iframe. Update the embed if that happens.
