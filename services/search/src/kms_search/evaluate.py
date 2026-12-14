"""Cut-off tuning on eval/tuning.json and the separate evaluation run on eval/queries.json (ADR 0076)."""

from __future__ import annotations

import datetime as dt
import os
import time
from pathlib import Path
from urllib.parse import quote

from .config import ROOT, SERVICE, settings
from .corpus import Books, Profiles, load_json
from .db import connect, meta
from .embedder import Embedder
from .search import search


def _context():
    config = settings()
    return connect(), Books(config.books), Profiles(config.profiles)


def tune() -> None:
    """Grid-search both floors for the most hits in the top three minus results kept for irrelevant queries,
    then the fewest extra results kept for relevant ones."""
    connection, books, profiles = _context()
    data = load_json(SERVICE / "eval/tuning.json")
    runs = []
    for item in data["queries"]:
        outcome = search(connection, books, profiles, data["profile"], data["workspace"], item["q"])
        runs.append((item, outcome.semantic))
    best = None
    for min_step in range(140, 181):  # 0.700 .. 0.900
        minimum = min_step / 200
        for z_step in range(20, 71):  # 1.00 .. 3.50
            margin = z_step / 20
            noise = hits = extra = 0
            for item, candidates in runs:
                kept = [c["id"] for c in sorted(candidates, key=lambda c: -c["z"]) if c["similarity"] >= minimum and c["z"] >= margin]
                if not item["relevant"]:
                    noise += len(kept)
                else:
                    hits += sum(1 for target in item["relevant"] if target in kept[:3])
                    extra += sum(1 for c in kept if c not in item["relevant"])
            key = (hits - noise, -extra)
            if best is None or key > best[0]:
                best = (key, [(minimum, margin)])
            elif key == best[0]:
                best[1].append((minimum, margin))
    cells = best[1]
    relevant = sum(len(item["relevant"]) for item, _ in runs)
    # The middle of the best region is the least sensitive choice.
    mins = sorted({c[0] for c in cells})
    minimum = mins[len(mins) // 2]
    margins = sorted(c[1] for c in cells if c[0] == minimum)
    margin = margins[len(margins) // 2]
    noise = hits = 0
    for item, candidates in runs:
        kept = [c["id"] for c in sorted(candidates, key=lambda c: -c["z"]) if c["similarity"] >= minimum and c["z"] >= margin]
        noise += 0 if item["relevant"] else len(kept)
        hits += sum(1 for target in item["relevant"] if target in kept[:3])
    print(f"best region: {len(cells)} cells; at the choice noise={noise} hits@3={hits}/{relevant}")
    print(f"suggested SEMANTIC_MIN={minimum:.3f} SEMANTIC_Z={margin:.2f}")
    for item, candidates in runs:
        top = sorted(candidates, key=lambda c: -c["z"])[:3]
        print(
            f"- {item['q'][:48]:48} relevant={item['relevant'] or '-'} top: "
            + ", ".join(f"{c['id'].split('/', 1)[1]} {c['similarity']:.3f}/z{c['z']:.2f}" for c in top)
        )


def _link(hit: dict, workspace: str) -> str:
    if hit["type"] == "pdf":
        mark = "&mark=" + quote(hit["mark"]) if hit.get("mark") else ""
        return f"/w/{workspace}/pdf/{hit['book']}?page={hit['page']}{mark}"
    return f"/w/{workspace}/page/{hit.get('material', hit['id'])}#material-passage"


def _row(position: int, hit: dict, workspace: str) -> str:
    excerpt = hit["excerpt"].replace("|", "\\|")
    if len(excerpt) > 90:
        excerpt = excerpt[:87] + "…"
    score = f"{hit['score']:.3f}" if "score" in hit else "–"
    return f"| {position} | `{hit['id']}` | {hit['match']} | {score} | {excerpt} | `{_link(hit, workspace)}` |"


def evaluate(out: str | None = None) -> None:
    connection, books, profiles = _context()
    config = settings()
    data = load_json(SERVICE / "eval/queries.json")
    workspace, profile = data["workspace"], data["profile"]
    live = Embedder()
    identity = live.health()
    built = meta(connection)
    off = Embedder(url="")
    down = Embedder(url="http://127.0.0.1:9")
    lines = [
        "# PW4 Search Evaluation",
        "",
        "The separate run with the real model (EV-1 and EV-2 of the [plan](../../plans/active/2026-12-14-pw4-working-search.md)).",
        "`uv run kms-search eval` wrote this file. Do not edit the results by hand.",
        "",
        "## Run",
        "",
        f"- Date: {dt.datetime.now().strftime('%Y-%m-%d %H:%M')} local time.",
        f"- Model: `{identity['model']}`, revision `{identity['revision']}`, {identity['dim']} dimensions, CPU.",
        f"- Index: built with `{built.get('model')}` revision `{built.get('revision', '')[:12]}`.",
        f"- Cut-off: similarity ≥ {config.semantic_min:.3f} and z-score among the workspace's readable passages ≥ {config.semantic_z:.2f}, tuned on `eval/tuning.json` only.",
        f"- Query set: `services/search/eval/queries.json`, committed in `d5e6c28` before tuning and before this run.",
        f"- Profile `{profile}`, workspace `{workspace}`. No keys or secrets are involved: the model runs locally.",
        "",
        "## EV-1. Five New Situation Descriptions",
        "",
        f"Bar: the target in the top {data['bar']['top']} for at least {data['bar']['passes']} of {len(data['descriptions'])}.",
        "",
    ]
    passes = 0
    summary = []
    comparisons = []
    for item in data["descriptions"]:
        started = time.perf_counter()
        outcome = search(connection, books, profiles, profile, workspace, item["q"], embedder=live)
        elapsed = (time.perf_counter() - started) * 1000
        ids = [hit["id"] for hit in outcome.results]
        position = ids.index(item["target"]) + 1 if item["target"] in ids else None
        passed = position is not None and position <= data["bar"]["top"]
        passes += passed
        plain = search(connection, books, profiles, profile, workspace, item["q"], embedder=off)
        plain_ids = [hit["id"] for hit in plain.results]
        plain_position = plain_ids.index(item["target"]) + 1 if item["target"] in plain_ids else None
        target_score = next((c for c in outcome.semantic if c["id"] == item["target"]), None)
        summary.append(
            f"| {item['id']} | {item['topic']} | {item['direction']} | `{item['target']}` | "
            f"{position or 'not shown'} | {'pass' if passed else 'FAIL'} | "
            f"{target_score['similarity']:.3f} / z {target_score['z']:.2f} | {len(ids)} | {elapsed:.0f} ms |"
            if target_score
            else f"| {item['id']} | {item['topic']} | {item['direction']} | `{item['target']}` | {position or 'not shown'} | "
            f"{'pass' if passed else 'FAIL'} | – | {len(ids)} | {elapsed:.0f} ms |"
        )
        comparisons.append(
            f"| {item['id']} | {position or 'not shown'} ({len(ids)} results, ai={outcome.ai}) | "
            f"{plain_position or 'not shown'} ({len(plain_ids)} results, ai={plain.ai}) |"
        )
        detail = [f"### {item['id']}. {item['q']}", "", f"Target `{item['target']}`, position {position or 'not shown'}.", ""]
        detail += ["| # | Fragment | Match | Similarity | Excerpt | Link |", "| --- | --- | --- | --- | --- | --- |"]
        detail += [_row(i + 1, hit, workspace) for i, hit in enumerate(outcome.results[:5])] or ["| – | no results | | | | |"]
        nearest = ", ".join(
            f"`{c['id']}` {c['similarity']:.3f} / z {c['z']:.2f}{'' if c['kept'] else ' (cut)'}" for c in outcome.semantic[:5]
        )
        detail += ["", f"Nearest by similarity (similarity / z-score): {nearest}.", ""]
        item["detail"] = detail
    lines += [
        "| ID | Topic | Direction | Target | Position | Verdict | Target similarity / z | Results | Time |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
        *summary,
        "",
        f"**Result: {passes} of {len(data['descriptions'])} in the top {data['bar']['top']}. "
        f"EV-1 {'passes' if passes >= data['bar']['passes'] else 'FAILS'}.**",
        "",
    ]
    for item in data["descriptions"]:
        lines += item.pop("detail")
    lines += [
        "## EV-2. With and Without the Model",
        "",
        "The same descriptions with no embedder configured (`ai=missing`): text search only.",
        "",
        "| ID | With the model | Without the model |",
        "| --- | --- | --- |",
        *comparisons,
        "",
        "## EV-2. Checks",
        "",
    ]
    checks = data["checks"]

    irrelevant = search(connection, books, profiles, profile, workspace, checks["irrelevant"]["q"], embedder=live)
    best = irrelevant.semantic[0] if irrelevant.semantic else None
    lines += [
        f"- **Irrelevant query** «{checks['irrelevant']['q']}»: {len(irrelevant.results)} results, ai={irrelevant.ai}. "
        + (f"Nearest fragment `{best['id']}` at {best['similarity']:.3f} / z {best['z']:.2f}, below the cut-off." if best and not best["kept"] else f"Nearest `{best['id'] if best else '-'}` was kept.")
        + (" PASS." if not irrelevant.results else " FAIL."),
    ]
    by_id = {d["id"]: d for d in data["descriptions"]}
    for label, ids in (("Russian → English", ["E1", "E2", "E4"]), ("English → Russian", ["E3"])):
        found = []
        for key in ids:
            outcome = search(connection, books, profiles, profile, workspace, by_id[key]["q"], embedder=live)
            hit = next((h for h in outcome.results if h["id"] == by_id[key]["target"]), None)
            found.append(f"{key}: {hit['match'] if hit else 'not shown'}")
        ok = all("crossLanguage" in entry for entry in found)
        lines.append(f"- **{label}**: {', '.join(found)}. {'PASS' if ok else 'FAIL'}.")

    text = checks["textOnly"]
    results = {}
    for name, model in (("model stopped", down), ("no model configured", off)):
        outcome = search(connection, books, profiles, profile, workspace, text["q"], type=text["type"], embedder=model)
        ids = [hit["id"] for hit in outcome.results]
        semantic = [hit for hit in outcome.results if hit["match"] != "exact"]
        results[name] = (outcome, ids, semantic)
        lines.append(
            f"- **Text search, {name}** «{text['q']}» with type `{text['type']}`: ai={outcome.ai} ({outcome.ai_reason}), "
            f"{len(ids)} results, target `{text['target']}` "
            f"{'found' if text['target'] in ids else 'missing'}, {len(semantic)} semantic results. "
            f"{'PASS' if text['target'] in ids and not semantic else 'FAIL'}."
        )
    after = search(connection, books, profiles, profile, workspace, data["descriptions"][0]["q"], embedder=live)
    lines.append(
        f"- **Model back**: the next query «{data['descriptions'][0]['q']}» returned ai={after.ai} "
        f"and {sum(1 for h in after.results if h['match'] != 'exact')} semantic results. "
        f"{'PASS' if after.ai == 'available' else 'FAIL'}."
    )

    closed = checks["closed"]
    outcome = search(connection, books, profiles, closed["profile"], workspace, closed["q"], embedder=live)
    ids = [hit["id"] for hit in outcome.results]
    leaked = [i for i in ids if i in closed["forbidden"]]
    owner_view = search(connection, books, profiles, profile, workspace, closed["q"], embedder=live)
    from fastapi.testclient import TestClient

    os.environ["KMS_DEMO_SIGNIN"] = "1"
    from .app import create_app

    client = TestClient(create_app())
    client.post("/api/search-session", json={"profile": closed["profile"]})
    direct = client.get(f"/api/workspaces/{workspace}/pdf/{closed['book']}/content").status_code
    meta_status = client.get(f"/api/workspaces/{workspace}/pdf/{closed['book']}").status_code
    lines.append(
        f"- **Closed source** as `{closed['profile']}`, «{closed['q']}»: {len(ids)} results "
        f"({', '.join(f'`{i}`' for i in ids[:4]) or 'none'}), owner-only fragments shown: {len(leaked)}. "
        f"The owner sees `{owner_view.results[0]['id'] if owner_view.results else '-'}` first for the same query. "
        f"Direct open of `{closed['book']}` content: HTTP {direct}, metadata: HTTP {meta_status}. "
        f"{'PASS' if not leaked and direct == 404 and meta_status == 404 else 'FAIL'}."
    )

    switch = checks["switch"]
    outcome = search(connection, books, profiles, profile, switch["workspace"], switch["q"], embedder=live)
    ids = [hit["id"] for hit in outcome.results]
    wrong = [i for i in ids if i.startswith(switch["forbiddenPrefix"])]
    rules = [hit for hit in outcome.results if hit.get("houseRule")]
    lines.append(
        f"- **Workspace switch** to `{switch['workspace']}`, «{switch['q']}»: {len(ids)} results "
        f"({', '.join(f'`{i}`' for i in ids[:3]) or 'none'}), from the other workspace: {len(wrong)}, house rules: {len(rules)}. "
        f"{'PASS' if not wrong and not rules else 'FAIL'}. The browser side, where a late answer must not appear, is the service e2e test `S07-S1`."
    )
    lines += [
        "",
        "## Error Analysis",
        "",
        "Written by the agent from the tables above; the author reviews it.",
        "",
        "<!-- analysis -->",
        "",
    ]
    target = Path(out) if out else ROOT / "docs/reports/pw4/evaluation.md"
    previous = target.read_text(encoding="utf-8") if target.exists() else ""
    analysis = previous.split("<!-- analysis -->", 1)[1].strip() if "<!-- analysis -->" in previous else ""
    if analysis:
        lines[-1:] = [analysis, ""]
    target.write_text("\n".join(lines), encoding="utf-8")
    print(f"EV-1: {passes}/{len(data['descriptions'])} in top {data['bar']['top']}; report: {target}")
