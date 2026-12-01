# Board Rules

Project rules for every board on a `screen-NN` page. The file format itself is in `$claude-design-canvas`.

## Structure

- **Full page.** One full-page board per state: width 1440, `"expand": "fill"`, the shared shell from `tools/design/lib/artboard.js` (`Kms.Root`, the sidebar fixture, a fluid `main`).
- **Sidebar.** Use the one fixture in `artboard.js`. Mark the section the page belongs to with `current`: a recording page highlights «Аудиозаписи», a session page highlights «Сессии». Don't add or drop databases on a single board. F-19 tracks the older hand-made boards that differ.
- **Components.** Every control and pattern is a `Kms.<Name>` component. Local markup is limited to:
  - layout `div`s with inline flex or grid styles;
  - headings and short text;
  - `section` wrappers with labels.
- **No native controls in markup.** No native `<input>`, `<select>`, `<textarea>` or `<button>`, and no `div` with `role="button"` or `onClick`. `design:check` rejects them.
- **Local `<style>`.** Holds at most the page rules (`body{…}`) and one layout helper.
- **Overlays.** A modal shown open uses `modal="{{no}}"`, because the canvas leaves `aria-modal` dialogs out of renders. A board shows one dialog at most.

## Data

- **Holes.** Pass arrays and objects through `{{holes}}` from `renderVals()`. Holes are dotted lookups only, and anything computed is done in `renderVals()`.
- **Copy.** Write copy as literal text in the markup or in `renderVals()` data. Never use `data-props` tweaks for copy.
- **Data matches across boards.** Counts, names and dates agree on every board of a screen and with the screens it links to (for example, the library rows and the recording page).

## Titles and Copy

- **Page title.** The H1 is the object's name: the file, page or record. A state appears in the content, never in the title. The board's `<title>` and canvas title may name the state.
- **Glossary.** Copy follows the [glossary](../../../../docs/design/glossary.md) and avoids its forbidden phrases. The interface is in Russian, and English source text gets `lang="en"`.
- **Hints.** Conditions and consequences of an action go in a `hint` on its `Kms.Button`, not in a caption beside it.

## Canvas Index

- **Board frame.** Each board has a `boards` entry with `page`, `title`, `x`, `y`, `w`, `h`, `expand`, and an `order` entry. `h` equals the rendered page height: check the screenshot, and raise the board's `$preview` height to match.
- **Spacing.** Boards sit 80 px apart in a row and 120 px apart between rows. One `title1` note per page sits above its first row.
- **Edits made on claude.ai.** Keep every key and entry you don't change. The milestone sync merges these edits.
