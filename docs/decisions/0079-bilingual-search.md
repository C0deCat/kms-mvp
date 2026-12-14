# 0079. Evaluate Bilingual Passage Indexing on Unseen Topics

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

[F-61](../plans/open-findings.md) records two failed evaluations. All six Russian to English cases missed. Five ranked in the first three before filtering.

## Decision

Keep the pinned offline E5 model. Compare [ADR 0078](0078-semantic-cut-off-gate-and-band.md) (A), the original representation with a query gate and three candidates (B), and translated passages in the query language with the gate and band (C) or gate and three candidates (D). Fall back to original vectors for missing translations. Keep original evidence, access and exact matches.

Commit the author-reviewed third set before redesign. Tune on separate data only, with at least 30 relevant and 20 irrelevant queries. Hold out whole topics across folds. Score merged top-three hits minus irrelevant results, breaking ties by fewer irrelevant results, higher mean reciprocal rank and lower complexity. Require better cross-language Hit@3 without higher irrelevant-query false positive rate than A. Otherwise retain A and leave set three unused.

The [five-fold comparison](../reports/pw4/tuning-3.md) selected C. Use query-language cosine with a global z-score over readable passages, gate 2.4, z floor 1.4, band 1.0 and cosine floor 0.79. This replaces the production settings and language centring in ADRs 0078 and 0076. A remains the fixed comparator.

## Consequences

Rebuild the versioned index and store separate vectors and hashes. Commit the winning configuration before one formal run. Preserve previous reports and reserve conclusions for the author.
