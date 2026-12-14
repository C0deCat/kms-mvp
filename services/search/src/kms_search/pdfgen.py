"""PDF originals generated from books.json, the same way as packages/corpus/src/pdf.ts."""

from __future__ import annotations

from .corpus import Books

UPPER = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ"
LOWER = "абвгдежзийклмнопрстуфхцчшщъыьэюя"


def _glyph(index: int, base: int) -> str:
    return f"afii{base + index + (1 if index >= 6 else 0)}"


FONT_ENCODING = (
    "<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [168 /afii10023 184 /afii10071 192 "
    + " ".join("/" + _glyph(i, 10017) for i in range(len(UPPER)))
    + " "
    + " ".join("/" + _glyph(i, 10065) for i in range(len(LOWER)))
    + "] >>"
)


# Helvetica metrics for ASCII and Arial-like widths for Cyrillic, codes 32 to 255 (see pdf.ts).
FONT_WIDTHS = (
    "/FirstChar 32 /LastChar 255 /Widths [278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 667 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 556 667 656 667 542 677 667 923 604 719 719 583 656 833 722 778 719 667 722 611 635 760 667 740 667 917 938 792 885 656 719 1010 722 556 573 531 365 583 556 669 458 559 559 438 583 688 552 556 542 556 500 458 500 823 500 573 521 802 823 625 719 521 510 750 542] /FontDescriptor << /Type /FontDescriptor /FontName /Helvetica /Flags 32 /FontBBox [-166 -225 1000 931] /ItalicAngle 0 /Ascent 718 /Descent -207 /CapHeight 718 /StemV 88 /MissingWidth 556 >>"
)


def _code(char: str) -> int:
    if char == "Ё":
        return 0xA8
    if char == "ё":
        return 0xB8
    if char in UPPER:
        return 0xC0 + UPPER.index(char)
    if char in LOWER:
        return 0xE0 + LOWER.index(char)
    value = ord(char)
    if value > 0x7E:
        raise ValueError(f"No PDF code for {char!r}")
    return value


def pdf_string(text: str) -> str:
    out = []
    for char in text:
        if char in "()\\":
            out.append("\\" + char)
            continue
        value = _code(char)
        out.append(char if value < 0x80 else "\\" + format(value, "03o"))
    return "(" + "".join(out) + ")"


def book_bytes(books: Books, book: str) -> bytes:
    pages = books.book(book)["pages"]
    objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        f"<< /Type /Pages /Count {pages} /Kids ["
        + " ".join(f"{4 + i * 2} 0 R" for i in range(pages))
        + "] >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding " + FONT_ENCODING + " " + FONT_WIDTHS + " >>",
    ]
    for page in range(1, pages + 1):
        heading, *lines = books.page_lines(book, page)
        contents = (
            "BT /F1 25 Tf 60 750 Td "
            + pdf_string(heading)
            + " Tj /F1 14 Tf "
            + " ".join(
                ("0 -22" if index else "0 -42") + " Td " + pdf_string(line) + " Tj"
                for index, line in enumerate(lines)
            )
            + f" ET BT /F1 11 Tf 295 42 Td ({page}) Tj ET"
        )
        objects.append(
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "
            f"{3 + page * 2} 0 R >>"
        )
        objects.append(f"<< /Length {len(contents)} >>\nstream\n{contents}\nendstream")
    file = "%PDF-1.4\n"
    offsets = []
    for index, body in enumerate(objects):
        offsets.append(len(file))
        file += f"{index + 1} 0 obj\n{body}\nendobj\n"
    start = len(file)
    file += (
        f"xref\n0 {len(objects) + 1}\n0000000000 65535 f \n"
        + "".join(f"{offset:010d} 00000 n \n" for offset in offsets)
        + f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{start}\n%%EOF\n"
    )
    return file.encode("ascii")
