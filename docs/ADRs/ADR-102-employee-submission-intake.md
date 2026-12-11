# ADR-102: Employees suggest credentials through a signed-in form, not GitHub

- **Status:** Accepted
- **Date:** 2026-12-11
- **Applies to:** this project

## Context

Any Maricopa employee should be able to suggest a credential. Most don't have GitHub accounts, and GitHub issues and pull requests would put many of them off. The site itself is static (ADR-100), so it can't receive form submissions.

Other constraints:

- Submitter emails are **internal** data (ADR-004). They can't go into a public repo, issue, or commit.
- ADR-005 doesn't allow opening an Apps Script web app to *Anyone*.
- Employees already sign in to the district Google Workspace. Students (`@maricopa.edu`) are outside it.
- The review process needs to start small with one maintainer and grow later.

## Options considered

| Option | Verdict |
|---|---|
| GitHub issue form | Needs a GitHub account. Too intimidating for the main audience. |
| Form page on GitHub Pages | Pages can't receive data. Posting to an Apps Script web app means opening it to *Anyone* (not allowed) or dealing with cross-site sign-in. Nothing gained over the options below. |
| **Google Form, restricted to MCCCD, plus a small Apps Script** | Sign-in, identity, storage, and email come for free. Quick to set up, and easy to change. **Recommended to start.** |
| Custom Apps Script web app form | Full control over layout, validation, and branding, but more to build and maintain. Move here if the Google Form's limits start to hurt. |

## Decision

1. **Form:** a Google Form on the ARC shared drive, limited to *Maricopa County Community College District*, with "collect email addresses" set to verified. Questions match the credential fields. Choice questions are generated from `vocab.json` and `colleges.json` (Google Forms has native URL validation, numbers, dropdowns, and checkboxes).
2. **Intake sheet:** responses land in a linked Sheet on the ARC shared drive. Submitter emails stay there (internal).
3. **To GitHub:** an `onFormSubmit` Apps Script, bound to the sheet, opens a GitHub issue labeled `submission`. The issue holds the credential details only, with no submitter identity, plus a submission ID that points back to the sheet row. The GitHub token is a fine-grained personal access token limited to this repo with **Issues: write** only, kept in Script Properties. It has a named owner and an expiry date in the runbook.
4. **Review:** a maintainer (Gordon to start) runs the Tier 2 AI check (`docs/TAD.md`), decides, and turns approved submissions into a pull request. At first that's by hand or with an AI assistant. Later, a GitHub Action does it when the issue is labeled `approved` (IN-8).
5. **Close the loop:** when the issue closes, the maintainer sets the sheet row's status. Later, the script emails the submitter (IN-7).
6. **Dashboard link:** "Suggest a credential (Maricopa employees)" opens the form in a new tab. It sits outside the iframe so sign-in works.
7. **Code location:** the Apps Script source lives in `intake/` in this repo, with no file IDs, URLs, or secrets in it. `.clasp.json` stays ignored by Git.

## Consequences

**Positive:**

- No GitHub account needed. Employees use a familiar Google sign-in.
- Personal data never reaches the public repo.
- Every submission is still reviewed in GitHub, with the same checks as any data change.
- Each step can start manual and be automated later without changing the form.

**Negative:**

- Students and the public can't use the form. That's intended. Public submissions would invite spam and program pitches, and an employee submitter is a first filter. If students are allowed later, the intake moves to a custom form limited to known Maricopa domains, under a new ADR.
- One more moving part: a token that expires and must be rotated, and an Apps Script trigger owned by a person's account (ADR-007 runbook transfer steps apply).
- Google Forms layout and branding are limited, and choice lists must be kept in step with `vocab.json`. A small script can rebuild them.

## Requirements (EARS)

See SPEC IN-1 to IN-8.
