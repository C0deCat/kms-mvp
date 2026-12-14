# PW4 bilingual retrieval comparison

TUNE-3 under [ADR 0079](../../decisions/0079-bilingual-search.md). The reviewed third set was committed in `a7f4b2a`, then the tuning data in `4df3ae3`. The comparison reads only `eval/tuning.json`. All four runs used the same corpus, owner, campaign and pinned CPU model. No held-out evaluation query contributed to the selection.

## Method

Run `uv run --project services/search kms-search tune` with the format 2 index and the local embedder. Sort unique topic names and assign them cyclically to five folds. Fit each candidate on four folds and score the fifth. Pool each query once. A always uses the deployed ADR 0078 settings. B and D scan gates from 1 to 4 in tenths. C also varies the z floor, band and similarity floor. The grid and tie handling are in `kms_search/tuning.py`.

The replay uses the API merge, including exact results, deduplication and house-rule priority. The objective is the number of top-three hits minus the number of results returned for irrelevant queries. Ties prefer fewer unwanted results, higher mean reciprocal rank and lower complexity. A missing target contributes zero reciprocal rank.

## Held-out folds

| Variant | Hit@1 / 33 | Hit@3 / 33 | MRR | False positives / 20 queries | Unwanted results | Objective | Median ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A, original with fixed gate and band | 23 | 23 | 0.6970 | 7 | 8 | 15 | 159 |
| B, original with gate and top three | 15 | 15 | 0.4545 | 0 | 0 | 15 | 184 |
| C, bilingual with gate and band | 27 | 27 | 0.8182 | 4 | 6 | 21 | 176 |
| D, bilingual with gate and top three | 17 | 18 | 0.5303 | 2 | 6 | 12 | 199 |

| Variant | ru → en / 13 | en → ru / 11 | en → en / 6 | ru → ru / 3 | Cross-language / 24 |
| --- | --- | --- | --- | --- | --- |
| A | 8 | 7 | 5 | 3 | 15 |
| B | 6 | 3 | 3 | 3 | 9 |
| C | 11 | 9 | 4 | 3 | 20 |
| D | 6 | 6 | 3 | 3 | 12 |

Latency measures candidate collection through the service search function, including query embedding, before the fold-specific replay. The prototype suite ran concurrently. These measurements describe this machine under load.

## Selection

C passes TUNE-3. It improves cross-language Hit@3 from 15 to 20 and reduces false positives from seven queries to four. English-only hits fall by one. Fit on all tuning topics for deployment gives gate 2.4, z floor 1.4, band 1.0 and similarity floor 0.79. The fitted gates for B and D were 3.0 and 3.5.
