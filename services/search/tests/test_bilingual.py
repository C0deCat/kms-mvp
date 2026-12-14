"""PW4 IDX-3, RET-3 and TUNE-3 regression checks."""
import pytest

from kms_search.indexer import index
from kms_search.search import search
from kms_search.tuning import replay


def test_separate_vectors(indexed, fake, corpus):
    assert all(x.get("translation") for x in corpus if x["text"])
    item = next(x for x in corpus if x["id"] == "campaign/pdf/rest/181")
    key = item["id"]
    fake.calls.clear()
    item["translation"] += " Изменение."
    assert index(indexed, corpus, fake)["embedded"] == 1
    assert fake.calls == [([item["translation"]], "passage")]
    fake.calls.clear()
    item["text"] += " Edit."
    assert index(indexed, corpus, fake)["embedded"] == 1
    assert fake.calls == [([item["title"] + ". " + item["text"]], "passage")]
    del item["translation"]
    index(indexed, corpus, fake)
    assert indexed.execute("SELECT translated_embedding, translated_hash FROM fragments WHERE id=%s",
                           (key,)).fetchone() == (None, None)
    corpus.remove(item)
    assert index(indexed, corpus, fake)["removed"] == 1
    assert not indexed.execute("SELECT id FROM fragments WHERE id=%s", (key,)).fetchone()


def test_format_change(indexed, fake, corpus, books, profiles):
    indexed.execute("DELETE FROM index_meta WHERE key='format'")
    result = search(indexed, books, profiles, "owner", "campaign", "short rest", embedder=fake)
    assert result.ai_reason == "index-stale" and result.results and not result.semantic
    with pytest.raises(SystemExit, match="--rebuild"):
        index(indexed, corpus, fake)
    assert index(indexed, corpus, fake, rebuild=True)["embedded"] == len(corpus)


@pytest.mark.parametrize("variant", ["C", "D"])
def test_original_evidence(indexed, books, profiles, fake, corpus, variant):
    item = next(x for x in corpus if x["id"] == "campaign/pdf/rest/181")
    def run(profile):
        return search(indexed, books, profiles, profile, "campaign", item["translation"],
                      embedder=fake, variant=variant)
    outcome = run("owner")
    hit, = [h for h in outcome.results if h["id"] == item["id"]]
    assert hit["match"] == "crossLanguage" and hit["excerpt"] == item["text"]
    assert hit["page"] == 181 and hit["mark"] == "Short Rest"
    assert all(c["id"] != item["id"] for c in run("boris").semantic)
    assert replay(outcome, "ru", variant, (2.2, 2.2, 10, 0)) == [h["id"] for h in outcome.results]
    del item["translation"]
    index(indexed, corpus, fake)
    fallback = search(indexed, books, profiles, "owner", "campaign", "отдых", embedder=fake, variant=variant)
    original = search(indexed, books, profiles, "owner", "campaign", "отдых", embedder=fake, variant="A")
    def similarity(result):
        return next(c["similarity"] for c in result.semantic if c["id"] == item["id"])
    assert similarity(fallback) == similarity(original)


@pytest.mark.parametrize("variant", list("ABCD"))
def test_replay_merge(indexed, books, profiles, fake, variant):
    outcome = search(indexed, books, profiles, "owner", "campaign", "короткий отдых",
                     embedder=fake, variant=variant)
    ids = replay(outcome, "ru", variant, (2.2, 2.2, 10, 0))
    assert ids == [h["id"] for h in outcome.results]
    assert ids[0] == "campaign/note/house-rules" and len(ids) == len(set(ids))


def test_tuning_isolation():
    from kms_search.config import SERVICE
    from kms_search.corpus import load_json

    folder = SERVICE / "eval"
    tuning = load_json(folder / "tuning.json")["queries"]
    assert sum(bool(item["relevant"]) for item in tuning) >= 30
    assert sum(not item["relevant"] for item in tuning) >= 20
    queries = {item["q"].casefold() for item in tuning}
    assert len(queries) == len(tuning)
    targets = {t for item in tuning for t in item["relevant"]}
    for path in folder.glob("queries*.json"):
        for item in load_json(path)["descriptions"]:
            assert item["q"].casefold() not in queries
            assert targets.isdisjoint(item.get("targets", [item.get("target")]))


def test_diagnosis():
    from kms_search.config import settings
    from kms_search.evaluate import diagnosis
    from kms_search.search import Outcome

    result = Outcome([], "available", semantic=[
        {"id": "a", "z": 0, "similarity": 0.9},
        {"id": "b", "z": 3, "similarity": 0.8},
    ])
    reason = diagnosis(result, "a", settings())
    assert "Raw cosine rank 1, pre-cutoff rank 2" in reason and "z floor" in reason
