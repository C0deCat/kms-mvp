#!/usr/bin/env python3
"""Validate the context harness that Git is about to commit.

The checks follow docs/harness.md. Every message names the file and line where
possible and says how to fix the problem.
"""

import json
import posixpath
import re
import subprocess
import sys
from fnmatch import fnmatchcase
from urllib.parse import unquote, urlsplit


ENTRY = "AGENTS.md"
ENTRY_LIMIT = 40
CLAUDE = "CLAUDE.md"
HARNESS = "docs/harness.md"
CATALOG = "docs/product/user-stories.md"
SCREEN_MAP = "docs/design/screens.md"
GLOSSARY = "docs/design/glossary.md"
ITERATIONS = "docs/design/iterations/"
SHAPING_FROM = "2026-12-02"
DECISIONS = "docs/decisions/"
DECISION_INDEX = "docs/decisions/README.md"
PLANS_INDEX = "docs/plans/README.md"
ACTIVE_PLANS = "docs/plans/active/"
COMPLETED_PLANS = "docs/plans/completed/"
FINDINGS = "docs/plans/open-findings.md"
# The desktop prototype's specified behavior registry (ADR 0056).
REGISTRY = "docs/prototype/specified-behaviors.md"
REGISTRY_ID = re.compile(r"^S(\d{2})-(S|B)\d+$")
REGISTRY_CHECKS = {"auto", "manual", "release"}
REGISTRY_PHASES = {str(phase) for phase in range(1, 9)}
CANVAS = "design/canvas/project/"
# Phone boards live on their own canvas (ADR 0055).
PHONE_CANVAS = "design/canvas-phone/project/"

HEADING = re.compile(r"^(#{1,6})\s+(.+?)(?:\s+#+)?\s*$")
STORY = re.compile(r"^US-\d{2,}$")
DESTINATION = r"<([^>\n]+)>|((?:\\.|[^\s()<>]|\([^()\n]*\))+)"
INLINE_LINK = re.compile(r"\[[^\]\n]*\]\(\s*(?:" + DESTINATION + r")")
REFERENCE = re.compile(r"^\s{0,3}\[[^\]\n]+\]:\s*(?:" + DESTINATION + r")")
STORY_LINK = re.compile(r"\[(US-\d{2,})\]\(\.\./product/user-stories\.md#(us-\d{2,})\)")
FENCE = re.compile(r"^\s{0,3}(\x60{3,}|~{3,})(.*)$")
SEPARATOR = re.compile(r"^\|(\s*:?-+:?\s*\|)+$")
SKILL = re.compile(r"^\.(agents|claude)/skills/([^/]+)/SKILL\.md$")
ADR_FILE = re.compile(r"^docs/decisions/(\d{4})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$")
ADR_SUPERSEDED = re.compile(r"^Superseded by \[ADR (\d{4})\]\((\d{4})-[a-z0-9-]+\.md\)$")
ADR_STATUSES = {"Proposed", "Accepted", "Deprecated"}
ADR_SECTIONS = {"Context", "Decision", "Alternatives", "Consequences"}
ADR_REQUIRED = ("Context", "Decision", "Consequences")
PLAN_SECTIONS = ("Task and Acceptance", "Progress", "Current State", "Decision Log", "Next Step")
RECORD_FROM = "2026-12-05"
RECORD_COLUMNS = ("ID", "Criterion", "Source", "Verification")
CELL_SPLIT = re.compile(r"(?<!\\)\|")
FINDING = re.compile(r"^F-\d{2,}$")
FINDING_STATUSES = {"Open", "Closed", "Dropped"}
STATUS_VALUES = {
    "Style": {"Not started", "Exploring", "Confirmed"},
    "States": {"Not started", "Partial", "Complete"},
    "Prototype": {"None", "Partial", "Ready"},
    "Acceptance": {"Not started", "Verification Needed", "Changes Required", "Accepted"},
    "Phone": {"Not started", "Partial", "Accepted", "Out of scope"},
}
BACKTICKS = re.compile(r"\x60([^\x60]+)\x60")


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout


