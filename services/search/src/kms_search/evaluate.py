"""Separate real-model evaluations. Keep historical reports immutable."""

from __future__ import annotations

import datetime as dt
import os
import subprocess
import time
from pathlib import Path
from urllib.parse import quote

from .config import INDEX_FORMAT, ROOT, SERVICE, VARIANT, settings
from .corpus import Books, Profiles, load_json
from .db import connect, meta
from .embedder import Embedder
from .search import search


def _context():
    config = settings()
    return connect(), Books(config.books), Profiles(config.profiles)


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


# Each evaluation set with its acceptance rows, report title and default report.
RUNS = {
    "queries-3.json": ("EV-5", "EV-6", "PW4 Search Evaluation, Run 3", "evaluation-3.md"),
    "queries.json": ("EV-1", "EV-2", "PW4 Search Evaluation", "evaluation.md"),
    "queries-2.json": ("EV-3", "EV-4", "PW4 Search Evaluation, Run 2", "evaluation-2.md"),
}
LANGUAGES = {"ru": "Russian", "en": "English"}


def _targets(item: dict) -> list[str]:
    return item.get("targets") or [item["target"]]


def _position(ids: list[str], targets: list[str]) -> int | None:
    found = [ids.index(target) + 1 for target in targets if target in ids]
    return min(found) if found else None


def _committed(path: Path) -> str:
    result = subprocess.run(
        ["git", "log", "-1", "--format=%h", "--", str(path)], cwd=ROOT, capture_output=True, text=True, check=False
    )
    return result.stdout.strip() or "uncommitted"


def diagnosis(outcome, target, config):
    raw = [c["id"] for c in outcome.semantic]
    ranked = sorted(outcome.semantic, key=lambda c: -c["z"])
    ids = [h["id"] for h in outcome.results]
    if target not in raw:
        return "No semantic candidate"
    rank = [c["id"] for c in ranked].index(target) + 1
    candidate = ranked[rank - 1]
    top = ranked[0]["z"]
    reasons = []
    if target in ids:
        reasons.append("returned" if ids.index(target) < 3 else "outside merged top three")
    else:
        if top < config.semantic_gate:
            reasons.append("query gate")
        if candidate["z"] < config.semantic_z:
            reasons.append("z floor")
        if candidate["z"] < top - config.semantic_band:
            reasons.append("band")
        if candidate["similarity"] < config.semantic_min:
            reasons.append("similarity floor")
    return (f"Raw cosine rank {raw.index(target) + 1}, pre-cutoff rank {rank}, "
            f"final position {_position(ids, [target]) or 'not shown'}. "
            f"Decision: {', '.join(reasons) or 'result limit'}.")


