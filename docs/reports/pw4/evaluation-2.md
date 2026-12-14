# PW4 Search Evaluation, Run 2

The separate run with the real model (EV-3 and EV-4 of the [plan](../../plans/active/2026-12-14-pw4-working-search.md)).
`uv run kms-search eval --set queries-2.json` wrote this file. Do not edit the results by hand.

## Run

- Date: 2026-12-14 23:18 local time.
- Model: `intfloat/multilingual-e5-base`, revision `d128750597153bb5987e10b1c3493a34e5a4502a`, 768 dimensions, CPU.
- Index: built with `intfloat/multilingual-e5-base` revision `d12875059715`.
- Cut-off (ADR 0078): semantic results only when the best z-score among the workspace's readable passages is ≥ 2.25; then every candidate with z ≥ max(1.40, best − 0.10) and similarity ≥ 0.75. Tuned on `eval/tuning.json` only.
- Query set: `services/search/eval/queries-2.json`, last committed in `b991d26`, before tuning and before this run.
- Profile `owner`, workspace `campaign`. No keys or secrets are involved: the model runs locally.

## EV-3. Five New Situation Descriptions

Bar: a target in the top 3 for at least 4 of 5.

| ID | Topic | Direction | Target | Position | Verdict | Target similarity / z | Results | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E6 | exhaustion | ru->en | `campaign/pdf/rest/196` | not shown | FAIL | 0.760 / z 1.44 | 0 | 311 ms |
| E7 | climbing | ru->en | `campaign/pdf/rest/203` | not shown | FAIL | 0.740 / z 0.85 | 0 | 173 ms |
| E8 | jumping | ru->en | `campaign/pdf/rest/204` | not shown | FAIL | 0.748 / z 1.94 | 1 | 169 ms |
| E9 | poisoned well | en->ru | `campaign/pdf/chronicle/58` | 1 | pass | 0.772 / z 2.53 | 2 | 161 ms |
| E10 | night ferry | ru->ru | `campaign/pdf/chronicle/150` | 1 | pass | 0.848 / z 3.62 | 1 | 158 ms |

**Result: 2 of 5 in the top 3. EV-3 FAILS.**

### E6. Герои третьи сутки почти не спят и валятся с ног — чем это им грозит?

Target `campaign/pdf/rest/196`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| – | no results | | | | |

Nearest by similarity (similarity / z-score): `campaign/note/house-rules` 0.802 / z 0.94 (cut), `campaign/record/locations` 0.800 / z 0.82 (cut), `campaign/record/encounters` 0.797 / z 0.65 (cut), `campaign/pdf/chronicle/76` 0.795 / z 0.58 (cut), `campaign/note/session-14` 0.793 / z 0.49 (cut).

### E7. Воин в тяжёлых доспехах лезет по мокрой скале — насколько это его замедлит?

Target `campaign/pdf/rest/203`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| – | no results | | | | |

Nearest by similarity (similarity / z-score): `campaign/record/locations` 0.804 / z 1.35 (cut), `campaign/audio/audio` 0.795 / z 0.93 (cut), `campaign/pdf/chronicle/150` 0.794 / z 0.87 (cut), `campaign/note/house-rules` 0.792 / z 0.78 (cut), `campaign/note/chronicle` 0.789 / z 0.64 (cut).

### E8. Как далеко персонаж может перепрыгнуть через расщелину с разбега?

Target `campaign/pdf/rest/204`, position not shown.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/201` | crossLanguage | 0.771 | Falling. At the end of a fall a creature takes 1d6 bludgeoning damage for every 10 feet… | `/w/campaign/pdf/rest?page=201&mark=Falling` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/201` 0.771 / z 2.96, `campaign/note/chronicle` 0.763 / z 0.87 (cut), `campaign/note/session-14` 0.759 / z 0.70 (cut), `campaign/note/world/secret` 0.752 / z 0.41 (cut), `campaign/record/locations` 0.751 / z 0.36 (cut).

### E9. Someone tainted the village water and everyone who drank it feels weak

Target `campaign/pdf/chronicle/58`, position 1.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/chronicle/58` | crossLanguage | 0.772 | Отравленный колодец. Вода в колодце у старой мельницы горчит: в неё бросили ядовитые тр… | `/w/campaign/pdf/chronicle?page=58&mark=%D0%9E%D1%82%D1%80%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9%20%D0%BA%D0%BE%D0%BB%D0%BE%D0%B4%D0%B5%D1%86` |
| 2 | `campaign/pdf/rest/215` | semantic | 0.781 | Food and Water. A character needs one pound of food and a gallon of water each day; goi… | `/w/campaign/pdf/rest?page=215&mark=Food%20and%20Water` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/215` 0.781 / z 2.49, `campaign/pdf/chronicle/58` 0.772 / z 2.53, `campaign/pdf/rest/196` 0.757 / z 1.22 (cut), `campaign/pdf/rest/230` 0.757 / z 1.22 (cut), `campaign/audio/audio` 0.756 / z 1.66 (cut).

### E10. Кто перевезёт отряд через реку после заката и сколько это стоит?

