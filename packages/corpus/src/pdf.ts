import data from "../books.json";

export type Passage = {
  page: number;
  heading: string;
  lines: string[];
  tags?: string[];
};
export type TocEntry = { title: string; page: number; level: number };
export type BookData = {
  title: string;
  pages: number;
  toc: TocEntry[];
  lang: "en" | "ru";
  source: string;
  passages: Passage[];
};
export const books = data.books as Record<string, BookData>;
export const filler = data.filler;
export const libraries = data.libraries as Record<
  string,
  Record<string, "owner" | "members">
>;

/** The lines drawn on a page: the heading first, then the passage text, or the filler page. */
export function pageLines(book: string, page: number): string[] {
  const passage = books[book]?.passages.find((item) => item.page === page);
  return passage ? [passage.heading, ...passage.lines] : filler;
}

/** The excerpt of a passage as the index stores it and the viewer's text layer shows it. */
export const passageText = (passage: Passage) =>
  passage.heading + ". " + passage.lines.join(" ");

const upper = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
const lower = "абвгдежзийклмнопрстуфхцчшщъыьэюя";
// Adobe glyph names of the Cyrillic letters: А..Е are afii10017..10022, Ё is 10023, Ж..Я follow.
const glyph = (index: number, base: number) =>
  "afii" + (base + index + (index >= 6 ? 1 : 0));

/**
 * Helvetica widths for codes 32 to 255: the standard metrics for ASCII and Arial-like widths for the
 * Cyrillic codes. With a descriptor and widths PDF.js spaces Cyrillic glyphs, which its built-in
 * Helvetica metrics lack, and lays out ASCII exactly as before.
 */
export const fontWidths =
  "/FirstChar 32 /LastChar 255 /Widths [278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 667 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 667 656 667 542 677 667 923 604 719 719 583 656 833 722 778 719 667 722 611 635 760 667 740 667 917 938 792 885 656 719 1010 722 556 573 531 365 583 556 669 458 559 559 438 583 688 552 556 542 556 500 458 500 823 500 573 521 802 823 625 719 521 510 750 542] /FontDescriptor << /Type /FontDescriptor /FontName /Helvetica /Flags 32 /FontBBox [-166 -225 1000 931] /ItalicAngle 0 /Ascent 718 /Descent -207 /CapHeight 718 /StemV 88 /MissingWidth 556 >>";

/** A cp1251 layout over WinAnsi, so Helvetica pages carry real Cyrillic text in their text layer. */
export const fontEncoding =
  "<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [168 /afii10023 184 /afii10071 192 " +
  [...upper].map((_, i) => "/" + glyph(i, 10017)).join(" ") +
  " " +
  [...lower].map((_, i) => "/" + glyph(i, 10065)).join(" ") +
  "] >>";

function code(char: string) {
  if (char === "Ё") return 0xa8;
  if (char === "ё") return 0xb8;
  const u = upper.indexOf(char);
  if (u >= 0) return 0xc0 + u;
  const l = lower.indexOf(char);
  if (l >= 0) return 0xe0 + l;
  const value = char.charCodeAt(0);
  if (value > 0x7e) throw new Error("No PDF code for " + char);
  return value;
}

/** A PDF string literal: ASCII as is, other codes as octal escapes. */
export function pdfString(text: string) {
  return (
    "(" +
    [...text]
      .map((char) => {
        if (char === "(" || char === ")" || char === "\\") return "\\" + char;
        const value = code(char);
        return value < 0x80 ? char : "\\" + value.toString(8).padStart(3, "0");
      })
      .join("") +
    ")"
  );
}

/** Build the original with a text layer: page text comes only from books.json. */
export function bookBytes(book: string, pages: number) {
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count " +
      pages +
      " /Kids [" +
      Array.from({ length: pages }, (_, i) => 4 + i * 2 + " 0 R").join(" ") +
      "] >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding " +
      fontEncoding +
      " " +
      fontWidths +
      " >>",
  ];
  for (let page = 1; page <= pages; page++) {
    const [heading, ...lines] = pageLines(book, page);
    const contents =
      "BT /F1 25 Tf 60 750 Td " +
      pdfString(heading) +
      " Tj /F1 14 Tf " +
      lines
        .map(
          (line, index) =>
            (index ? "0 -22" : "0 -42") + " Td " + pdfString(line) + " Tj",
        )
        .join(" ") +
      " ET BT /F1 11 Tf 295 42 Td (" +
      page +
      ") Tj ET";
    objects.push(
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents " +
        (3 + page * 2) +
        " 0 R >>",
      "<< /Length " +
        contents.length +
        " >>\nstream\n" +
        contents +
        "\nendstream",
    );
  }
  let file = "%PDF-1.4\n";
  const offsets = objects.map((body, index) => {
    const offset = file.length;
    file += index + 1 + " 0 obj\n" + body + "\nendobj\n";
    return offset;
  });
  const index = file.length;
  file +=
    "xref\n0 " +
    (objects.length + 1) +
    "\n0000000000 65535 f \n" +
    offsets
      .map((offset) => String(offset).padStart(10, "0") + " 00000 n \n")
      .join("") +
    "trailer\n<< /Size " +
    (objects.length + 1) +
    " /Root 1 0 R >>\nstartxref\n" +
    index +
    "\n%%EOF\n";
  return new TextEncoder().encode(file);
}
