# 0076. Use multilingual-e5-base in a Local Embedder and Evaluate It Before Release

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

US-12 needs search by a described situation, and S07-S8 needs it across Russian and English. The assignment prefers a multilingual model run locally, chosen and checked before implementation, with the way of delivering its weights agreed. The machine has 32 GB of RAM and a capable CPU. The user chose `intfloat/multilingual-e5-base` on 2026-12-14 and approved downloading it.

## Decision

- **Model.** `intfloat/multilingual-e5-base` at Hugging Face revision `d128750597153bb5987e10b1c3493a34e5a4502a`, 768 dimensions, run with sentence-transformers on the CPU. Passages are prefixed `passage: ` and queries `query: `, and vectors are normalised.
- **Weights.**
  - `kms-search fetch-model` downloads the pinned revision once into `services/search/.models/`, which is gitignored.
  - At run time the embedder loads it offline. No key is needed and none is stored.
- **Embedder.**
  - A separate process (`kms-search embedder`, port 8011), so the model can be stopped and restarted without the API.
  - `GET /health` reports the model, revision and dimension. `POST /embed` returns vectors.
  - The API calls it with a 3 s timeout.
- **AI states.** The API reports `ai`:
  - `missing` when no embedder is configured
  - `failed` when the embedder is unreachable, times out or errors, or when `index_meta` names another model or revision (`index-stale`)
  - `available` otherwise

  Text search always answers.
- **Cut-off.** A semantic candidate is kept only when its similarity clears an absolute floor and its z-score clears a second floor. [ADR 0078](0078-semantic-cut-off-gate-and-band.md) replaces this rule after run 1 with a gate, a band and the similarity floor.
  - The z-score is taken among the passages of the workspace that the caller can read, after centring each similarity on the mean of its fragment's language.
  - Centring is needed because e5 scores a passage in the query's own language 0.02 to 0.07 higher across the board. A language group with fewer than three passages uses the overall mean.
  - Kept candidates rank by that z-score. Fragments with no text, such as an empty page, are left to title search.
  - `kms-search tune` sets both floors by grid search on `services/search/eval/tuning.json` only. That file shares no query with the evaluation set or the assignment's examples.
  - The objective is the number of targets in the top three minus the number of results kept for irrelevant queries.
  - The values on 2026-12-14 were similarity ≥ 0.75 and z ≥ 2.20. The tuning set then gave 8 of 9 targets in the top three and no result kept across five irrelevant queries. They live in `kms_search/config.py`, and the evaluation report repeats them.
- **Evaluation.**
  - Five new situation descriptions on several topics, with their target fragment IDs, are committed in `services/search/eval/queries.json` before the run.
  - The bar is a target in the top three for at least 4 of 5.
  - `kms-search eval` writes the report with the model, revision, scores, positions, excerpts and links, and compares the run with and without the model.

## Alternatives

- `BAAI/bge-m3`: stronger on long mixed text, but twice the size and slower.
- `intfloat/multilingual-e5-small`: lighter, but weaker on paraphrases.
- An external embeddings API: needs a server-side key and a network connection, and the assignment prefers a local model.

## Consequences

- The first set-up downloads about 1.1 GB of weights and a CPU build of PyTorch.
- e5 similarities fall in a narrow band, about 0.72 to 0.89 here, so the z-score rule does most of the work and the absolute floor only guards degenerate cases.
- Changing the model or revision makes the index stale until `kms-search index --rebuild`.
