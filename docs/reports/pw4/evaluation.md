# PW4 Search Evaluation

The separate run with the real model (EV-1 and EV-2 of the [plan](../../plans/active/2026-12-14-pw4-working-search.md)).
`uv run kms-search eval` wrote this file. Do not edit the results by hand.

## Run

- Date: 2026-12-14 22:04 local time.
- Model: `intfloat/multilingual-e5-base`, revision `d128750597153bb5987e10b1c3493a34e5a4502a`, 768 dimensions, CPU.
- Index: built with `intfloat/multilingual-e5-base` revision `d12875059715`.
- Cut-off: similarity ≥ 0.750 and z-score among the workspace's readable passages ≥ 2.20, tuned on `eval/tuning.json` only.
- Query set: `services/search/eval/queries.json`, committed in `d5e6c28` before tuning and before this run.
- Profile `owner`, workspace `campaign`. No keys or secrets are involved: the model runs locally.

## EV-1. Five New Situation Descriptions

Bar: the target in the top 3 for at least 4 of 5.

| ID | Topic | Direction | Target | Position | Verdict | Target similarity / z | Results | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1 | falling | ru->en | `campaign/pdf/rest/201` | not shown | FAIL | 0.749 / z 2.23 | 0 | 185 ms |
| E2 | suffocation | ru->en | `campaign/pdf/rest/202` | not shown | FAIL | 0.751 / z 1.68 | 1 | 166 ms |
| E3 | collapse trap | en->ru | `campaign/pdf/chronicle/76` | not shown | FAIL | 0.739 / z 0.79 | 0 | 163 ms |
| E4 | travel pace | ru->en | `campaign/pdf/rest/205` | not shown | FAIL | 0.778 / z 1.87 | 0 | 200 ms |
| E5 | vision | en->en | `campaign/pdf/rest/208` | 1 | pass | 0.805 / z 2.94 | 1 | 178 ms |

**Result: 1 of 5 in the top 3. EV-1 FAILS.**

### E1. Персонаж сорвался с утёса высотой тридцать футов — что с ним будет?

Target `campaign/pdf/rest/201`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| – | no results | | | | |

Nearest by similarity (similarity / z-score): `campaign/note/session-14` 0.785 / z 1.25 (cut), `campaign/record/encounters` 0.778 / z 0.88 (cut), `campaign/audio/audio` 0.775 / z 0.77 (cut), `campaign/note/world/secret` 0.768 / z 0.38 (cut), `campaign/record/locations` 0.767 / z 0.34 (cut).

### E2. Сколько герой продержится под водой, не вдыхая?

