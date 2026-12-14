"""PW4-03 to PW4-05 and PW4-07a at the search layer. FakeEmbedder = imitation; `real` = the real model."""

import httpx
import pytest

from conftest import FakeEmbedder
from kms_search.embedder import Embedder
from kms_search.indexer import index
from kms_search.search import search


def ids(outcome):
    return [hit["id"] for hit in outcome.results]


def run(connection, books, profiles, q, embedder, profile="owner", workspace="campaign", **filters):
    return search(connection, books, profiles, profile, workspace, q, embedder=embedder, **filters)


def test_index_idempotent(connection, corpus, fake):
    """PW4-02d: a repeated load creates no copies and embeds nothing again."""
    first = index(connection, corpus, fake)
    second = index(connection, corpus, fake)
    assert first["fragments"] == second["fragments"] == len(corpus)
    assert first["embedded"] == len(corpus) and second["embedded"] == 0 and second["removed"] == 0


def test_text_search(indexed, books, profiles):
    """PW4-03a: title, term and phrase, any case, part of a title, with the model off."""
    off = Embedder(url="")
    lower = run(indexed, books, profiles, "Нижний город", off)
    assert lower.ai == "missing"
    assert lower.results[0]["id"] == "campaign/note/lower-city"
    assert lower.results[0]["material"] == "lower-city"
    assert ids(run(indexed, books, profiles, "нижний ГОРОД", off))[0] == "campaign/note/lower-city"
    assert "campaign/note/lower-city" in ids(run(indexed, books, profiles, "Нижн", off))
    rest = run(indexed, books, profiles, "короткий отдых", off)
    assert rest.results[0]["id"] == "campaign/note/house-rules"
    assert rest.results[0]["title"] == "Отдых в пути" and rest.results[0]["houseRule"]
    english = run(indexed, books, profiles, "short rest", off)
    hit = next(h for h in english.results if h["id"] == "campaign/pdf/rest/181")
    assert hit["match"] == "exact" and hit["mark"] == "Short Rest" and hit["page"] == 181 and hit["book"] == "rest"
    phrase = run(indexed, books, profiles, "bind their wounds", off)
    assert ids(phrase) == ["campaign/pdf/rest/181"]
    assert phrase.results[0]["mark"] == "bind their wounds"
    assert all(h["match"] == "exact" for h in english.results)


def test_filters(indexed, books, profiles):
    """PW4-03b: type and tag narrow the results."""
    off = Embedder(url="")
    every = run(indexed, books, profiles, "отдых", off)
    pdf = run(indexed, books, profiles, "rest", off, type="pdf")
    assert pdf.results and all(h["type"] == "pdf" for h in pdf.results)
    travel = run(indexed, books, profiles, "отдых", off, tag="travel")
    assert travel.results and all("travel" in h["tags"] for h in travel.results)
    assert len(travel.results) < len(every.results)


def test_empty_query_skips_model(indexed, books, profiles):
    fake = FakeEmbedder()
    outcome = run(indexed, books, profiles, "   ", fake)
    assert outcome.results == [] and fake.calls == []


def test_missing_term_is_empty(indexed, books, profiles):
    """A term with no text match gives no rows without the model; with it, see test_irrelevant_query_empty_real."""
    assert run(indexed, books, profiles, "zzqxv", Embedder(url="")).results == []


def test_semantic_uses_embedder(indexed, books, profiles):
    """PW4-04a: every new query is embedded at request time as a `query`."""
    fake = FakeEmbedder()
    outcome = run(indexed, books, profiles, "tripwire supports corridor", fake)
    assert fake.calls == [(["tripwire supports corridor"], "query")]
    hit = outcome.results[0]
    assert hit["id"] == "campaign/pdf/dmg/120" and hit["match"] == "exact"
    semantic = run(indexed, books, profiles, "supports corridor tripwire gnome", fake)
    hit = next(h for h in semantic.results if h["id"] == "campaign/pdf/dmg/120")
    assert hit["match"] == "semantic" and hit["mark"] == "Collapsing Roof" and "score" in hit


def test_merge_dedup_labels(indexed, books, profiles, fake):
    """PW4-05a: one fragment once; the exact label wins; another language is crossLanguage."""
    outcome = run(indexed, books, profiles, "ceiling supports", fake)
    assert len(ids(outcome)) == len(set(ids(outcome)))
    assert next(h for h in outcome.results if h["id"] == "campaign/pdf/dmg/120")["match"] == "exact"
    # Baseline matches English tokens. Bilingual search compares the Russian translation.
    cross = run(indexed, books, profiles, "ловушка обрушивает потолок коридора tripwire supports", fake, variant="A")
    assert next(h for h in cross.results if h["id"] == "campaign/pdf/dmg/120")["match"] == "crossLanguage"
    cross = run(indexed, books, profiles, "растяжка сбивает опоры потолка коридора", fake)
    hit = next(h for h in cross.results if h["id"] == "campaign/pdf/dmg/120")
    assert hit["match"] == "crossLanguage"


