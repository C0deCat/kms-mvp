---
name: collect-requirements
description: Collect the applicable requirements for a KMS MVP task, feature, prototype phase or milestone into one agreed acceptance record, resolve gaps and conflicts with the user, and keep the record current through implementation and review. Use before building or reviewing any scoped work, and whenever a late discovery may change agreed acceptance.
---

# Collect Requirements

One task has one agreed acceptance record ([ADR 0066](../../../docs/decisions/0066-task-acceptance-requirements.md)). Specialist skills contribute obligations to it before implementation, and reviewers accept against it ([ADR 0067](../../../docs/decisions/0067-specialist-input-to-task-acceptance.md)). The source documents keep their authority. The record says which parts apply to this task and how each will be checked.

## Where the Record Lives

- Work that spans sessions: the `## Task and Acceptance` section of its plan in `docs/plans/active/`. Create the plan if it does not exist and list it in the [plans index](../../../docs/plans/README.md).
- A phase or iteration of an existing plan: a subsection of that plan, such as `### Phase 7 acceptance`, with its own criteria table.
- A small standalone task: a short checklist in the commit message or the reply that agrees the work. Use the same parts, scaled down.

The format is in [record-example.md](references/record-example.md).

## 1. Outcome and Scope

Write the requested outcome in one or two sentences, from the user's request in chat and the plan step that triggered the task. Name the user role and scenario for UI work. List what is in scope, what is explicitly out of scope, and the earlier work it builds on (commit, phase or iteration).

## 2. Sources

Start from [AGENTS.md](../../../AGENTS.md) and follow only the links that bear on the scope. Read in full what applies, not the whole harness.

| Kind | Where |
| --- | --- |
| User instructions and decisions | This conversation, the plan's Decision Log, ADRs. A chat decision becomes an ADR before work builds on it. |
| Product requirements | [Overview](../../../docs/product/overview.md), [user stories](../../../docs/product/user-stories.md), [MVP validation](../../../docs/product/mvp-validation.md). |
| Approved design | The [screen map](../../../docs/design/screens.md) rows, the last accepted iteration record and its boards in `design/canvas/project/` or `design/canvas-phone/project/`, the [glossary](../../../docs/design/glossary.md), the [colors](../../../docs/design-system/colors.md) and [KMS Catalog](../../../docs/design-system/kms-catalog.md). Read the boards themselves: every action, state and return path they show is a candidate criterion. |
| Components | The README of each KMS Catalog component in `design/system/project/components/` the work uses. |
| Specified behavior | The [registry](../../../docs/prototype/specified-behaviors.md) and the Specified behavior parts of the iteration records. |
| Known gaps | [Open findings](../../../docs/plans/open-findings.md) assigned to this scope. |
| Conventions and checks | The [agent workflow](../../../docs/development/agent-workflow.md), the [harness map](../../../docs/harness.md), the workflow documents of the area. |

Check each ADR's status. Drop superseded decisions and cite the successor. Note the date or commit of each design or record you rely on.

When sources disagree, the user's latest decision and the newest accepted ADR come first, then the approved boards and their iteration record, then the registry, then component READMEs. A newer ADR may override an older board. Otherwise do not settle the disagreement yourself: it is a conflict for step 5, and the stale source is a finding to fix.

## 3. Specialist and Environment Skills

A skill contributes only when its scope matches the task. Read its provisions and turn the applicable ones into task-specific criteria. Cite the skill and the provision.

