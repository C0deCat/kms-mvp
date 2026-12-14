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
- **Cut-off.** A semantic candidate is kept only when its similarity clears an absolute floor and its margin over the median similarity of the workspace's readable fragments clears a second floor.
  - Both floors are tuned only on `services/search/eval/tuning.json`.
  - That file shares no query with the evaluation set or the assignment's examples.
  - The values are recorded in this service's settings and in the evaluation report.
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
- e5 similarities fall in a narrow band, about 0.72 to 0.82 in the smoke run, so the margin rule matters more than the absolute floor.
- Changing the model or revision makes the index stale until `kms-search index --rebuild`.
