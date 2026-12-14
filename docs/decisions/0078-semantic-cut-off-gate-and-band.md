# 0078. Keep Semantic Results by a Gate, a Band and a Similarity Floor

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

The first formal evaluation run failed EV-1: 1 of 5 targets in the top three ([evaluation report](../reports/pw4/evaluation.md)). Its candidate scores, ranked by the language-centred z-score of [ADR 0076](0076-embedding-model-and-evaluation.md), put four of the five targets in the top three. The cut-off removed them:

- The absolute similarity floor (0.75) cut E1 at 0.749. e5 scores sit in a narrow band, about 0.72 to 0.82, and the band shifts with the query's language and length.
- The fixed z floor (2.20) cut E2 at 1.68 and E4 at 1.87, although each was the best or second-best candidate of its query.

After the run, the user chose to redesign the cut-off and run a second evaluation on a new set committed before the redesign.

## Decision

- Semantic candidates keep the language-centred z-score of ADR 0076.
- **Gate.** A query gets semantic results only when its best candidate has `z ≥ G`. An irrelevant query has a flat score distribution with no standout.
- **Band.** A candidate is kept when `z ≥ max(Zf, z_top − D)`, where `z_top` is the query's best z. It must also clear the similarity floor `M`. Kept candidates rank by z, capped at `SEMANTIC_LIMIT`.
- G, Zf, D and M are tuned with `kms-search tune` on `services/search/eval/tuning.json` only, extended and committed before tuning. The objective is unchanged: targets in the top three minus results kept for irrelevant queries, then the fewest extra results. The search covers M = 0, which means no similarity floor, and the middle of the best region is chosen.
- Values, from `kms-search tune` on 2026-12-14 (17 relevant and 10 irrelevant queries): **M = 0.75, G = 2.25, Zf = 1.40, D = 0.10**. That gives 16 of 17 targets in the top three, with 2 results kept for irrelevant queries: «правила дорожного движения для велосипедистов» → `record/encounters`, and "recipe for sourdough bread" → `audio/audio`. With D = 0.10, the band keeps the best candidate and any near tie. At G = 2.25, the z floor Zf does not bind.
- **The similarity floor stays.** The plan proposed dropping it, because it cut E1 of run 1 at 0.749. On the tuning set, the family without the floor scored worst by the agreed objective:

  | Rule | Targets in the top 3 | Kept for irrelevant queries | Objective |
  | --- | --- | --- | --- |
  | Gate and band, no floor (G 2.45, Zf 1.50, D 0.10) | 13 / 17 | 1 | 12 |
  | Run 1 rule (similarity ≥ 0.75, z ≥ 2.20) | 16 / 17 | 3 | 13 |
  | Gate, band and floor (chosen) | 16 / 17 | 2 | 14 |

  On 2026-12-14 the user decided to follow the tuning set.
- Settings: `KMS_SEMANTIC_MIN`, `KMS_SEMANTIC_GATE`, `KMS_SEMANTIC_Z` and `KMS_SEMANTIC_BAND`.

## Alternatives

- **Gate and band without a similarity floor.** This was the planned design. It scored worst on the tuning set (above).
- **Adding E1 to E5 to the tuning data.** Run 1's set is no longer evidence. The agreed protocol (TUNE-2) keeps it out of tuning, so the user did not choose this.

## Consequences

- This replaces the cut-off rule in ADR 0076. The model, the centring, and the evaluation protocol of ADR 0076 stay.
- Run 1 stays in the record as failed. Its set E1 to E5 is now seen and counts only as information.
- The second run decides EV-3 and EV-4. Its result stands, whatever it is.