def git_ok(*args):
    return subprocess.run(["git", *args], capture_output=True).returncode == 0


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


def section(document, title):
    """Yield the lines under a heading until the next heading of the same or higher level."""
    level = 0
    for number, line in markdown_lines(document):
        match = HEADING.match(line)
        if match:
            current = len(match.group(1))
            if level and current <= level:
                return
            if not level and match.group(2) == title:
                level = current
                continue
        if level:
            yield number, line


def table_rows(lines):
    """Yield the body rows of Markdown tables as lists of stripped cells."""
    lines = list(lines)
    for index, (number, line) in enumerate(lines):
        text = line.strip()
        if not text.startswith("|") or SEPARATOR.match(text):
            continue
        if index + 1 < len(lines) and SEPARATOR.match(lines[index + 1][1].strip()):
            continue
        yield number, [cell.strip() for cell in text.strip("|").split("|")]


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


def local_links(path, document):
    """Yield (line, raw target, resolved path or None, fragment, error) for each link."""
    for number, line in markdown_lines(document):
        # Ignore inline code examples.
        line = re.sub(r"(\x60+).*?\1", "", line)
        for match in [*INLINE_LINK.finditer(line), *REFERENCE.finditer(line)]:
            raw_target = match.group(1) or match.group(2)
            try:
                link = urlsplit(raw_target.replace(r"\(", "(").replace(r"\)", ")"))
            except ValueError:
                yield number, raw_target, None, "", f"invalid link {raw_target}"
                continue
            if link.scheme == "file" or re.match(r"^[A-Za-z]:[/\\]", raw_target):
                yield number, raw_target, None, "", f"use a repository-relative link for {raw_target}"
                continue
            if link.scheme or link.netloc:
                continue
            target = path
            if link.path:
                decoded = unquote(link.path)
                base = "" if decoded.startswith("/") else posixpath.dirname(path)
                target = posixpath.normpath(posixpath.join(base, decoded.lstrip("/")))
            yield number, raw_target, target, unquote(link.fragment), ""


def local_link_errors(documents, tracked):
    document_anchors = {path: anchors(document) for path, document in documents.items()}
    for path, document in documents.items():
        for number, raw_target, target, fragment, error in local_links(path, document):
            if error:
                yield f"{path}:{number}: {error}"
            elif target not in tracked and not any(
                file.startswith(target.rstrip("/") + "/") for file in tracked
            ):
                yield f"{path}:{number}: missing repository target {raw_target}"
            elif fragment and target in document_anchors:
                if fragment not in document_anchors[target]:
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
    for number, cells in table_rows(section(documents[SCREEN_MAP], "Mockups")):
        story_cell = cells[-1]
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


def design_status_errors(documents):
    """Every screen in Mockups needs one Design Status row with allowed values."""
    if SCREEN_MAP not in documents:
        return
    document = documents[SCREEN_MAP]
    screens = {cells[0]: cells[1] for _, cells in table_rows(section(document, "Mockups"))}
    header = []
    for number, line in section(document, "Design Status"):
        if line.strip().startswith("|"):
            header = [cell.strip() for cell in line.strip().strip("|").split("|")]
            break
    if not header:
        yield f"{SCREEN_MAP}: add a Design Status table with a row for every screen"
        return
    seen = set()
    for number, cells in table_rows(section(document, "Design Status")):
        screen = cells[0]
        if screen in seen:
            yield f"{SCREEN_MAP}:{number}: duplicate Design Status row for screen {screen}"
        seen.add(screen)
        if screen not in screens:
            yield f"{SCREEN_MAP}:{number}: screen {screen} is not in the Mockups table"
        elif len(cells) > 1 and cells[1] != screens[screen]:
            yield f"{SCREEN_MAP}:{number}: name the screen {screens[screen]!r} as in the Mockups table"
        for column, value in zip(header, cells):
            allowed = STATUS_VALUES.get(column)
            if allowed and value not in allowed:
                choices = ", ".join(sorted(allowed))
                yield f"{SCREEN_MAP}:{number}: {column} must be one of: {choices}"
    for screen in sorted(set(screens) - seen, key=int):
        yield f"{SCREEN_MAP}: add a Design Status row for screen {screen}"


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