Target `campaign/pdf/rest/202`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/215` | crossLanguage | 0.766 | Food and Water. A character needs one pound of food and a gallon of water each day; goi… | `/w/campaign/pdf/rest?page=215&mark=Food%20and%20Water` |

Nearest by similarity (similarity / z-score): `campaign/note/session-14` 0.774 / z 0.80 (cut), `campaign/pdf/rest/215` 0.766 / z 2.26, `campaign/note/world` 0.765 / z 0.47 (cut), `campaign/record/encounters` 0.762 / z 0.34 (cut), `campaign/record/locations` 0.762 / z 0.32 (cut).

### E3. What happens if the old mine tunnel caves in on the heroes?

Target `campaign/pdf/chronicle/76`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| – | no results | | | | |

Nearest by similarity (similarity / z-score): `campaign/pdf/dmg/120` 0.764 / z 1.94 (cut), `campaign/pdf/rest/181` 0.749 / z 1.07 (cut), `campaign/note/chronicle` 0.747 / z 1.23 (cut), `campaign/note/world/secret` 0.743 / z 1.00 (cut), `campaign/pdf/rest/201` 0.742 / z 0.66 (cut).

### E4. Отряд торопится и идёт по тракту без остановок с рассвета до ночи

Target `campaign/pdf/rest/205`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| – | no results | | | | |

Nearest by similarity (similarity / z-score): `campaign/record/encounters` 0.824 / z 1.47 (cut), `campaign/note/house-rules` 0.821 / z 1.29 (cut), `campaign/note/chronicle` 0.820 / z 1.26 (cut), `campaign/record/locations` 0.806 / z 0.54 (cut), `campaign/note/lower-city` 0.798 / z 0.13 (cut).

### E5. Where is it too dark for the characters to see anything?

Target `campaign/pdf/rest/208`, position 1.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/208` | semantic | 0.805 | Vision and Light. In dim light creatures have disadvantage on checks that rely on sight… | `/w/campaign/pdf/rest?page=208&mark=Vision%20and%20Light` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/208` 0.805 / z 2.94, `campaign/note/lower-city` 0.759 / z 1.11 (cut), `campaign/audio/audio` 0.757 / z 1.01 (cut), `campaign/pdf/rest/201` 0.756 / z 0.84 (cut), `campaign/note/world/secret` 0.754 / z 0.87 (cut).

## EV-2. With and Without the Model

The same descriptions with no embedder configured (`ai=missing`): text search only.

| ID | With the model | Without the model |
| --- | --- | --- |
| E1 | not shown (0 results, ai=available) | not shown (0 results, ai=missing) |
| E2 | not shown (1 results, ai=available) | not shown (0 results, ai=missing) |
| E3 | not shown (0 results, ai=available) | not shown (0 results, ai=missing) |
| E4 | not shown (0 results, ai=available) | not shown (0 results, ai=missing) |
| E5 | 1 (1 results, ai=available) | not shown (0 results, ai=missing) |

## EV-2. Checks

- **Irrelevant query** «Как испечь яблочный пирог без духовки?»: 0 results, ai=available. Nearest fragment `campaign/record/encounters` at 0.759 / z 1.19, below the cut-off. PASS.
- **Russian → English**: E1: not shown, E2: not shown, E4: not shown. FAIL.
- **English → Russian**: E3: not shown. FAIL.
- **Text search, model stopped** «short rest» with type `pdf`: ai=failed (unreachable), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Text search, no model configured** «short rest» with type `pdf`: ai=missing (not-configured), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Model back**: the next query «Персонаж сорвался с утёса высотой тридцать футов — что с ним будет?» returned ai=available and 0 semantic results. PASS.
- **Closed source** as `boris`, «A tripwire brings the corridor ceiling down on everyone»: 0 results (none), owner-only fragments shown: 0. The owner sees `campaign/pdf/dmg/120` first for the same query. Direct open of `dmg` content: HTTP 404, metadata: HTTP 404. PASS.
- **Workspace switch** to `one-shots`, «Где отряду коротко передохнуть у дороги?»: 0 results (none), from the other workspace: 0, house rules: 0. PASS. The browser side, where a late answer must not appear, is the service e2e test `S07-S1`.

## Error Analysis

Written by the agent from the tables above; the author reviews it.

<!-- analysis -->

Facts only. What they mean for the cut-off, the corpus or the model is the author's conclusion. The thresholds were not changed after this run.

1. **The cut-off removed the targets, not the ranking.** Four targets (E1, E2, E3, E4) were cut. The candidate scores were then ranked by z-score with an ad-hoc script that called the same `search()` function after the run, with no cut-off applied. The targets came out at these positions:

   | ID | Rank by similarity | Rank by z-score | Target similarity / z | Which floor cut it |
   | --- | --- | --- | --- | --- |
   | E1 | 10 of 25 | 1 | 0.749 / 2.23 | similarity (0.749 < 0.750); z passed |
   | E2 | 9 of 25 | 2 | 0.751 / 1.68 | z (1.68 < 2.20) |
   | E3 | 7 of 25 | 5 | 0.739 / 0.79 | both |
   | E4 | 10 of 25 | 1 | 0.778 / 1.87 | z (1.87 < 2.20) |
   | E5 | 1 of 25 | 1 | 0.805 / 2.94 | kept |

   Ranked by z with no cut-off, E1, E2, E4 and E5 would have their targets in the top 3. That is a counterfactual, not a result: the agreed bar applies to what the service returns.
2. **Same-language bias in raw similarity.** For the Russian descriptions E1, E2 and E4, Russian notes and records (`note/session-14`, `record/encounters`, `note/house-rules`, `note/chronicle`) have the highest raw similarity, 0.76–0.82. The English targets lie at 0.75–0.78. Per-language centring moves the targets to the top of the z ranking, but at most one of them clears 2.20 (E1, which then fails the absolute floor by 0.001).
3. **E3, English → Russian.** The English DMG passage `pdf/dmg/120` «Collapsing Roof» (a tripwire brings down the corridor supports) is first by z (1.94). It describes the same situation as the Russian target `pdf/chronicle/76` «Ловушки опор». The target itself scores 0.739 / z 0.79, the lowest target score in the set.
4. **E2 returned a different passage.** The service returned `pdf/rest/215` «Food and Water» (0.766 / z 2.26) as the only result for a question about holding one's breath. The target `pdf/rest/202` came second by z.
5. **Without the model** (EV-2), text search found none of the five targets. The descriptions share no exact term with their target passages.
6. **Checks that passed:** irrelevant query (0 results), model stopped and not configured (text search still finds Short Rest p.181 with the PDF filter), model back, closed source for `boris` (0 owner-only fragments, HTTP 404 on the closed original), workspace switch (0 results from `campaign`).
7. **Prior exposure.** Before the formal run, an early version of a pytest test used E1 and showed its target missing. The test was replaced the same day with a query outside the evaluation set, and the cut-off was tuned on `eval/tuning.json` only. See the plan's Decision Log.
