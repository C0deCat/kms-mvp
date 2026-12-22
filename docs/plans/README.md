# Plans

Execution plans for work that spans sessions, in the spirit of versioned plans that agents can resume without chat context.

- `active/` holds plans in progress. Each one has the sections Task and Acceptance, Progress, Current State, Decision Log, and Next Step. Current State names the branch and the latest verified commit, which the validator checks against Git history.
- `completed/` holds finished plans. Move a plan there with `git mv` when its last step is done.
- `pilots/` holds pilot records of workflow changes, linked from their plans.
- [Open findings](open-findings.md) collects findings and gaps from all iteration records.

## Active

- [Recaps from instructions](active/2026-12-22-recaps-as-linked-pages.md)
- [MVP feature prerequisites](active/2026-12-19-feature-prerequisites.md)
- [KMS MVP design](active/2026-11-27-kms-mvp-design.md)
- [Figma batch import](active/2026-12-08-figma-batch-import.md)
- [PW4 working campaign search](active/2026-12-14-pw4-working-search.md)

## Completed

- [Category B tests](completed/2026-12-20-category-b-tests.md)
- [Prototype review follow-up](completed/2026-12-07-prototype-review-follow-up.md)
- [Desktop prototype](completed/2026-12-02-prototype.md)
- [Create the collect-requirements skill](completed/2026-12-05-collect-requirements.md)
- [Phone layout](completed/2026-12-02-phone-layout.md)
- [Screen 9 full-viewport board and dice](completed/2026-12-02-screen-09-full-viewport.md)
- [Screens 9 and 1](completed/2026-12-02-screens-09-01.md)
- [AI connection and side peek](completed/2026-12-02-ai-connection-and-peek.md)
- [Screens 12, 4 and 8](completed/2026-12-01-screens-04-08-12.md)
- [Agent-neutral design workflow](completed/2026-12-01-agent-neutral-workflow.md)
