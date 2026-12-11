# AI Credentials Dashboard

A searchable, filterable list of certifications, microcredentials, digital badges, and training for AI and other emerging-tech jobs, with **Maricopa Community Colleges programs shown first**. It's a project of the **AI Resource Center (ARC)**, built to run on GitHub Pages and be embedded on ai.maricopa.edu. Anyone can suggest or update a credential.

> **Status: rebuild in progress.** The live site is the original prototype, now split into separate files (Phase 1), with 20 sample records and some simulated features that Phase 2 removes. The plan is in [`docs/SPEC.md`](docs/SPEC.md), [`docs/TAD.md`](docs/TAD.md), and [`docs/TASKS.md`](docs/TASKS.md).

## What it does

- Shows each credential as a card: provider, type, field, skills, cost, time to complete, format, region, related jobs, when it was last checked, and a link to the official page.
- Lists Maricopa programs first and labels them.
- Live search, stackable filters, and several sort orders.
- An FAQ explaining what the information means and how it's checked.
- A list of other places to find credentials.

## What changes in the rebuild

| Prototype | After the rebuild |
|---|---|
| Everything in one `index.html` | `index.html` plus `assets/` (CSS, JS) and `data/` (JSON) |
| Data on one 12.5 KB line of code | `data/credentials.json`, checked automatically on every pull request |
| Editorial cream-and-red style | Maricopa district brand on white, so it blends into ai.maricopa.edu |
| "Pull Data NOW", Source Manager, Ask box (simulated) | Removed (ADR-101); the recommended sources become a static list |
| FAQ describing systems that don't exist | FAQ that describes how it actually works |
| Not WCAG AA | WCAG 2.2 AA, checked by tools and by hand |

## Project documents

| File | What it is |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Instructions for AI assistants. Read before changing anything. |
| [`docs/SPEC.md`](docs/SPEC.md) | What the dashboard must do (requirements), and the open questions |
| [`docs/TAD.md`](docs/TAD.md) | How it's built: file layout, data fields, review workflow, brand, repo security |
| [`docs/TASKS.md`](docs/TASKS.md) | The rebuild, phase by phase |
| [`docs/RUNBOOK.md`](docs/RUNBOOK.md) | How to deploy, roll back, and hand it off |
| [`docs/PROTOTYPE_REVIEW.md`](docs/PROTOTYPE_REVIEW.md) | What was wrong with the prototype, and why |
| [`docs/ADRs/`](docs/ADRs/) | Decisions: template ADRs 001–008 and project ADRs 100+ |
| [`docs/areas/arc/AREA.md`](docs/areas/arc/AREA.md) | ARC area defaults: brand, GitHub home, audiences, approvals |
| [`skills/`](skills/) | Maricopa brand tokens and GitHub Pages hosting notes |
| [`profiles/embed/`](profiles/embed/) | The embed profile this project starts from |

## Run it locally

The page loads its data from JSON files, so it needs a local web server. Opening `index.html` directly shows an error. In the repo folder, run `python -m http.server 8000`, then open `http://localhost:8000`.

## Contributing

Once the rebuild is done, there will be three ways to add or fix a credential. `CONTRIBUTING.md` will explain each one.

1. **Maricopa employees:** select **Suggest a credential** on the dashboard and fill out a short form, signing in with your Maricopa Google account. No GitHub account needed (ADR-102).
2. **GitHub users:** edit `data/credentials.json` in GitHub's web editor and open a pull request. Automatic checks catch mistakes.
3. **Developers:** clone the repo for code changes.

Every change is reviewed before it goes live. Automated checks and AI-assisted checks handle the routine parts, and maintainers approve new credentials and judgment calls (see the review workflow in `docs/TAD.md`). Gordon maintains it to start, and ARC domain members will join as it grows.

## Hosting and embedding

- **GitHub Pages** serves `main` from the repository root at https://mcccd-arc.github.io/AI_Credentials_dashboard/. Each merge to `main` goes live in a minute or two.
- **ai.maricopa.edu** will embed the page by iframe in `?embed=1` mode, with a link to the full page underneath. Whether a Pages iframe works on the Drupal site is being tested.

## Repository visibility

**Public.** The site is public, and a GitHub Pages site from this org is public. The repo holds only public information about credentials, plus project documents. Nothing internal to ARC belongs here (ADR-004).

## Accessibility

The target is WCAG 2.2 AA (ADR-001). The prototype doesn't meet it. The rebuild fixes are in `docs/TASKS.md`, Phase 5.

## Credits

Built from Gordon Inman's Work Project Template. Original prototype in this repository's early commits.
