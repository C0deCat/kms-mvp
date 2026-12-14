"""ADR 0079. Fit on four topic folds and score the fifth with the API merge."""
from itertools import product
from statistics import median
from time import perf_counter

from .config import SERVICE, settings
from .corpus import Books, Profiles, load_json
from .db import connect
from .search import merge, query_language, search, select


def grid(variant):
    if variant == "A":
        return [(2.25, 1.4, 0.1, 0.75)]
    gates = [i / 10 for i in range(10, 41)]
    if variant in ("B", "D"):
        return [(g, 0, 0, 0) for g in gates]
    return [(g, z, b, m) for g, z, b, m in product(
        gates, (0, 1.4, 2), (0.1, 0.5, 1, 2, 10), (0, 0.73, 0.75, 0.77, 0.79)
    ) if z <= g]


def replay(outcome, language, variant, params):
    kept = select(outcome.semantic, variant, *params)
    for candidate in outcome.semantic:
        candidate["kept"] = candidate["id"] in kept
    return [row["id"] for row, _ in merge(outcome.exact, outcome.semantic, language, variant)]


def score(rows):
    # A row is (direction, final position or zero, unwanted results).
    hits = sum(0 < pos <= 3 for _, pos, _ in rows)
    noise = sum(count for _, _, count in rows)
    rr = sum(1 / pos for _, pos, _ in rows if pos)
    return hits - noise, -noise, round(rr, 10)


def summarize(rows):
    relevant = [r for r in rows if r[0]]
    directions = {}
    for direction in sorted(set(r[0] for r in relevant)):
        ranks = [pos for d, pos, _ in relevant if d == direction]
        directions[direction] = (sum(0 < pos <= 3 for pos in ranks), len(ranks))
    return dict(hit1=sum(pos == 1 for _, pos, _ in relevant),
                hit3=sum(0 < pos <= 3 for _, pos, _ in relevant),
                mrr=round(score(rows)[2] / len(relevant), 4),
                false_positives=sum(n > 0 for _, _, n in rows),
                noise=-score(rows)[1], directions=directions,
                cross=sum(h for d, (h, _) in directions.items() if d[:2] != d[-2:]))


def fit(matrix, indices):
    scores = {params: score([rows[i] for i in indices]) for params, rows in matrix.items()}
    best = max(scores.values())
    tied = sorted(p for p, value in scores.items() if value == best)
    # Pick an actual winning cell near the middle of each parameter range.
    for column in range(4):
        values = sorted({p[column] for p in tied})
        tied = [p for p in tied if p[column] == values[len(values) // 2]]
    return tied[0]


def compare(variant, runs, folds):
    matrix = {}
    for params in grid(variant):
        rows = []
        for item, outcome in runs:
            lang = query_language(item["q"])
            ids = replay(outcome, lang, variant, params)
            if not item["relevant"]:
                rows.append(("", 0, len(ids)))
                continue
            target, = item["relevant"]
            source = next(c["lang"] for c in outcome.semantic if c["id"] == target)
            rows.append((lang + "->" + source, ids.index(target) + 1 if target in ids else 0, 0))
        matrix[params] = rows
    held = []
    for fold in sorted(set(folds)):
        params = fit(matrix, [i for i, f in enumerate(folds) if f != fold])
        held.extend(row for row, f in zip(matrix[params], folds, strict=True) if f == fold)
    return held, fit(matrix, range(len(folds)))


def tune():
    config = settings()
    data = load_json(SERVICE / "eval/tuning.json")
    items = data["queries"]
    topics = {topic: i % 5 for i, topic in enumerate(sorted({x["topic"] for x in items}))}
    folds = [topics[x["topic"]] for x in items]
    books, profiles = Books(config.books), Profiles(config.profiles)
    results = {}
    with connect() as connection:
        for variant in "ABCD":
            runs, times = [], []
            for item in items:
                start = perf_counter()
                outcome = search(connection, books, profiles, data["profile"], data["workspace"],
                                 item["q"], variant=variant)
                times.append((perf_counter() - start) * 1000)
                if outcome.ai != "available" or not outcome.semantic:
                    raise RuntimeError(outcome.ai_reason or "No indexed passages")
                runs.append((item, outcome))
            held, params = compare(variant, runs, folds)
            stats = summarize(held)
            results[variant] = score(held), stats, params
            print(variant, stats, "median ms", round(median(times)), "full fit", params, flush=True)
    baseline = results["A"][1]
    eligible = [v for v in "DC" if results[v][1]["cross"] > baseline["cross"]
                and results[v][1]["false_positives"] <= baseline["false_positives"]]
    winner = max("ABDC", key=lambda v: results[v][0])
    print("Selection:", winner if winner in eligible else "retain A and skip EV-5", flush=True)
