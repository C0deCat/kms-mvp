# PW4 LLM Journal

Significant calls to LLMs during practical work 4. Each entry records the tool and model, the mode, the main prompt, the result, the verdict (accepted, changed or rejected) with its reason, and how the result was checked.

**Who changed what.** Unless an entry says otherwise, the agent made every change in the repository through its own tool calls in the session. The author's own manual changes go in [Author's Manual Changes](#authors-manual-changes). The agent does not fill that section.

## Entries

### J-1. Requirements and Decisions

- **Tool and model:** Claude Code desktop app, Claude Opus 5.5 (`claude-opus-5-5`). Agent mode, with the `$collect-requirements` project skill.
- **Prompt:** the author's assignment file `PW4_KMS_harness.md`, with the instruction "Implement".
- **Result:**
  - The agent surveyed the sources the assignment names and the entry-point code.
  - It found no change since `43f4bc6`.
  - It asked four decisions:
    - the index store
    - the model and how its weights are delivered
    - identity
    - the evaluation bar
  - It drafted the acceptance record and ADRs 0074 to 0077.
- **Verdict:** accepted. The author chose the recommended option in all four questions and agreed the record and five stated assumptions.
- **Check:** the record passes `scripts/check-docs.py`, which checks the table columns, filled cells and unique IDs.

### J-2. Model Smoke Run Before Agreement

- **Tool and model:** the same session. The agent wrote and ran a scratch script.
- **Prompt:** the assignment's instruction to choose a concrete model and check that it runs before implementation.
- **Result:**
  - The agent downloaded `intfloat/multilingual-e5-base` at revision `d128750…` (1.1 GB) with the author's approval. It loaded on CPU in 2.8 s with 768-dimension vectors.
  - Similarity of related passages was 0.78 to 0.81, and of unrelated ones 0.72 to 0.75.
- **Verdict:** accepted as the model. The narrow band of scores changed the plan: the cut-off uses a margin over the median as well as an absolute floor ([ADR 0076](../../decisions/0076-embedding-model-and-evaluation.md)).
- **Check:** the script output is quoted in the plan's Decision Log. The script used one of the assignment's example queries only as a smoke check, not for tuning.

## Diagnostic Cycles

Recorded as they happen: reproduction, prompt, proposal, actual fix, and the result of the recheck.

## Author's Manual Changes

The author fills this section.