- **Dialogue acceptance (UI work).** Use the [GOST checklist](../iso-9241-dialogue-review/references/checklist.md) of `$iso-9241-dialogue-review`. For each affected scenario, select the subclauses that apply and write what must be observable, for example "4.7.3: «← К результатам» returns to the same query and scroll". Record the review method the skill requires, such as baseline comparison, paired captures and browser evidence, as the verification. You may cite subclauses in each Source cell, or add a coverage list after the table. The list maps each subclause to its IDs, and every subclause from 4.3 to 4.9 is either covered or marked not applicable with a reason.
- **`$impeccable` (UI work).** Shaping, critique and audit outputs become criteria only when the user agrees with them. Until then they are recommendations. Its general heuristics stay advice for design decisions. The vendored copy is never edited.
- **Other project skills.** `$design-iteration`, `$design-system-component` and `$claude-design-canvas` contribute delivery constraints, such as components first or the board format.
- **Environment skills.** Plugin or runtime skills, such as `engineering:*` or `design:*`, contribute only when the task asks for what they cover. Note which ones you considered and left out.

## 4. Draft the Record

- One row per observable outcome. Split a row that a reviewer could pass in part. Merge duplicates from different sources into one row and cite all of them.
- Give each row a stable ID with the task's prefix (`CR-1`, `P7-3`). Reuse a registry ID (`S07-S4`) or finding ID (`F-41`) when the row is that item, and keep its text consistent with the registry. If the row adds to the item, update the registry entry when the record is agreed.
- In a prototype phase, a criterion that only the boards give, without a registry ID, gets a new registry ID (`S05-B1` onward) when the record is agreed, so its tests can carry the ID.
- An action, state or return path that an approved board shows is binding, even when nothing specifies where it leads. Write the row as binding and add an open question about the behavior. Do not leave it pending, or the build can skip it.
- **Regressions.** Add a row for each existing registry item or accepted behavior whose code path or component the task changes.
- **Data.** When the verification compares the build with boards, add a row that the fixture data reproduces what the boards show (roles, counts, names), or list the intended differences.
- **Boundaries.** When an in-scope step hands off to out-of-scope work, the row checks the hand-off itself, for example that dropping audio opens the recognition choice. The rest belongs to the other scope.
- **Criterion:** what a reviewer can observe. Avoid "works well" or "is consistent".
- **Source:** a link or ID for each origin: a document anchor, board, ADR, skill provision or "user, 2026-12-06".
- **Verification:** the check that decides it: a named test (or the ID the test will carry), a command, a walkthrough with a trace, a paired capture with comparable roles and data, or an inspection with what to look for.
- Every row in the table is binding. Move advice to Recommendations. Confirm assumptions in step 5, or move them to Open questions. Only binding rows decide acceptance.
- Add Constraints (how the work must be delivered) and Out of scope.

## 5. Agree with the User

Before implementation, present:

- each genuine conflict, with both sources, what each option leads to, and your recommendation;
- each missing decision that changes what will be built or checked;
- assumptions you made, if they matter.

Do not resolve a conflict between sources on your own. After the user decides, update the record, add the decision to the Decision Log, and write an ADR when it is a new requirement or workflow decision. The record is agreed when the user has confirmed it and no open question or assumption is left unresolved. A question whose recommendation the user accepts becomes a decision, not an assumption. Commit the agreed record before implementation starts, so a review can tell agreed criteria from rows added after the build.

## 6. Use and Maintain the Record

- Implementation works through the criteria. Tests carry registry IDs in their titles, as before.
- Reviewers, including the independent review and `$iso-9241-dialogue-review`, receive the record and judge against its IDs. They may use specialist methods to gather evidence and to challenge coverage. A reviewer who only reviews reports missed obligations and recommendations. The task owner changes the record. A reviewer's own walkthrough with a trace can show a FAIL. A PASS needs the verification the record names.
- A later discovery goes to the Decision Log with its label, the affected IDs and the evidence:
  - **Defect.** The work fails an agreed criterion. Fix it and recheck.
  - **Missed obligation.** A binding source applied but the record left it out. Add the row with its source, then verify the affected scope before closing. Tell the user.
  - **Scope change.** Anything else that changes what gets built. It needs the user's agreement. A deferral names the open finding, the later phase and the recheck criterion.
  - **Recommendation.** An optional improvement. It stays under Recommendations and does not affect the verdict unless the user adopts it.
- The acceptance verdict cites criterion IDs and the evidence for each.