def harness_errors(documents, tracked):
    """docs/harness.md must describe every tracked file, and every row must match a file."""
    if HARNESS not in documents:
        yield f"{HARNESS}: required harness map is missing"
        return
    patterns = []
    for number, cells in table_rows(section(documents[HARNESS], "Layout")):
        for pattern in BACKTICKS.findall(cells[0]):
            patterns.append((number, pattern))
    if not patterns:
        yield f"{HARNESS}: add a Layout table with path patterns in backticks"
        return
    for number, pattern in patterns:
        if not any(fnmatchcase(path, pattern) for path in tracked):
            yield f"{HARNESS}:{number}: no tracked file matches {pattern}; remove the row or add the files"
    for path in sorted(tracked):
        if not any(fnmatchcase(path, pattern) for _, pattern in patterns):
            yield f"{path}: not described in {HARNESS}; add a Layout row that covers it"


def entry_errors(documents):
    """AGENTS.md stays a short map, and every document under docs/ is reachable from it."""
    if ENTRY not in documents:
        yield f"{ENTRY}: required entry point is missing"
        return
    lines = documents[ENTRY].splitlines()
    if len(lines) > ENTRY_LIMIT:
        yield f"{ENTRY}: {len(lines)} lines; keep the entry point within {ENTRY_LIMIT} lines and move details into linked documents"
    if CLAUDE in documents and documents[CLAUDE].splitlines()[:1] != ["@AGENTS.md"]:
        yield f"{CLAUDE}:1: start with @AGENTS.md so Claude Code loads the shared instructions"

    reached = {ENTRY}
    queue = [ENTRY]
    while queue:
        path = queue.pop()
        for _, _, target, _, error in local_links(path, documents[path]):
            if not error and target in documents and target not in reached:
                reached.add(target)
                queue.append(target)
    for path in sorted(documents):
        if path.startswith("docs/") and path not in reached:
            yield f"{path}: not reachable from {ENTRY}; link it from an index or a related document"


