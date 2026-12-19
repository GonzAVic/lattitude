"""Dibuja el ticket de un pedido como imagen de 1 bit, 384 px de ancho (= 48 mm a 203 dpi).

Estilo "pase de abordar" (ronda 3 de design-assets/ticket-58mm): Departure Mono en múltiplos
de 11 px para que cada letra caiga en puntos enteros, solo negro sobre blanco y el avatar
Open Peeps del cliente (llega ya armado como SVG en el trabajo).
"""
from __future__ import annotations

import io
import random
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W = 384          # ancho imprimible en puntos
PAD = 16         # margen lateral
INNER = W - 2 * PAD
FONT_PATH = Path(__file__).parent / "fonts" / "DepartureMono-Regular.otf"
MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"]

_fonts: dict[int, ImageFont.FreeTypeFont] = {}


def font(size: int) -> ImageFont.FreeTypeFont:
    if size not in _fonts:
        _fonts[size] = ImageFont.truetype(str(FONT_PATH), size)
    return _fonts[size]


def char_w(size: int) -> float:
    return font(size).getlength("M")


def fit(text: str, size: int, width: int = INNER) -> str:
    """Corta con … en vez de salirse del ticket."""
    n = int(width // char_w(size))
    return text if len(text) <= n else text[: max(0, n - 1)] + "…"


def wrap(text: str, size: int, width: int = INNER, max_lines: int = 3) -> list[str]:
    n = int(width // char_w(size))
    lines: list[str] = []
    for word in text.split():
        if lines and len(lines[-1]) + 1 + len(word) <= n:
            lines[-1] += " " + word
        else:
            lines.append(word[:n])
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        lines[-1] = fit(lines[-1] + " …", size, width)
    return lines


def avatar_image(svg: str, size: int) -> Image.Image:
    """SVG del avatar → imagen 1 bit de size×size (fondo blanco)."""
    import cairosvg  # importado aquí: solo hace falta si el trabajo trae avatar

    # DiceBear recorta el dibujo con un <mask> que cairo dibuja mal (solo sale medio pelo):
    # se quita; el dibujo ya cabe en su viewBox.
    svg = re.sub(r"<mask\b.*?</mask>", "", svg, flags=re.S)
    svg = re.sub(r'\smask="url\(#[^)]*\)"', "", svg)
    png = cairosvg.svg2png(bytestring=svg.encode("utf-8"), output_width=size, output_height=size)
    rgba = Image.open(io.BytesIO(png)).convert("RGBA")
    white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
    gray = Image.alpha_composite(white, rgba).convert("L")
    return gray.point(lambda v: 0 if v < 150 else 255, "1")


def first_name_code(name: str) -> str:
    letters = "".join(ch for ch in name.upper() if ch.isalpha())
    return (letters[:3] or "TU").ljust(3, "X")


class Canvas:
    """Lienzo alto que se recorta al final; y avanza hacia abajo."""

    def __init__(self, height: int = 2400):
        self.img = Image.new("1", (W, height), 1)
        self.d = ImageDraw.Draw(self.img)
        self.y = 22

    def text(self, s: str, size: int, x: int = PAD, align: str = "left", width: int = INNER, y: int | None = None):
        y = self.y if y is None else y
        s = s.upper()
        if align != "left":
            w = self.d.textlength(s, font=font(size))
            x = x + (width - w) // 2 if align == "center" else x + width - w
        self.d.text((x, y), s, font=font(size), fill=0)

    def line(self, s: str, size: int, gap_after: int = 0, **kw):
        self.text(s, size, **kw)
        self.y += size + gap_after

    def dashed(self, gap_after: int = 11):
        for x in range(PAD, W - PAD, 12):
            self.d.rectangle([x, self.y, x + 6, self.y + 1], fill=0)
        self.y += 2 + gap_after

    def rule(self, gap_after: int = 11):
        self.d.rectangle([PAD, self.y, W - PAD - 1, self.y + 1], fill=0)
        self.y += 2 + gap_after

    def space(self, n: int):
        self.y += n

    def done(self, bottom: int = 22) -> Image.Image:
        return self.img.crop((0, 0, W, self.y + bottom))


def dots_block(d: ImageDraw.ImageDraw, x: int, y: int, seed: str, cols: int = 22, rows: int = 11, px: int = 4):
    rnd = random.Random(seed)
    for r in range(rows):
        for c in range(cols):
            if rnd.random() < 0.5:
                d.rectangle([x + c * px, y + r * px, x + c * px + px - 1, y + r * px + px - 1], fill=0)


def barcode(c: Canvas, seed: str, h: int = 44):
    rnd = random.Random(seed)
    x = PAD
    while True:
        bw, gap = rnd.choice([2, 4, 6]), rnd.choice([2, 4, 6])
        if x + bw > W - PAD:
            break
        c.d.rectangle([x, c.y, x + bw - 1, c.y + h - 1], fill=0)
        x += bw + gap
    c.y += h


def render(job: dict) -> Image.Image:
    """job = lo que devuelve GET /api/impresora/siguiente."""
    c = Canvas()
    number = int(job.get("number", 0))
    vuelo = f"LAT{number:03d}"
    name = str(job.get("name", "")).strip() or "Pasajero"
    first, *rest = name.split()
    short = f"{first} {rest[-1][0]}." if rest else first
    day = str(job.get("day", ""))  # YYYY-MM-DD
    fecha = f"{int(day[8:10])} {MESES[int(day[5:7]) - 1]}" if len(day) == 10 else ""

    # Talón
    c.line("No exponer al calor ni al sol directo", 11, gap_after=11, align="center")
    c.dashed(gap_after=22)

    # Marca + bloque de puntos
    top = c.y
    c.d.rectangle([PAD, top, PAD + 9, top + 44 - 1], fill=0)
    c.text("Lattitude Coffee", 22, x=PAD + 21, y=top)
    c.text("Pase de abordar", 22, x=PAD + 21, y=top + 22)
    dots_block(c.d, W - PAD - 88, top, vuelo)
    c.y = top + 44 + 22

    # Número de pedido (lo que se llama en barra) + avatar
    top = c.y
    box = 132
    c.text("Pedido", 11, y=top)
    c.text(f"Nº {number}", 66, y=top + 18)
    c.text("Pasajero", 11, y=top + 96)
    c.text(fit(short, 33, INNER - box - 11), 33, y=top + 110)
    ax = W - PAD - box
    c.d.rectangle([ax, top, ax + box - 1, top + box - 1], outline=0, width=2)
    svg = job.get("avatar_svg")
    if svg:
        try:
            av = avatar_image(svg, box - 8)
            c.img.paste(av, (ax + 4, top + 4))
        except Exception:  # sin cairo o SVG raro: el ticket sale igual, sin cara
            pass
    c.y = top + box + 22

    # Ruta
    top = c.y
    c.text("Origen", 11, y=top)
    c.text("Destino", 11, y=top, align="right")
    c.text(first_name_code(first), 66, y=top + 14)
    c.text("LAT", 66, y=top + 14, align="right")
    ay, ax0 = top + 44, W // 2 - 14  # ▶▶ dibujadas: Departure Mono no trae ese signo
    for dx in (0, 14):
        c.d.polygon([(ax0 + dx, ay), (ax0 + dx + 12, ay + 8), (ax0 + dx, ay + 16)], fill=0)
    c.y = top + 14 + 66 + 6
    c.text("Donde estabas", 11)
    c.text("Paraíso Maya", 11, align="right")
    c.y += 11 + 22

    # Datos
    half = INNER // 2
    for (k1, v1), (k2, v2) in [(("Vuelo", vuelo), ("Abordaje", str(job.get("time", "")))), (("Asiento", "Barra"), ("Fecha", fecha))]:
        top = c.y
        c.text(k1, 11, y=top)
        c.text(k2, 11, x=PAD + half, y=top)
        c.text(v1, 33, y=top + 14)
        c.text(v2, 33, x=PAD + half, y=top + 14)
        c.y = top + 14 + 33 + 22

    # Lo que pidió
    c.line("A bordo", 11, gap_after=11)
    for it in job.get("items", [])[:12]:
        lines = wrap(f"{int(it.get('n', 1))} x {it.get('name', '')}", 22, max_lines=2)
        for i, ln in enumerate(lines):
            c.line(("    " if i else "") + ln, 22, gap_after=8 if i == len(lines) - 1 else 2)
    notes = str(job.get("notes", "")).strip()
    if notes:
        c.space(11)
        c.line("Notas", 11, gap_after=8)
        for ln in wrap(notes, 22, max_lines=4):
            c.line(ln, 22, gap_after=4)
    c.space(22)

    # Primera clase + código de barras
    stars = int(INNER // char_w(22))
    c.line("*" * stars, 22)
    label = "  PRIMERA CLASE  "
    side = (stars - len(label)) // 2
    c.line("*" * side + label + "*" * (stars - side - len(label)), 22)
    c.line("*" * stars, 22, gap_after=22)
    barcode(c, vuelo)
    c.space(11)
    c.text(vuelo, 11)
    c.text("@lattitudecoffee", 11, align="right")
    c.y += 11
    return c.done()


SAMPLE = {
    "id": 0,
    "number": 12,
    "day": "2026-12-18",
    "time": "09:42",
    "name": "Ana Pérez",
    "items": [{"name": "Dirty horchata", "n": 1}, {"name": "Grilled cheese sandwich", "n": 1}],
    "notes": "Leche de avena, menos hielo",
    "avatar_svg": None,
}