def evaluate(out: str | None = None, query_set: str = "queries.json") -> None:
    connection, books, profiles = _context()
    config = settings()
    path = SERVICE / "eval" / query_set
    data = load_json(path)
    ev_main, ev_checks, title, default_out = RUNS.get(query_set, ("EV-?", "EV-?", "PW4 Search Evaluation", f"evaluation-{path.stem}.md"))
    target_path = Path(out) if out else ROOT / "docs/reports/pw4" / default_out
    if target_path.exists():
        raise SystemExit(f"Report exists: {target_path}. Use a fresh --out path for diagnostics.")
    workspace, profile = data["workspace"], data["profile"]
    live = Embedder()
    identity = live.health()
    built = meta(connection)
    if built.get("format") != INDEX_FORMAT or any(built.get(k) != identity[k] for k in ("model", "revision")):
        raise SystemExit("Stale index. Run kms-search index --rebuild before evaluation.")
    off = Embedder(url="")
    down = Embedder(url="http://127.0.0.1:9")
    lines = [
        f"# {title}",
        "",
        f"The separate run with the real model ({ev_main} and {ev_checks} of the [plan](../../plans/active/2026-12-14-pw4-working-search.md)).",
        f"`uv run kms-search eval --set {query_set}` wrote this file. Do not edit the results by hand.",
        "",
        "## Run",
        "",
        f"- Date: {dt.datetime.now().strftime('%Y-%m-%d %H:%M')} local time.",
        f"- Model: `{identity['model']}`, revision `{identity['revision']}`, {identity['dim']} dimensions, CPU.",
        f"- Index: built with `{built.get('model')}` revision `{built.get('revision', '')[:12]}`.",
        f"- Index format {built.get('format')}, variant {VARIANT}, query-language cosine and global z. "
        f"Configuration commit `{_committed(Path(__file__).with_name('config.py'))}`.",
        f"- Cut-off (ADR 0079): semantic results only when the best z-score among the workspace's readable passages is ≥ {config.semantic_gate:.2f}; then every candidate with z ≥ max({config.semantic_z:.2f}, best − {config.semantic_band:.2f}) and similarity ≥ {config.semantic_min:.2f}. Tuned on `eval/tuning.json` only.",
        f"- Query set: `services/search/eval/{query_set}`, last committed in `{_committed(path)}`.",
        f"- Profile `{profile}`, workspace `{workspace}`. No keys or secrets are involved: the model runs locally.",
        "",
        f"## {ev_main}. Five New Situation Descriptions",
        "",
        f"Bar: a target in the top {data['bar']['top']} for at least {data['bar']['passes']} of {len(data['descriptions'])}.",
        "",
    ]
    third = query_set == "queries-3.json"
    if third:
        lines += ["At least two Russian to English targets must also be in the top three.", ""]
    passes = russian_hits = 0
    observed = {}
    summary = []
    comparisons = []
    for item in data["descriptions"]:
        started = time.perf_counter()
        outcome = search(connection, books, profiles, profile, workspace, item["q"], embedder=live)
        elapsed = (time.perf_counter() - started) * 1000
        ids = [hit["id"] for hit in outcome.results]
        targets = _targets(item)
        position = _position(ids, targets)
        passed = position is not None and position <= data["bar"]["top"]
        passes += passed
        russian_hits += passed and item["direction"] == "ru->en"
        observed[item["id"]] = outcome
        plain = search(connection, books, profiles, profile, workspace, item["q"], embedder=off)
        plain_ids = [hit["id"] for hit in plain.results]
        plain_position = _position(plain_ids, targets)
        target_score = max((c for c in outcome.semantic if c["id"] in targets), key=lambda c: c["z"], default=None)
        summary.append(
            f"| {item['id']} | {item['topic']} | {item['direction']} | {', '.join(f'`{t}`' for t in targets)} | "
            f"{position or 'not shown'} | {'pass' if passed else 'FAIL'} | "
            f"{target_score['similarity']:.3f} / z {target_score['z']:.2f} | {len(ids)} | {elapsed:.0f} ms |"
            if target_score
            else f"| {item['id']} | {item['topic']} | {item['direction']} | {', '.join(f'`{t}`' for t in targets)} | {position or 'not shown'} | "
            f"{'pass' if passed else 'FAIL'} | – | {len(ids)} | {elapsed:.0f} ms |"
        )
        comparisons.append(
            f"| {item['id']} | {position or 'not shown'} ({len(ids)} results, ai={outcome.ai}) | "
            f"{plain_position or 'not shown'} ({len(plain_ids)} results, ai={plain.ai}) |"
        )
        detail = [f"### {item['id']}. {item['q']}", "", f"Target {', '.join(f'`{t}`' for t in targets)}, position {position or 'not shown'}.", ""]
        for target in targets:
            detail += [f"`{target}` " + diagnosis(outcome, target, config), ""]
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
        f"Russian to English hits: {russian_hits}. "
        f"{ev_main} {'passes' if passes >= data['bar']['passes'] and (not third or russian_hits >= 2) else 'FAILS'}.**",
        "",
    ]
    for item in data["descriptions"]:
        lines += item.pop("detail")
    lines += [
        f"## {ev_checks}. With and Without the Model",
        "",
        "The same descriptions with no embedder configured (`ai=missing`): text search only.",
        "",
        "| ID | With the model | Without the model |",
        "| --- | --- | --- |",
        *comparisons,
        "",
        f"## {ev_checks}. Checks",
        "",
    ]
    checks = data["checks"]

    irrelevant = search(connection, books, profiles, profile, workspace, checks["irrelevant"]["q"], embedder=live)
    best = irrelevant.semantic[0] if irrelevant.semantic else None
    lines += [
        f"- **Irrelevant query** «{checks['irrelevant']['q']}»: {len(irrelevant.results)} results, ai={irrelevant.ai}. "
        + (f"Nearest fragment `{best['id']}` at {best['similarity']:.3f} / z {best['z']:.2f}, below the cut-off." if best and not best["kept"] else f"Nearest `{best['id'] if best else '-'}` was kept.")
        + (" PASS." if irrelevant.ai == "available" and not irrelevant.results else " FAIL."),
    ]
    # Translation directions come from each description's `direction`; same-language ones are not counted here.
    directions: dict[str, list[dict]] = {}
    for item in data["descriptions"]:
        source, target_lang = item["direction"].split("->")
        if source != target_lang:
            directions.setdefault(f"{LANGUAGES[source]} → {LANGUAGES[target_lang]}", []).append(item)
    for label, items in directions.items():
        found = []
        for item in items:
            outcome = observed[item["id"]]
            hit = next((h for h in outcome.results if h["id"] in _targets(item)), None)
            found.append(f"{item['id']}: {hit['match'] if hit else 'not shown'}")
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
    restricted = set(closed["forbidden"]) | {
        row[0] for row in connection.execute(
            "SELECT id FROM fragments WHERE workspace=%s AND NOT (%s = ANY(readers))",
            (workspace, closed["profile"]),
        )
    }
    leaked = [i for i in ids if i in restricted]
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
    if query_set == "queries-2.json":
        # Run 1's set is known since its run: shown for information only, never counted.
        seen = load_json(SERVICE / "eval/queries.json")
        lines += [
            "",
            "## Run 1 Set, Seen (Not Evidence)",
            "",
            "E1 to E5 were evaluated in run 1, so their results were known before this rule was chosen. "
            "They are listed for comparison with the [run 1 report](evaluation.md) only and do not count toward any acceptance row.",
            "",
            "| ID | Target | Position with this rule | Results |",
            "| --- | --- | --- | --- |",
        ]
        for item in seen["descriptions"]:
            outcome = search(connection, books, profiles, seen["profile"], seen["workspace"], item["q"], embedder=live)
            ids = [hit["id"] for hit in outcome.results]
            position = _position(ids, _targets(item))
            lines.append(
                f"| {item['id']} | {', '.join(f'`{t}`' for t in _targets(item))} | "
                f"{position or 'not shown'} | {len(ids)} |"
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
    with target_path.open("x", encoding="utf-8") as report:
        report.write("\n".join(lines))
    print(f"{ev_main}: {passes}/{len(data['descriptions'])} in top {data['bar']['top']}; report: {target_path}")