def decision_errors(documents):
    adrs = {}
    for path in sorted(documents):
        if not path.startswith(DECISIONS) or path == DECISION_INDEX:
            continue
        match = ADR_FILE.match(path)
        if not match:
            yield f"{path}: name ADR files NNNN-lowercase-topic.md"
            continue
        number = int(match.group(1))
        if number in adrs:
            yield f"{path}: ADR number {number:04d} is already used by {adrs[number]}"
        adrs[number] = path
    if not adrs:
        return
    expected = list(range(1, max(adrs) + 1))
    missing = [f"{number:04d}" for number in expected if number not in adrs]
    if missing:
        yield f"{DECISIONS}: ADR numbers must run from 0001 without gaps; missing {', '.join(missing)}"

    statuses = {}
    for number, path in sorted(adrs.items()):
        document = documents[path]
        titles = list(headings(document))
        if not titles or titles[0][1] != 1 or not titles[0][2].startswith(f"{number:04d}. "):
            yield f"{path}:1: start with the heading '# {number:04d}. Decision Title'"
        status = re.search(r"^- \*\*Status:\*\* (.+?)\s*$", document, re.M)
        if not status:
            yield f"{path}: add a '- **Status:** Accepted' line"
        else:
            value = status.group(1)
            superseded = ADR_SUPERSEDED.match(value)
            if superseded:
                successor = int(superseded.group(1))
                if superseded.group(1) != superseded.group(2) or successor not in adrs:
                    yield f"{path}: link the superseding ADR as [ADR NNNN](NNNN-topic.md)"
                elif successor <= number:
                    yield f"{path}: an ADR can only be superseded by a later one"
                statuses[path] = "Superseded"
            elif value in ADR_STATUSES:
                statuses[path] = value
            else:
                yield f"{path}: status must be Proposed, Accepted, Deprecated, or Superseded by [ADR NNNN](NNNN-topic.md)"
        if not re.search(r"^- \*\*Date:\*\* \d{4}-\d{2}-\d{2}\s*$", document, re.M):
            yield f"{path}: add a '- **Date:** YYYY-MM-DD' line"
        sections = {title for _, level, title in titles if level == 2}
        for required in ADR_REQUIRED:
            if required not in sections:
                yield f"{path}: add a '## {required}' section"
        for extra in sorted(sections - ADR_SECTIONS):
            yield f"{path}: unexpected section '{extra}'; use Context, Decision, Alternatives, and Consequences"

    if DECISION_INDEX not in documents:
        yield f"{DECISION_INDEX}: add the ADR index"
        return
    listed = {}
    for line_number, cells in table_rows(section(documents[DECISION_INDEX], "Index")):
        targets = [
            target for _, _, target, _, error in local_links(DECISION_INDEX, cells[0]) if not error
        ]
        for target in targets:
            if target in listed:
                yield f"{DECISION_INDEX}:{line_number}: {target} is listed twice"
            listed[target] = (line_number, cells[-1])
    for path in adrs.values():
        if path not in listed:
            yield f"{DECISION_INDEX}: add a row for {path}"
        elif path in statuses and listed[path][1] != statuses[path]:
            line_number, shown = listed[path]
            yield f"{DECISION_INDEX}:{line_number}: status {shown!r} must match {statuses[path]!r} in {path}"


def tables(lines):
    """Yield (header line number, header cells, body rows) for each Markdown table, keeping escaped pipes in cells."""
    def split(text):
        return [cell.strip() for cell in CELL_SPLIT.split(text.strip().strip("|"))]

    lines = list(lines)
    index = 0
    while index < len(lines):
        number, line = lines[index]
        text = line.strip()
        if text.startswith("|") and index + 1 < len(lines) and SEPARATOR.match(lines[index + 1][1].strip()):
            rows = []
            index += 2
            while index < len(lines) and lines[index][1].strip().startswith("|"):
                rows.append((lines[index][0], split(lines[index][1])))
                index += 1
            yield number, split(text), rows
            continue
        index += 1


def record_errors(path, document):
    """ADR 0068: acceptance record tables give every criterion an ID, Criterion, Source and Verification."""
    dated = re.match(r"(\d{4}-\d{2}-\d{2})-", path[len(ACTIVE_PLANS):])
    required = bool(dated) and dated.group(1) >= RECORD_FROM
    task = {number for number, _ in section(document, "Task and Acceptance")}
    checked, found = [], False
    for number, header, rows in tables(markdown_lines(document)):
        names = [cell.lower() for cell in header]
        in_task = number in task and names[:1] == ["id"]
        if names[:2] == ["id", "criterion"] or (required and in_task):
            checked.append((number, names, rows))
            found = found or number in task
    columns = " | ".join(RECORD_COLUMNS)
    if required and not found:
        yield f"{path}: add an acceptance record table with the columns {columns} under '## Task and Acceptance' (ADR 0068)"
    for number, names, rows in checked:
        missing = [column for column in RECORD_COLUMNS if column.lower() not in names]
        if missing:
            yield f"{path}:{number}: add the {', '.join(missing)} column(s) to this acceptance record table: {columns} (ADR 0068)"
            continue
        positions = {column: names.index(column.lower()) for column in RECORD_COLUMNS}
        seen = {}
        for row_number, cells in rows:
            for column, position in positions.items():
                if position >= len(cells) or not cells[position]:
                    yield f"{path}:{row_number}: fill the {column} cell of this acceptance criterion"
            identifier = cells[positions["ID"]] if positions["ID"] < len(cells) else ""
            if identifier in seen:
                yield f"{path}:{row_number}: criterion ID {identifier} repeats line {seen[identifier]}; give it a unique ID"
            elif identifier:
                seen[identifier] = row_number


