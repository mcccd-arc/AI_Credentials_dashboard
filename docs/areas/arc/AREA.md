# Area: AI Resource Center (ARC)

**In one sentence:** The Maricopa Community Colleges district AI Resource Center, which helps employees and students across all ten colleges use AI well, through Project Groups, guidance, training, and the ai.maricopa.edu website.

## Defaults

| Setting | Value |
|---|---|
| **Key** | `arc` |
| **Sign-in organization** (ADR-005) | Maricopa County Community College District Google Workspace: employees at all ten colleges and the District Office. Student `@maricopa.edu` accounts are outside it. |
| **Apps Script access setting** | *Anyone within Maricopa County Community College District* |
| **GitHub home** (ADR-007) | An ARC GitHub organization: `mcccd-arc`. |
| **Repository visibility** | Decided per repository; **private** by default. **Private:** any app that runs ARC (its code and docs name file IDs, Site and deployment URLs, accounts and people). **Internal** (offered only if `mcccd-arc` belongs to Maricopa's GitHub Enterprise): a reusable tool or template with nothing about ARC's operations in it. **Public:** only a public embed with nothing internal in the repo (ADR-004). Record the choice and the reason in the project's README. |
| **Repository naming** | `arc-<short-name>` (e.g., `arc-groups-sync`) |
| **Brand** (ADR-006) | Maricopa Community Colleges (district), `skills/brand-maricopa.md` |
| **Shared drive for files and app data** | ARC shared drive: `ARC - AI Resource Center` |
| **Local projects folder** | `D:\AI\work\ARC Projects` |
| **Default document formats** | .docx, .pptx, .xlsx; Google Docs, Slides, and Sheets when the file lives on the ARC shared drive |
| **Owner line for SPEC and BRIEF** | Gordon Inman, ARC Tri-chair |
| **Support contact for apps** | `ai-resource-center@domail.maricopa.edu` |

## About this area

ARC is a district body with members from every college. It works through a flat **Project Group** model: open membership, an 18-month maximum, and a lead for each group (pilots included College AI Guidelines and AI Role Workshops). ARC publishes guidance on ai.maricopa.edu, which runs on Drupal, and it keeps rosters, trackers, and drafts on its shared drive. A separate AI Leadership Council under IT leadership handles governance and risk in parallel. Gordon isn't part of that council.

## Gordon's role

Tri-chair, with Sonal Joshi and Kaitlin Southerly (PVCC). He is the content editor for ai.maricopa.edu and builds ARC tools such as ARC Groups Sync. He shares decisions with the other tri-chairs. District-level policy goes to the executive sponsors or shared governance.

## Audiences

1. All stakeholders at once: faculty, staff, students, and administrators across the district
2. ARC tri-chairs and executive sponsors
3. Project Group leads and members
4. College employees (general audience)
5. Shared governance groups, such as SGEC (Shared Governance Executive Council)

## Stakeholders and approvals

| Role | Involvement |
|---|---|
| Executive sponsors: District CISO (Jamie Spradlin) and Rio Salado College President (Kate Smith) | Decision authority, escalation |
| Tri-chairs (Gordon, Sonal Joshi, Kaitlin Southerly) | Joint owners of ARC decisions |
| Project Group leads | Own their group's deliverables |
| District Marketing and Communications | Reviews signage, advertising, and anything with legal exposure that uses the district brand |

**Who approves what:**

- Publishing on ai.maricopa.edu: the tri-chairs [CONFIRM whether sponsors review some pages].
- Anything with legal exposure that uses the Maricopa brand: District Marketing and Communications.
- Protected data (ADR-004): the appropriate district office, in writing.

## Recurring deliverables

| Deliverable | Profile | Notes |
|---|---|---|
| ARC newsletter | `communication` | Always work from a **copy** of `D:\AI\work\Template Files\arc-newsletter-template.docx`; never change the original. If it's missing, ask. |
| ai.maricopa.edu pages | `report` (web page) | Drupal; plain-language guidance |
| Project Group charters and proposals | `plan` | Nine-section charter template |
| AI literacy modules and workshops | `workshop` | Tied to a digital badge |
| Governing Board semi-annual update | `report` | Mirror previous updates in `reference/` [CONFIRM: does this belong to ARC?] |
| Admin tools (roster sync, trackers, dashboards) | `apps-script-webapp` | Data on the ARC shared drive |

## Governance flags

- **Members at every college can sign in.** Apps deployed to *Anyone within Maricopa County Community College District* reach employees at all ten colleges and the District Office (ADR-005).
- **Students can't sign in.** Student `@maricopa.edu` accounts are outside the employee organization. A tool for students needs a project ADR. Don't open an app to *Anyone*.
- **Don't read college from an email address.** Members move between colleges and accounts can show old domains; take a member's college from the ARC Member Roster.
- **Internal isn't a secret store.** Every member of Maricopa's GitHub Enterprise can read and fork an internal repository. Keep file IDs, runbook details and people's names out of one; keep credentials in GitHub Actions secrets whatever the visibility.
- **Personal GitHub isn't org-owned.** Repositories on `ExploreLearnMake` stay private. Before others depend on a tool, add a second admin or move the repository to an org (ADR-007).
- AI policy and risk: ARC advises; the AI Leadership Council and shared governance decide. Flag anything that reads like policy.
- Content for all ten colleges speaks for the district. Follow the brand's content rules (`skills/brand-maricopa.md`).

## Related work and folders

- `D:\AI\work\ARC Projects`: ARC Admin Website, ARC Groups Sync, ARC Website (content drafts), Event Toolkit
- ai.maricopa.edu (Drupal)
- Maricopa Community Colleges design system: https://claude.ai/artifact/CZvdEHGr8M9hA4x72fF3n1
- AI Roadmap tracker (Google Sheets) with a Looker Studio dashboard

## Notes for the AI

- Use each college's full name on first reference ("Rio Salado College", "Paradise Valley Community College").
- For a deliverable aimed at one college's leadership, that college's brand can replace the district's. Gordon's college design systems cover this. Confirm before switching.
- The ARC newsletter is hard to keep on a regular schedule. Drafts that are quick to finish are worth more than long ones.

## Open items

- [x] Name of the ARC GitHub organization: `mcccd-arc` (created Nov 2026).
- [ ] Exact name of the ARC shared drive.
- [ ] Support contact for ARC apps.
- [ ] Who approves ai.maricopa.edu pages.
- [ ] Whether the Governing Board semi-annual update belongs here.
