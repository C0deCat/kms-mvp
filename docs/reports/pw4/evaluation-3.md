# PW4 Search Evaluation, Run 3

The separate run with the real model (EV-5 and EV-6 of the [plan](../../plans/active/2026-12-14-pw4-working-search.md)).
`uv run kms-search eval --set queries-3.json` wrote this file. Do not edit the results by hand.

## Run

- Date: 2026-12-14 23:42 local time.
- Model: `intfloat/multilingual-e5-base`, revision `d128750597153bb5987e10b1c3493a34e5a4502a`, 768 dimensions, CPU.
- Index: built with `intfloat/multilingual-e5-base` revision `d12875059715`.
- Index format 2, variant C, query-language cosine and global z. Configuration commit `5647883`.
- Cut-off (ADR 0079): semantic results only when the best z-score among the workspace's readable passages is ≥ 2.40; then every candidate with z ≥ max(1.40, best − 1.00) and similarity ≥ 0.79. Tuned on `eval/tuning.json` only.
- Query set: `services/search/eval/queries-3.json`, last committed in `a7f4b2a`.
- Profile `owner`, workspace `campaign`. No keys or secrets are involved: the model runs locally.

## EV-5. Five New Situation Descriptions

Bar: a target in the top 3 for at least 4 of 5.

At least two Russian to English targets must also be in the top three.

| ID | Topic | Direction | Target | Position | Verdict | Target similarity / z | Results | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E11 | Concentration | ru->en | `campaign/pdf/rest/231` | 1 | pass | 0.801 / z 2.46 | 2 | 264 ms |
| E12 | Death Saving Throws | ru->en | `campaign/pdf/rest/232` | 1 | pass | 0.843 / z 3.43 | 1 | 151 ms |
| E13 | Difficult Terrain | ru->en | `campaign/pdf/rest/233` | 1 | pass | 0.851 / z 3.36 | 1 | 149 ms |
| E14 | Бюро пропусков | en->ru | `campaign/pdf/chronicle/151` | 1 | pass | 0.818 / z 3.47 | 1 | 157 ms |
| E15 | Конюшни у ворот | ru->ru | `campaign/pdf/chronicle/152` | 1 | pass | 0.820 / z 2.63 | 3 | 159 ms |

**Result: 5 of 5 in the top 3. Russian to English hits: 3. EV-5 passes.**

### E11. Маг получил удар, пока поддерживал заклинание. Как узнать, продолжает ли оно действовать?

Target `campaign/pdf/rest/231`, position 1.

`campaign/pdf/rest/231` Raw cosine rank 1, pre-cutoff rank 1, final position 1. Decision: returned.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/231` | crossLanguage | 0.801 | Concentration. Taking damage while concentrating on a spell requires a Constitution sav… | `/w/campaign/pdf/rest?page=231&mark=Concentration` |
| 2 | `campaign/pdf/dmg/124` | crossLanguage | 0.791 | Poison Needle. A needle hidden in a lock pricks the hand that picks it, dealing poison … | `/w/campaign/pdf/dmg?page=124&mark=Poison%20Needle` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/231` 0.801 / z 2.46, `campaign/pdf/dmg/124` 0.791 / z 1.81, `campaign/pdf/dmg/160` 0.788 / z 1.67 (cut), `campaign/pdf/rest/210` 0.787 / z 1.59 (cut), `campaign/pdf/rest/201` 0.782 / z 1.26 (cut).

### E12. Герой лежит без сознания при нуле здоровья. Что он бросает в начале своего хода?

Target `campaign/pdf/rest/232`, position 1.

`campaign/pdf/rest/232` Raw cosine rank 1, pre-cutoff rank 1, final position 1. Decision: returned.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/232` | crossLanguage | 0.843 | Death Saving Throws. An unconscious character at zero hit points makes a death saving t… | `/w/campaign/pdf/rest?page=232&mark=Death%20Saving%20Throws` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/232` 0.843 / z 3.43, `campaign/pdf/rest/216` 0.809 / z 1.69 (cut), `campaign/pdf/rest/231` 0.808 / z 1.64 (cut), `campaign/pdf/dmg/160` 0.802 / z 1.30 (cut), `campaign/pdf/rest/215` 0.799 / z 1.14 (cut).

### E13. Пройдёт ли повозка по болоту так же быстро, как по сухой дороге?

Target `campaign/pdf/rest/233`, position 1.

`campaign/pdf/rest/233` Raw cosine rank 1, pre-cutoff rank 1, final position 1. Decision: returned.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/rest/233` | crossLanguage | 0.852 | Difficult Terrain. Each foot of travel through marshes or deep mud costs two feet of mo… | `/w/campaign/pdf/rest?page=233&mark=Difficult%20Terrain` |

Nearest by similarity (similarity / z-score): `campaign/pdf/rest/233` 0.851 / z 3.36, `campaign/pdf/chronicle/130` 0.806 / z 1.45 (cut), `campaign/record/encounters` 0.806 / z 1.45 (cut), `campaign/record/locations` 0.803 / z 1.29 (cut), `campaign/pdf/rest/216` 0.801 / z 1.24 (cut).

### E14. Where can the party get a replacement permit to enter the city after losing theirs?

Target `campaign/pdf/chronicle/151`, position 1.

`campaign/pdf/chronicle/151` Raw cosine rank 1, pre-cutoff rank 1, final position 1. Decision: returned.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/chronicle/151` | crossLanguage | 0.818 | Бюро пропусков. За дубликатом утерянного пропуска в город нужно обратиться к писарю в р… | `/w/campaign/pdf/chronicle?page=151&mark=%D0%91%D1%8E%D1%80%D0%BE%20%D0%BF%D1%80%D0%BE%D0%BF%D1%83%D1%81%D0%BA%D0%BE%D0%B2` |