def plan_errors(documents):
    has_head = git_ok("rev-parse", "--verify", "--quiet", "HEAD")
    index = documents.get(PLANS_INDEX, "")
    for path in sorted(documents):
        if path.startswith(ACTIVE_PLANS):
            group = "Active"
        elif path.startswith(COMPLETED_PLANS):
            group = "Completed"
        else:
            continue
        listed = {
            target for _, _, target, _, error in local_links(PLANS_INDEX, "\n".join(
                line for _, line in section(index, group)
            )) if not error
        }
        if path not in listed:
            yield f"{PLANS_INDEX}: list {path} under '{group}'"
        if group != "Active":
            continue
        sections = {title for _, level, title in headings(documents[path]) if level == 2}
        for required in PLAN_SECTIONS:
            if required not in sections:
                yield f"{path}: add a '## {required}' section"
        yield from record_errors(path, documents[path])
        state = "\n".join(line for _, line in section(documents[path], "Current State"))
        commit = re.search(r"commit \x60([0-9a-f]{7,40})\x60", state)
        if not commit:
            yield f"{path}: name the latest verified commit in Current State as commit `abc1234`"
        elif has_head:
            sha = commit.group(1)
            if not git_ok("cat-file", "-e", f"{sha}^{{commit}}"):
                yield f"{path}: commit {sha} does not exist"
            elif not git_ok("merge-base", "--is-ancestor", sha, "HEAD"):
                yield f"{path}: commit {sha} is not in the current branch history"


def finding_errors(documents):
    if FINDINGS not in documents:
        yield f"{FINDINGS}: add the open findings list"
        return
    seen = set()
    for number, cells in table_rows(markdown_lines(documents[FINDINGS])):
        finding = cells[0]
        if not FINDING.match(finding):
            yield f"{FINDINGS}:{number}: finding IDs look like F-01"
        elif finding in seen:
            yield f"{FINDINGS}:{number}: duplicate finding ID {finding}"
        seen.add(finding)
        if len(cells) < 2 or cells[1] not in FINDING_STATUSES:
            yield f"{FINDINGS}:{number}: status must be Open, Closed, or Dropped"


def registry_errors(documents):
    """Every registry row has a unique ID, GOST subclauses, a check and a phase."""
    if REGISTRY not in documents:
        return
    seen = set()
    for number, cells in table_rows(markdown_lines(documents[REGISTRY])):
        if len(cells) != 5:
            yield f"{REGISTRY}:{number}: a row needs ID, Behavior, GOST, Check and Phase"
            continue
        item, behavior, gost, check, phase = cells
        if not REGISTRY_ID.match(item):
            yield f"{REGISTRY}:{number}: IDs look like S07-S3 or S06-B1"
        elif item in seen:
            yield f"{REGISTRY}:{number}: duplicate ID {item}"
        seen.add(item)
        if not behavior:
            yield f"{REGISTRY}:{number}: describe the behavior of {item}"
        if not re.match(r"^4\.\d", gost):
            yield f"{REGISTRY}:{number}: name the GOST subclauses of {item}, such as 4.7.6"
        if check not in REGISTRY_CHECKS:
            yield f"{REGISTRY}:{number}: the check of {item} must be auto, manual or release"
        if phase not in REGISTRY_PHASES:
            yield f"{REGISTRY}:{number}: the phase of {item} must be 1 to 8"