Target `campaign/pdf/chronicle/150`, position 1.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/chronicle/150` | semantic | 0.848 | Ночная переправа. После заката паромщик на реке берёт двойную плату и не перевозит тех,… | `/w/campaign/pdf/chronicle?page=150&mark=%D0%9D%D0%BE%D1%87%D0%BD%D0%B0%D1%8F%20%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D1%80%D0%B0%D0%B2%D0%B0` |

Nearest by similarity (similarity / z-score): `campaign/pdf/chronicle/150` 0.848 / z 3.62, `campaign/note/house-rules` 0.797 / z 1.29 (cut), `campaign/pdf/chronicle/130` 0.786 / z 0.79 (cut), `campaign/note/chronicle` 0.782 / z 0.62 (cut), `campaign/record/encounters` 0.781 / z 0.56 (cut).

## EV-4. With and Without the Model

The same descriptions with no embedder configured (`ai=missing`): text search only.

| ID | With the model | Without the model |
| --- | --- | --- |
| E6 | not shown (0 results, ai=available) | not shown (0 results, ai=missing) |
| E7 | not shown (0 results, ai=available) | not shown (0 results, ai=missing) |
| E8 | not shown (1 results, ai=available) | not shown (0 results, ai=missing) |
| E9 | 1 (2 results, ai=available) | not shown (0 results, ai=missing) |
| E10 | 1 (1 results, ai=available) | not shown (0 results, ai=missing) |

## EV-4. Checks

- **Irrelevant query** «Какой тариф мобильной связи выбрать?»: 0 results, ai=available. Nearest fragment `campaign/audio/audio` at 0.775 / z 2.17, below the cut-off. PASS.
- **Russian → English**: E6: not shown, E7: not shown, E8: not shown. FAIL.
- **English → Russian**: E9: crossLanguage. PASS.
- **Text search, model stopped** «short rest» with type `pdf`: ai=failed (unreachable), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Text search, no model configured** «short rest» with type `pdf`: ai=missing (not-configured), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Model back**: the next query «Герои третьи сутки почти не спят и валятся с ног — чем это им грозит?» returned ai=available and 0 semantic results. PASS.
- **Closed source** as `boris`, «A hidden lever drops the floor and the heroes fall into a pit»: 0 results (none), owner-only fragments shown: 0. The owner sees `campaign/pdf/dmg/120` first for the same query. Direct open of `dmg` content: HTTP 404, metadata: HTTP 404. PASS.
- **Workspace switch** to `one-shots`, «Как переплыть бурную реку?»: 0 results (none), from the other workspace: 0, house rules: 0. PASS. The browser side, where a late answer must not appear, is the service e2e test `S07-S1`.

## Run 1 Set, Seen (Not Evidence)

E1 to E5 were evaluated in run 1, so their results were known before this rule was chosen. They are listed for comparison with the [run 1 report](evaluation.md) only and do not count toward any acceptance row.

| ID | Target | Position with this rule | Results |
| --- | --- | --- | --- |
| E1 | `campaign/pdf/rest/201` | not shown | 0 |
| E2 | `campaign/pdf/rest/202` | not shown | 1 |
| E3 | `campaign/pdf/chronicle/76` | not shown | 0 |
| E4 | `campaign/pdf/rest/205` | not shown | 0 |
| E5 | `campaign/pdf/rest/208` | 1 | 1 |

## Error Analysis

Written by the agent from the tables above; the author reviews it.

<!-- analysis -->

Facts only. What they mean for the rule, the corpus, the sets or the model is the author's conclusion. The rule and its values were not changed after this run.

1. **Positions without the cut-off.** After the run, an ad-hoc script called the same `search()` function and ranked the candidate scores by z with no cut-off:

   | ID | Direction | Rank by similarity | Rank by z-score | Target similarity / z | Best candidate by z | What cut the target |
   | --- | --- | --- | --- | --- | --- | --- |
   | E6 | ru→en | 17 of 35 | 3 | 0.760 / 1.44 | `pdf/rest/215` Food and Water, z 1.62 | the gate: the best z, 1.62, is below 2.25, so nothing was kept |
   | E7 | ru→en | 19 of 35 | 7 | 0.740 / 0.85 | `pdf/rest/201` Falling, z 1.92 | the gate, the band and the similarity floor |
   | E8 | ru→en | 9 of 35 | 2 | 0.748 / 1.94 | `pdf/rest/201` Falling, z 2.96 | the band (more than 0.10 below the best) and the similarity floor |
   | E9 | en→ru | 2 of 35 | 1 | 0.772 / 2.53 | the target | kept, position 1 |
   | E10 | ru→ru | 1 of 35 | 1 | 0.848 / 3.62 | the target | kept, position 1 |

   Ranked by z with no cut-off, the targets of E6, E8, E9 and E10 would be in the top 3. That is a counterfactual, not a result.
2. **By direction.** The three Russian → English descriptions all failed. The English → Russian one (E9) and the Russian → Russian one (E10) passed. In run 1, the three Russian → English descriptions also failed, and the only pass was English → English (E5).
3. **Neighbouring passages ranked first.**
   - For E6 (lack of sleep), «Food and Water» and «Long Rest» came before «Exhaustion». The planned distractor «Extreme Cold» was not in the top 3.
   - For E7 (climbing a wet cliff) and E8 (jumping a chasm), «Falling» came first.
   - For E9, «Food and Water» was kept second as a near tie (z 2.49 against 2.53, inside the band of 0.10).
4. **Tuning set against the evaluation sets.** The same rule found 16 of 17 tuning targets in the top 3, against 2 of 5 here. On the seen run 1 set it finds 1 of 5, the same as the run 1 rule (table above).
5. **Without the model** (EV-4), text search found none of the five targets.
6. **Checks that passed:**
   - The irrelevant query kept nothing. Its nearest candidate was `audio/audio` at z 2.17, 0.08 below the gate.
   - English → Russian.
   - Model stopped and not configured: text search still finds Short Rest p. 181 with the PDF filter.
   - Model back.
   - Closed source for `boris`: 0 owner-only fragments, HTTP 404 on the closed original.
   - Workspace switch: 0 results from `campaign`.
7. **Protocol.**
   - Set 2 was committed in `b991d26`. The extended tuning set was committed in `a1c3390`, and the rule in `9e59d26`. Set 2 was run once, after the rule.
   - The evaluation code was tested beforehand on a scratch copy of the run 1 set, not on set 2.