Nearest by similarity (similarity / z-score): `campaign/pdf/chronicle/151` 0.818 / z 3.47, `campaign/pdf/chronicle/90` 0.767 / z 1.59 (cut), `campaign/note/lower-city` 0.757 / z 1.24 (cut), `campaign/record/locations` 0.753 / z 1.06 (cut), `campaign/note/chronicle` 0.752 / z 1.04 (cut).

### E15. У кого можно оставить лошадей на ночь и во сколько это обойдётся?

Target `campaign/pdf/chronicle/152`, position 1.

`campaign/pdf/chronicle/152` Raw cosine rank 1, pre-cutoff rank 1, final position 1. Decision: returned.

| # | Fragment | Match | Similarity | Excerpt | Link |
| --- | --- | --- | --- | --- | --- |
| 1 | `campaign/pdf/chronicle/152` | semantic | 0.820 | Конюшни у ворот. Конюх Мирон берёт по три медяка за стойло до утра. В цену входят сено … | `/w/campaign/pdf/chronicle?page=152&mark=%D0%9A%D0%BE%D0%BD%D1%8E%D1%88%D0%BD%D0%B8%20%D1%83%20%D0%B2%D0%BE%D1%80%D0%BE%D1%82` |
| 2 | `campaign/pdf/chronicle/150` | semantic | 0.817 | Ночная переправа. После заката паромщик на реке берёт двойную плату и не перевозит тех,… | `/w/campaign/pdf/chronicle?page=150&mark=%D0%9D%D0%BE%D1%87%D0%BD%D0%B0%D1%8F%20%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D1%80%D0%B0%D0%B2%D0%B0` |
| 3 | `campaign/record/encounters` | semantic | 0.801 | Короткий отдых разрешён в укрытии. | `/w/campaign/page/encounters#material-passage` |

Nearest by similarity (similarity / z-score): `campaign/pdf/chronicle/152` 0.820 / z 2.63, `campaign/pdf/chronicle/150` 0.817 / z 2.51, `campaign/record/encounters` 0.801 / z 1.79, `campaign/pdf/rest/182` 0.795 / z 1.56 (cut), `campaign/pdf/rest/192` 0.789 / z 1.28 (cut).

## EV-6. With and Without the Model

The same descriptions with no embedder configured (`ai=missing`): text search only.

| ID | With the model | Without the model |
| --- | --- | --- |
| E11 | 1 (2 results, ai=available) | not shown (0 results, ai=missing) |
| E12 | 1 (1 results, ai=available) | not shown (0 results, ai=missing) |
| E13 | 1 (1 results, ai=available) | not shown (0 results, ai=missing) |
| E14 | 1 (1 results, ai=available) | not shown (0 results, ai=missing) |
| E15 | 1 (3 results, ai=available) | not shown (0 results, ai=missing) |

## EV-6. Checks

- **Irrelevant query** «Как подключить беспроводные наушники к телевизору?»: 0 results, ai=available. Nearest fragment `campaign/audio/audio` at 0.750 / z 2.12, below the cut-off. PASS.
- **Russian → English**: E11: crossLanguage, E12: crossLanguage, E13: crossLanguage. PASS.
- **English → Russian**: E14: crossLanguage. PASS.
- **Text search, model stopped** «Short Rest» with type `pdf`: ai=failed (unreachable), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Text search, no model configured** «Short Rest» with type `pdf`: ai=missing (not-configured), 1 results, target `campaign/pdf/rest/181` found, 0 semantic results. PASS.
- **Model back**: the next query «Маг получил удар, пока поддерживал заклинание. Как узнать, продолжает ли оно действовать?» returned ai=available and 2 semantic results. PASS.
- **Closed source** as `boris`, «What kind of valuables does a dragon collect?»: 0 results (none), owner-only fragments shown: 0. The owner sees `campaign/pdf/dmg/200` first for the same query. Direct open of `dmg` content: HTTP 404, metadata: HTTP 404. PASS.
- **Workspace switch** to `one-shots`, «Где заказать дубликат городского документа?»: 0 results (none), from the other workspace: 0, house rules: 0. PASS. The browser side, where a late answer must not appear, is the service e2e test `S07-S1`.

## Error Analysis

Written by the agent from the tables above; the author reviews it.

<!-- analysis -->

All five targets ranked first by cosine, by z before filtering and in the returned list. Text alone returned none of the five. All four cross-language hits carried the original language label.

E11 had the smallest margin above the gate (2.46 against 2.40). Poison Needle also appeared at position two, clearing the cosine floor by about 0.001. E15 included the night ferry and roadside camps after the stable. E12, E13 and E14 each returned just the target. The top-three check does not measure the relevance of every extra result.

The formal irrelevant query returned nothing. In the [separate tuning comparison](tuning-3.md), four of twenty irrelevant queries returned results. The five new descriptions use different passages from the two earlier runs. The reports describe separate sets.