def iteration_errors(documents):
    for path in sorted(documents):
        if not path.startswith(ITERATIONS):
            continue
        titles = [title for _, _, title in headings(documents[path])]
        if "Scenario and Baseline" not in titles:
            yield f"{path}: add a '## Scenario and Baseline' section"
        has_verdict = any("Verdict" in title for title in titles) or re.search(
            r"^\*\*Verdict", documents[path], re.M
        )
        if not has_verdict:
            yield f"{path}: record a verdict under a Verdict heading or a **Verdict** line"
        # ADR 0040: records from 2026-12-02 say how $impeccable shaped the iteration.
        dated = re.match(r"(\d{4}-\d{2}-\d{2})-", path[len(ITERATIONS):])
        if dated and dated.group(1) >= SHAPING_FROM and "Shaping" not in titles:
            yield f"{path}: add a '## Shaping' section with the $impeccable commands used, or why none were used"


def canvas_errors(documents, tracked):
    yield from one_canvas_errors(documents, tracked, CANVAS)
    yield from one_canvas_errors(documents, tracked, PHONE_CANVAS)


def one_canvas_errors(documents, tracked, CANVAS):
    index = CANVAS + "canvas.json"
    files = {path for path in tracked if path.startswith(CANVAS)}
    if not files:
        return
    if index not in tracked:
        yield f"{index}: the canvas index is missing"
        return
    try:
        canvas = json.loads(git("show", f":{index}").decode("utf-8"))
    except (ValueError, UnicodeDecodeError) as error:
        yield f"{index}: invalid JSON ({error})"
        return
    pages = {page.get("id") for page in canvas.get("pages", [])}
    boards = canvas.get("boards", {})
    for name, board in sorted(boards.items()):
        if CANVAS + name not in tracked:
            yield f"{index}: board {name} has no file in {CANVAS}"
        if board.get("page") not in pages:
            yield f"{index}: board {name} is on unknown page {board.get('page')!r}"
    for path in sorted(files):
        name = path[len(CANVAS):]
        if name.endswith(".dc.html") and name not in boards:
            yield f"{path}: not on the canvas; add it to boards in canvas.json or delete it"
    if set(canvas.get("order", [])) != set(boards):
        yield f"{index}: order must list every board exactly once"

    if GLOSSARY not in documents:
        return
    glossary = documents[GLOSSARY]
    avoid = []
    for _, cells in table_rows(markdown_lines(glossary)):
        if len(cells) >= 4:
            avoid.extend(BACKTICKS.findall(cells[3]))
    archived = set()
    for number, line in section(glossary, "Archived Canvas Pages"):
        for page in BACKTICKS.findall(line):
            archived.add(page)
            if page not in pages and CANVAS != PHONE_CANVAS:
                yield f"{GLOSSARY}:{number}: archived page {page!r} is not on the canvas"
    for name, board in sorted(boards.items()):
        if board.get("page") in archived or CANVAS + name not in tracked:
            continue
        text = git("show", f":{CANVAS}{name}").decode("utf-8", errors="replace")
        for number, line in enumerate(text.splitlines(), 1):
            for phrase in avoid:
                if phrase in line:
                    yield f"{CANVAS}{name}:{number}: replace {phrase!r} with the core term from {GLOSSARY}"


def main():
    # Messages quote Russian interface copy, so do not depend on the console code page.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")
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
        for check in (
            local_link_errors(documents, tracked),
            story_errors(documents),
            design_status_errors(documents),
            skill_errors(documents),
            harness_errors(documents, tracked),
            entry_errors(documents),
            decision_errors(documents),
            plan_errors(documents),
            finding_errors(documents),
            registry_errors(documents),
            iteration_errors(documents),
            canvas_errors(documents, tracked),
        ):
            errors.extend(check)
    except subprocess.CalledProcessError as error:
        sys.stderr.write(error.stderr.decode("utf-8", errors="replace"))
        return 1

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Harness checks passed for {len(tracked)} staged files ({len(documents)} Markdown).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
