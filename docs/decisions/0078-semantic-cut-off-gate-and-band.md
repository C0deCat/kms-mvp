# 0078. Keep Semantic Results by a Gate and a Band on the Z-Score

- **Status:** Proposed
- **Date:** 2026-12-14

## Context

The first formal evaluation run failed EV-1: 1 of 5 targets in the top three ([evaluation report](../reports/pw4/evaluation.md)). Its candidate scores, ranked by the language-centred z-score of [ADR 0076](0076-embedding-model-and-evaluation.md), put four of the five targets in the top three. The cut-off removed them:

- The absolute similarity floor (0.75) cut E1 at 0.749. e5 scores sit in a narrow band, about 0.72 to 0.82, and the band shifts with the query's language and length.
- The fixed z floor (2.20) cut E2 at 1.68 and E4 at 1.87, although each was the best or second-best candidate of its query.

After the run, the user chose to redesign the cut-off and run a second evaluation on a new set committed before the redesign.

## Decision

- Semantic candidates keep the language-centred z-score of ADR 0076.
- **Gate.** A query gets semantic results only when its best candidate has `z ≥ G`. An irrelevant query has a flat score distribution with no standout.
- **Band.** A candidate is kept when `z ≥ max(Zf, z_top − D)`, where `z_top` is the query's best z. Kept candidates rank by z, capped at `SEMANTIC_LIMIT`.
- **No absolute similarity floor.**
- G, Zf and D are tuned with `kms-search tune` on `services/search/eval/tuning.json` only, extended and committed before tuning. The objective is unchanged: targets in the top three minus results kept for irrelevant queries, then the fewest extra results.
- Values: to be filled from the tuning run.
- Settings: `KMS_SEMANTIC_GATE`, `KMS_SEMANTIC_Z` and `KMS_SEMANTIC_BAND` replace `KMS_SEMANTIC_MIN` and the old meaning of `KMS_SEMANTIC_Z`.

## Consequences

- This replaces the cut-off rule in ADR 0076. The model, the centring, and the evaluation protocol of ADR 0076 stay.
- Run 1 stays in the record as failed. Its set E1 to E5 is now seen and counts only as information.
- The second run decides EV-3 and EV-4. Its result stands, whatever it is.
