#!/usr/bin/env python3
"""Validate the documentation that Git is about to commit."""

import posixpath
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit


CATALOG = "docs/product/user-stories.md"
SCREEN_MAP = "docs/design/screens.md"
HEADING = re.compile(r"^(#{1,6})\s+(.+?)(?:\s+#+)?\s*$")
STORY = re.compile(r"^US-\d{2,}$")
DESTINATION = r"<([^>\n]+)>|((?:\\.|[^\s()<>]|\([^()\n]*\))+)"
INLINE_LINK = re.compile(r"\[[^\]\n]*\]\(\s*(?:" + DESTINATION + r")")
REFERENCE = re.compile(r"^\s{0,3}\[[^\]\n]+\]:\s*(?:" + DESTINATION + r")")
STORY_LINK = re.compile(r"\[(US-\d{2,})\]\(\.\./product/user-stories\.md#(us-\d{2,})\)")
FENCE = re.compile(r"^\s{0,3}(\x60{3,}|~{3,})(.*)$")
SKILL = re.compile(r"^\.(agents|claude)/skills/([^/]+)/SKILL\.md$")


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout


def markdown_lines(document):
    fence = ""
    for number, line in enumerate(document.splitlines(), 1):
        match = FENCE.match(line)
        if match:
            marker, tail = match.groups()
            if not fence:
                fence = marker
                continue
            if marker[0] == fence[0] and len(marker) >= len(fence) and not tail.strip():
                fence = ""
                continue
        if not fence:
            yield number, line


def headings(document):
    for number, line in markdown_lines(document):
        match = HEADING.match(line)
        if match:
            level, title = match.groups()
            yield number, len(level), title


def anchors(document):
    seen = set()
    for _, _, title in headings(document):
        base = re.sub(r"[^\w\s-]", "", title.lower()).replace(" ", "-")
        anchor = base
        suffix = 1
        while anchor in seen:
            anchor = f"{base}-{suffix}"
            suffix += 1
        seen.add(anchor)
    return seen


def local_link_errors(documents, tracked):
    document_anchors = {path: anchors(document) for path, document in documents.items()}
    for path, document in documents.items():
        for number, line in markdown_lines(document):
            # Ignore inline code examples.
            line = re.sub(r"(\x60+).*?\1", "", line)
            for match in [*INLINE_LINK.finditer(line), *REFERENCE.finditer(line)]:
                raw_target = match.group(1) or match.group(2)
                try:
                    link = urlsplit(raw_target.replace(r"\(", "(").replace(r"\)", ")"))
                except ValueError:
                    yield f"{path}:{number}: invalid link {raw_target}"
                    continue
                if link.scheme == "file" or re.match(r"^[A-Za-z]:[/\\]", raw_target):
                    yield f"{path}:{number}: use a repository-relative link for {raw_target}"
                    continue
                if link.scheme or link.netloc:
                    continue
                target = path
                if link.path:
                    decoded = unquote(link.path)
                    base = "" if decoded.startswith("/") else posixpath.dirname(path)
                    target = posixpath.normpath(posixpath.join(base, decoded.lstrip("/")))
                if target not in tracked and not any(
                    file.startswith(target.rstrip("/") + "/") for file in tracked
                ):
                    yield f"{path}:{number}: missing repository target {raw_target}"
                elif link.fragment and target in document_anchors:
                    if unquote(link.fragment) not in document_anchors[target]:
                        yield f"{path}:{number}: missing Markdown heading for {raw_target}"


def story_errors(documents):
    for path in (CATALOG, SCREEN_MAP):
        if path not in documents:
            yield f"{path}: required document is missing or unreadable"
    if CATALOG not in documents or SCREEN_MAP not in documents:
        return

    stories = {}
    groups = {"First Release": set(), "Later Releases": set()}
    group = ""
    for number, level, title in headings(documents[CATALOG]):
        if level == 2:
            group = title
        if level != 3 or not STORY.fullmatch(title):
            continue
        if title in stories:
            yield f"{CATALOG}:{number}: duplicate story ID {title}"
        stories[title] = group
        if group in groups:
            groups[group].add(title)
        else:
            yield f"{CATALOG}:{number}: place {title} under a release heading"
    for title, ids in groups.items():
        if not ids:
            yield f"{CATALOG}: missing stories under {title}"

    mapped = set()
    for number, line in markdown_lines(documents[SCREEN_MAP]):
        if not re.match(r"^\|\s*\d+\s*\|", line):
            continue
        story_cell = line.rstrip().rstrip("|").rsplit("|", 1)[-1]
        links = list(STORY_LINK.finditer(story_cell))
        uncovered = STORY_LINK.sub("", story_cell)
        if not links or uncovered.strip(" ,"):
            yield f"{SCREEN_MAP}:{number}: use linked story IDs in the User Stories column"
        for link in links:
            story, fragment = link.groups()
            if story.lower() != fragment:
                yield f"{SCREEN_MAP}:{number}: {story} points to #{fragment}"
            if story not in groups["First Release"]:
                yield f"{SCREEN_MAP}:{number}: {story} is outside the first-release catalog"
            mapped.add(story)

    for story in sorted(groups["First Release"] - mapped):
        yield f"{SCREEN_MAP}: map first-release story {story} to a screen"


def frontmatter(document):
    lines = document.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}
    fields = {}
    for line in lines[1:]:
        if line.strip() == "---":
            return fields
        key, separator, value = line.partition(":")
        if separator and not key.startswith((" ", "\t")):
            fields[key.strip()] = value.strip().strip("\"'")
    return {}


def skill_errors(documents):
    """Each project skill in .agents/skills needs a Claude wrapper with the same metadata."""
    skills = {"agents": {}, "claude": {}}
    for path in documents:
        match = SKILL.match(path)
        if match:
            runtime, name = match.groups()
            skills[runtime][name] = path
    for name, source in sorted(skills["agents"].items()):
        wrapper = skills["claude"].get(name)
        if not wrapper:
            yield f"{source}: add a Claude wrapper at .claude/skills/{name}/SKILL.md"
            continue
        expected, actual = frontmatter(documents[source]), frontmatter(documents[wrapper])
        for key in ("name", "description"):
            if not expected.get(key):
                yield f"{source}:1: missing frontmatter {key}"
            elif actual.get(key) != expected[key]:
                yield f"{wrapper}:1: frontmatter {key} must match {source}"
    for name, wrapper in sorted(skills["claude"].items()):
        if name not in skills["agents"]:
            yield f"{wrapper}: no matching .agents/skills/{name}/SKILL.md"


def main():
    try:
        tracked = {
            path.decode("utf-8") for path in git("ls-files", "--cached", "-z").split(b"\0") if path
        }
        documents = {}
        errors = []
        for path in sorted(tracked):
            if not path.lower().endswith(".md"):
                continue
            try:
                documents[path] = git("show", f":{path}").decode("utf-8")
            except UnicodeDecodeError:
                errors.append(f"{path}: save this Markdown file as UTF-8")
        whitespace = subprocess.run(
            ["git", "diff", "--cached", "--check"], capture_output=True, text=True,
            encoding="utf-8", errors="replace",
        )
        if whitespace.returncode:
            errors.append((whitespace.stdout + whitespace.stderr).strip())
        errors.extend(local_link_errors(documents, tracked))
        errors.extend(story_errors(documents))
        errors.extend(skill_errors(documents))
    except subprocess.CalledProcessError as error:
        sys.stderr.write(error.stderr.decode("utf-8", errors="replace"))
        return 1

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Documentation checks passed for {len(documents)} staged Markdown files.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