def test_reindex_changes_results(connection, corpus, books, profiles, fake):
    """PW4-04b: a changed passage changes the results, a removed one disappears."""
    index(connection, corpus, fake)
    assert run(connection, books, profiles, "маяк", Embedder(url="")).results
    changed = [dict(item) for item in corpus if item["id"] != "campaign/pdf/chronicle/106"]
    note = next(item for item in changed if item["id"] == "campaign/note/lower-city")
    note["text"] = note["text"] + " Здесь же живёт гадалка Мирра."
    result = index(connection, changed, fake)
    assert result == {"fragments": len(changed), "upserted": len(changed), "embedded": 1, "removed": 1}
    assert ids(run(connection, books, profiles, "гадалка", Embedder(url=""))) == ["campaign/note/lower-city"]
    assert "campaign/pdf/chronicle/106" not in ids(run(connection, books, profiles, "маяк", fake))


def test_model_change_requires_rebuild(connection, corpus, books, profiles, fake):
    """PW4-04c: another model or revision makes the index stale until --rebuild."""
    index(connection, corpus, fake)
    other = FakeEmbedder(revision="2")
    stale = run(connection, books, profiles, "supports corridor tripwire gnome", other)
    assert stale.ai == "failed" and stale.ai_reason == "index-stale"
    assert all(h["match"] == "exact" for h in stale.results)
    with pytest.raises(SystemExit, match="--rebuild"):
        index(connection, corpus, other)
    assert index(connection, corpus, other, rebuild=True)["embedded"] == len(corpus)
    assert run(connection, books, profiles, "supports corridor tripwire gnome", other).ai == "available"


def test_ai_states(indexed, books, profiles):
    """PW4-08a: missing, unreachable, timeout and error; text search still answers."""

    def transport(error):
        def handler(request):
            if error == "error":
                return httpx.Response(500)
            raise error("boom", request=request)

        return httpx.MockTransport(handler)

    cases = {
        "not-configured": Embedder(url=""),
        "unreachable": Embedder(url="http://embedder", transport=transport(httpx.ConnectError)),
        "timeout": Embedder(url="http://embedder", transport=transport(httpx.ReadTimeout)),
        "error": Embedder(url="http://embedder", transport=transport("error")),
    }
    for reason, embedder in cases.items():
        outcome = run(indexed, books, profiles, "short rest", embedder)
        assert outcome.ai == ("missing" if reason == "not-configured" else "failed")
        assert outcome.ai_reason == reason
        assert "campaign/pdf/rest/181" in ids(outcome)
        assert all(h["match"] == "exact" for h in outcome.results)


def test_access_before_ranking(indexed, books, profiles):
    """PW4-07a: restricted fragments never reach a member's rows or the statistics behind the cut-off."""
    fake = FakeEmbedder()
    for q in ("tripwire ceiling supports corridor", "Тайный ход под архивом", "short rest"):
        boris = run(indexed, books, profiles, q, fake, profile="boris")
        seen = ids(boris) + [c["id"] for c in boris.semantic]
        assert not [i for i in seen if "/dmg/" in i or "/rest/" in i or i.endswith("/secret") or "/audio/" in i], q
    owner = run(indexed, books, profiles, "Тайный ход под архивом", Embedder(url=""))
    assert ids(owner) == ["campaign/note/world/secret"]


def test_house_rule_scope(indexed, books, profiles):
    """PW4-05d: first in its campaign, «Заменяет» only for readers of the original, absent elsewhere."""
    off = Embedder(url="")
    owner = run(indexed, books, profiles, "короткий отдых", off)
    rule = owner.results[0]
    assert rule["houseRule"] and rule["replaces"] == "PHB 2024 с. 181 · Short Rest"
    assert rule["replacement"] == {"target": "rest", "page": 181, "mark": "Short Rest", "kind": "pdf"}
    original = next(h for h in run(indexed, books, profiles, "short rest", off).results if h["id"] == "campaign/pdf/rest/181")
    assert original["replacedBy"] == "Отдых в пути"
    member = run(indexed, books, profiles, "короткий отдых", off, profile="boris")
    assert member.results[0]["houseRule"] and "replaces" not in member.results[0]
    other = run(indexed, books, profiles, "short rest", off, workspace="one-shots")
    assert ids(other) == ["one-shots/pdf/rest/181"]
    assert "replacedBy" not in other.results[0] and not any(h.get("houseRule") for h in other.results)


def test_irrelevant_query_empty_real(connection, books, profiles, real):
    """PW4-05c with the real model: nothing clears the cut-off for an unrelated question."""
    outcome = run(connection, books, profiles, "Как испечь яблочный пирог без духовки?", real)
    assert outcome.ai == "available" and outcome.results == []


def test_cross_language_real(connection, books, profiles, real):
    """PW4-05b with the real model, both directions."""
    # Not from eval/queries.json or eval/tuning.json.
    ru = run(connection, books, profiles, "Сколько еды и воды нужно герою каждый день в походе?", real)
    hit = next(h for h in ru.results if h["id"] == "campaign/pdf/rest/215")
    assert hit["match"] == "crossLanguage" and hit["mark"] == "Food and Water"
    en = run(connection, books, profiles, "Where do merchants trade fish and salt near the gate?", real)
    hit = next(h for h in en.results if h["id"] == "campaign/pdf/chronicle/42")
    assert hit["match"] == "crossLanguage"
