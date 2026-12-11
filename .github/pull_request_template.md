## What this changes

[One or two sentences.]

**Type:** [Data (credentials, FAQ, sources) / Code or styles / Docs]
**Requirements covered:** [BR-2, CT-3, or "none"]
**Tasks completed:** [T3.2, or "none"]

## How to check it

[Steps a reviewer can follow. For data: the provider page(s) you checked.]

## Checklist

### Data changes

- [ ] Facts (name, cost, duration, format, URL) come from the provider's official page, which I checked on the `lastVerified` date.
- [ ] `type`, `industry`, `format`, and `region` use values from `data/vocab.json`.
- [ ] Maricopa programs list their colleges by key in `colleges`; tuition programs use `costType: "tuition"`.
- [ ] Submissions: no submitter name or email anywhere in the PR, issue, or commits.
- [ ] No superlatives ("the best"), no emoji.

### Code changes

- [ ] Matches `docs/SPEC.md`; nothing outside it was added.
- [ ] Record text is inserted as text, not HTML; only `https://` links.
- [ ] No requests to other domains, no cookies or browser storage (ADR-100).
- [ ] Keyboard pass, visible focus, contrast checked; works at 320 px and with `?embed=1` (ADR-001).
- [ ] Colors use the `--brand-*` tokens (ADR-006).
- [ ] `docs/` updated if a requirement, decision, or data field changed (new ADR if a decision changed).

### Always

- [ ] No personal data, internal ARC details, or secrets in the diff. This repo is public (ADR-004).
