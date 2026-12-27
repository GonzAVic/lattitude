"""Dibuja el ticket de un pedido como imagen de 1 bit, 384 px de ancho (= 48 mm a 203 dpi).

Diseño "Boarding pass R5b" (design-assets/ticket-58mm/r5b/ticket.html), en inglés tal cual. Se respetan sus
medidas en px CSS (1 px CSS = 1 punto de la impresora): se dibuja a 3× en escala de grises con las mismas
fuentes (Antonio, Archivo, JetBrains Mono) y al final se reduce a 384 px y se pasa a blanco y negro.

Agregado al diseño: CARRY-ON (lo que se pidió y la nota), entre GATE/SEAT/BOARDING y "You've officially
arrived.", con las mismas etiquetas y fuente: es lo que el barista necesita para preparar.

Los sellos de pasaporte salen de stamps/ (generados desde el HTML por design-assets/ticket-58mm/r5b/stamps.mjs):
vienen sin fecha y aquí se escribe la del pedido, y se giran al azar como en el diseño.
"""
from __future__ import annotations

import io
import json
import random
import re
import unicodedata
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
FONTS = HERE / "fonts"
STAMPS = HERE / "stamps"

S = 3            # se dibuja a 3× y se reduce al final
W = 384          # ancho del ticket en puntos (= px CSS)
PADX, PADY = 20, 28
INNER = W - 2 * PADX   # 344
GAP = 18
THRESHOLD = 140  # gris → negro por debajo de esto

MONTHS = {
    "en": ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
    "es": ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
    "pt": ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"],
    "nl": ["JAN", "FEB", "MRT", "APR", "MEI", "JUN", "JUL", "AUG", "SEP", "OKT", "NOV", "DEC"],
}

# Sellos de entrada: uno por país (stamps/stamps.json, generado de STAMPS en ticket.html con stamps.mjs).
# Cada sello trae la forma, la palabra de entrada y el país en su idioma; aquí se escriben la fecha y
# "CIUDAD · CÓDIGO" del destino. Un país sin sello propio usa entry_stamp() (genérico, con su ciudad).
STAMP_META = json.loads((STAMPS / "stamps.json").read_text())
STAMP_BY_COUNTRY = {st["country"]: i for i, st in enumerate(STAMP_META["stamps"])}

# ---------- fuentes ----------

_FILES = {"mono": "JetBrainsMono-VF.ttf", "antonio": "Antonio-VF.ttf", "archivo": "Archivo-VF.ttf"}
_cache: dict[tuple, ImageFont.FreeTypeFont] = {}


def font(family: str, weight: int, size: float) -> ImageFont.FreeTypeFont:
    """Fuente a 3×. size en px CSS."""
    key = (family, weight, size)
    if key not in _cache:
        f = ImageFont.truetype(str(FONTS / _FILES[family]), round(size * S))
        f.set_variation_by_axes([weight, 100] if family == "archivo" else [weight])
        _cache[key] = f
    return _cache[key]


def normal_lh(size: float) -> float:
    """line-height: normal de JetBrains Mono (ascender 1.02 + descender .30 em). El navegador redondea
    cada uno por separado: 15 px → 15 + 5 = 20, no 19.8."""
    return round(size * 1.02) + round(size * 0.30)


class Draw:
    """Coordenadas en px CSS; dibuja a 3×."""

    def __init__(self, height: int = 1600):
        self.img = Image.new("L", (W * S, height * S), 255)
        self.d = ImageDraw.Draw(self.img)

    def width(self, text: str, f: ImageFont.FreeTypeFont, spacing: float = 0) -> float:
        """Ancho en px CSS, con letter-spacing tras cada letra (como el navegador)."""
        return (f.getlength(text) + len(text) * spacing * S) / S

    def text(self, x: float, top: float, text: str, f: ImageFont.FreeTypeFont, lh: float, spacing: float = 0, align: str = "left", fill: int = 0):
        """Una línea dentro de su caja de line-height (top = arriba de la caja), alineada a x."""
        if align != "left":
            w = self.width(text, f, spacing)
            x = x - w if align == "right" else x - w / 2
        asc, desc = f.getmetrics()
        base = top * S + (lh * S - (asc + desc)) / 2 + asc
        if not spacing:
            self.d.text((x * S, base), text, font=f, fill=fill, anchor="ls")
            return
        for i, ch in enumerate(text):  # letra por letra, conservando el kerning
            self.d.text((x * S + f.getlength(text[:i]) + i * spacing * S, base), ch, font=f, fill=fill, anchor="ls")

    def rect(self, x0: float, y0: float, x1: float, y1: float, fill: int = 0):
        self.d.rectangle([round(x0 * S), round(y0 * S), round(x1 * S) - 1, round(y1 * S) - 1], fill=fill)

    def hline(self, y: float, h: float, x0: float = PADX, x1: float = W - PADX):
        self.rect(x0, y, x1, y + h)


# ---------- piezas ----------

def avatar_gray(svg: str, size_px: int) -> Image.Image:
    """SVG del avatar → escala de grises cuadrada de size_px (fondo blanco)."""
    import cairosvg  # solo hace falta si el trabajo trae avatar

    # DiceBear recorta el dibujo con un <mask> que cairo dibuja mal (solo sale medio pelo): se quita.
    svg = re.sub(r"<mask\b.*?</mask>", "", svg, flags=re.S)
    svg = re.sub(r'\smask="url\(#[^)]*\)"', "", svg)
    png = cairosvg.svg2png(bytestring=svg.encode("utf-8"), output_width=size_px, output_height=size_px)
    rgba = Image.open(io.BytesIO(png)).convert("RGBA")
    white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
    return Image.alpha_composite(white, rgba).convert("L")


def paste_rotated(base: Image.Image, img: Image.Image, mask: Image.Image, cx: float, cy: float, css_deg: float):
    """Pega img girada (grados CSS: positivo = horario) con su centro en (cx, cy) px CSS."""
    img = img.rotate(-css_deg, resample=Image.BICUBIC, expand=True, fillcolor=255)
    mask = mask.rotate(-css_deg, resample=Image.BICUBIC, expand=True, fillcolor=0)
    base.paste(img, (round(cx * S - img.width / 2), round(cy * S - img.height / 2)), mask)


def ascii_letters(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", s) if c.isascii() and c.isalpha())


def wrap(text: str, f: ImageFont.FreeTypeFont, width: float, spacing: float = 0) -> list[str]:
    lines: list[str] = []
    for word in text.split():
        if lines and (f.getlength(lines[-1] + " " + word) + (len(lines[-1]) + 1 + len(word)) * spacing * S) / S <= width:
            lines[-1] += " " + word
        else:
            lines.append(word)
    return lines


def fit(text: str, f: ImageFont.FreeTypeFont, width: float) -> str:
    """Corta con … en vez de salirse."""
    if f.getlength(text) / S <= width:
        return text
    while text and f.getlength(text + "…") / S > width:
        text = text[:-1]
    return text.rstrip() + "…"


def stamp_date(fmt: str, lang: str | None, y: int, m: int, d: int) -> str:
    mon = MONTHS[lang or "en"][m - 1]
    return (fmt.replace("YYYY", f"{y:04d}").replace("YY", f"{y % 100:02d}")
               .replace("MON", mon).replace("MM", f"{m:02d}").replace("DD", f"{d:02d}"))


def _text_w(slot: dict, text: str) -> float:
    """Ancho de `text` al tamaño original del hueco (con su espaciado)."""
    f = ImageFont.truetype(str(FONTS / _FILES["mono"]), round(slot["size"]))
    f.set_variation_by_axes([slot["weight"]])
    return sum(f.getlength(ch) for ch in text) + slot["ls"] * max(0, len(text) - 1)


def _slot_text(dd: ImageDraw.ImageDraw, slot: dict, text: str):
    """Escribe `text` centrado en el hueco del sello (mono, con su espaciado); si no cabe, más chico."""
    size, ls = slot["size"], slot["ls"]
    while True:
        f = ImageFont.truetype(str(FONTS / _FILES["mono"]), round(size))
        f.set_variation_by_axes([slot["weight"]])
        sp = ls * size / slot["size"]
        widths = [f.getlength(ch) for ch in text]
        total = sum(widths) + sp * max(0, len(text) - 1)
        if total <= slot["maxw"] or size <= slot["size"] * 0.6:
            break
        size -= 1.5
    asc, desc = f.getmetrics()
    lh = size * 1.15
    base = slot["cy"] - lh / 2 + (lh - (asc + desc)) / 2 + asc
    x = slot["cx"] - total / 2
    for ch, w in zip(text, widths):
        dd.text((x, base), ch, font=f, fill=0, anchor="ls")
        x += w + sp


def stamp_image(y: int, m: int, d: int, rng: random.Random, index: int | None = None, city: str | None = None):
    """El sello de un país con la fecha y "CIUDAD · CÓDIGO". Devuelve (imagen, máscara) a 3×, sin girar."""
    if STAMP_META["scale"] != S:
        raise ValueError("stamps.json se generó a otra escala")
    st = STAMP_META["stamps"][rng.randrange(len(STAMP_META["stamps"])) if index is None else index]
    img = Image.open(STAMPS / st["file"]).convert("L")
    dd = ImageDraw.Draw(img)
    _slot_text(dd, st["date"], stamp_date(st["fmt"], st["lang"], y, m, d))
    # "CIUDAD · CÓDIGO"; si así quedaría muy chico para el papel térmico, solo la ciudad (el código ya va grande arriba)
    text = (city or st["local"]).upper()
    if " · " in text and _text_w(st["city"], text) > st["city"]["maxw"] / 0.85:
        text = text.split(" · ")[0]
    _slot_text(dd, st["city"], text)
    mask = Image.new("L", img.size, 0)
    if st["shape"] in ("rect", "rrect"):
        r = 0 if st["shape"] == "rect" else 16 * S
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius=r, fill=255)
    else:  # el fondo blanco del sello solo cubre su círculo u óvalo
        ImageDraw.Draw(mask).ellipse([0, 0, img.width - 1, img.height - 1], fill=255)
    return img, mask


def entry_stamp(dest: dict, y: int, m: int, d: int):
    """Sello de entrada para destinos sin diseño propio: doble aro, ENTRY, fecha, código, ciudad y país.
    Mismo tamaño que los sellos redondos (124 px). Devuelve (imagen, máscara) a 3×, sin girar."""
    D = 124
    img = Image.new("L", (D * S, D * S), 255)
    dr = ImageDraw.Draw(img)
    dr.ellipse([1 * S, 1 * S, (D - 1) * S, (D - 1) * S], outline=0, width=3 * S)
    dr.ellipse([8 * S, 8 * S, (D - 8) * S, (D - 8) * S], outline=0, width=round(1.5 * S))

    def line(text: str, fam: str, w: int, size: float, cy: float, max_w: float):
        while size > 6 and font(fam, w, size).getlength(text) / S > max_w:
            size -= 0.5
        dr.text((D / 2 * S, cy * S), text, font=font(fam, w, size), fill=0, anchor="mm")

    line("ENTRY", "mono", 800, 12, 26, 70)
    line(f"{d:02d} {MONTHS['en'][m - 1]} {y % 100:02d}", "mono", 800, 15, 44, 84)
    line(dest["code"], "archivo", 900, 26, 66, 84)
    plain = lambda t: unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode().upper()  # noqa: E731
    line(plain(dest["city"]), "mono", 700, 10, 86, 82)
    line(plain(dest["country"]), "mono", 400, 8, 99, 66)
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).ellipse([0, 0, img.width - 1, img.height - 1], fill=255)
    return img, mask


def haversine_km(a: dict, b: dict) -> float:
    """Distancia de círculo máximo entre dos aeropuertos ({lat, lon}), en km."""
    import math
    r = math.radians
    h = math.sin(r(b["lat"] - a["lat"]) / 2) ** 2 + math.cos(r(a["lat"])) * math.cos(r(b["lat"])) * math.sin(r(b["lon"] - a["lon"]) / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


# ---------- ticket ----------

def carry_on(c: "Draw", y: float, items: list, notes: str) -> float:
    """CARRY-ON: cantidad y producto (18px regular) y la nota (15px regular). Devuelve la nueva y."""
    mono = lambda w, s: font("mono", w, s)  # noqa: E731
    if items:
        c.text(PADX, y, "CARRY-ON", mono(400, 11), normal_lh(11))
        y += normal_lh(11)
        f_item, lh_item = mono(400, 18), normal_lh(18)
        qty_w = max(c.width(f"{int(i['n'])} ×", f_item) for i in items) + 9
        f_mod, lh_mod = mono(700, 13), normal_lh(13)
        for it in items:
            c.text(PADX, y, f"{int(it['n'])} ×", f_item, lh_item)
            for line in wrap(str(it["name"]).upper(), f_item, INNER - qty_w):
                c.text(PADX + qty_w, y, line, f_item, lh_item)
                y += lh_item
            # Opciones (2026-12-27): "FRÍO · LECHE AVENA · +SHOT EXTRA", debajo del producto, para el barista
            mods = [str(m) for m in (it.get("mods") or []) if m]
            if mods:
                for line in wrap(" · ".join(mods).upper(), f_mod, INNER - qty_w):
                    c.text(PADX + qty_w, y, line, f_mod, lh_mod)
                    y += lh_mod
                y += 4
    if notes:
        if items:
            y += 10
        c.text(PADX, y, "NOTES", mono(400, 11), normal_lh(11))
        y += normal_lh(11)
        for line in wrap(notes.upper(), mono(400, 15), INNER):
            c.text(PADX, y, line, mono(400, 15), normal_lh(15))
            y += normal_lh(15)
    return y + GAP


def render(job: dict, rng: random.Random | None = None, stamp_index: int | None = None, stamp_rotation: float | None = None) -> Image.Image:
    """job = lo que devuelve GET /api/impresora/siguiente."""
    rng = rng or random.Random()
    c = Draw()
    number = int(job.get("number", 0))
    name = " ".join(str(job.get("name", "")).split()) or "Passenger"
    first, *rest = name.split()
    day = str(job.get("day", ""))
    yy, mm, dd = (int(day[:4]), int(day[5:7]), int(day[8:10])) if len(day) == 10 else (2026, 1, 1)
    items = [i for i in job.get("items", []) if i.get("n")]
    pieces = sum(int(i["n"]) for i in items)
    first_ascii = ascii_letters(first).upper()
    # Vuelo: de origin a dest (aeropuertos de /api/impresora/siguiente). Sin vuelo (pedidos de antes):
    # de LAT a las 3 letras del nombre, como antes.
    origin, dest = job.get("origin") or {}, job.get("dest") or {}
    flight = bool(origin.get("code") and dest.get("code"))
    if stamp_index is None and flight:
        stamp_index = STAMP_BY_COUNTRY.get(dest.get("country", ""))

    T = {
        "number": f"Nº {number:03d}",
        "passenger": (f"{first} {rest[-1][0]}." if rest else first).upper(),
        "flight": f"LTD {number:03d}",
        "date": f"{MONTHS['en'][mm - 1]} {dd:02d} {yy}",
        "class": "FIRST",
        "boarded": f"{mm:02d}·{dd:02d}·{yy % 100:02d}",
        "from": origin["code"] if flight else "LAT",
        "fromNote": origin.get("city", "") if flight else "Where you were",
        "to": dest["code"] if flight else (first_ascii[:3] or "YOU"),
        "toNote": dest.get("city", "") if flight else "21°01'N 89°34'W",
        "seat": f"{pieces:02d}", "boarding": str(job.get("time", "")),
    }
    mrz1 = f"M1{first_ascii[:7]}<{ascii_letters(rest[-1])[:1].upper() if rest else ''}<<<{T['from']}<{T['to']}<<{mm:02d}{dd:02d}"
    mrz = [mrz1[:30].ljust(30, "<")]  # una línea: textura de pasaporte (v2)

    mono = lambda w, s: font("mono", w, s)  # noqa: E731
    y = PADY

    # v2 (2026-12-26): sin logo (la marca va en el pie). El número del pedido solo en esta barra.
    # Barra: borde 3 arriba, 1 abajo, padding 6, 12px 700 con letter-spacing .18em
    c.hline(y, 3)
    lh = normal_lh(12)
    c.text(PADX, y + 3 + 6, "BOARDING PASS", mono(700, 12), lh, spacing=2.16)
    c.text(W - PADX, y + 3 + 6, T["number"], mono(700, 12), lh, spacing=2.16, align="right")
    y += 3 + 6 + lh + 6
    c.hline(y, 1)
    y += 1 + GAP

    # Foto (150×180 + borde 2) e info
    top = y
    c.rect(PADX, y, PADX + 154, y + 184)
    c.rect(PADX + 2, y + 2, PADX + 152, y + 182, fill=255)
    if job.get("avatar_svg"):
        av = avatar_gray(job["avatar_svg"], 178 * S)  # cover 150×178, arriba al centro
        crop = av.crop((14 * S, 0, (14 + 150) * S, 178 * S))
        c.img.paste(crop, (round((PADX + 2) * S), round((y + 2 + 2) * S)))
    ix, iw = PADX + 154 + 14, INNER - 154 - 14
    # Junto a la foto (v2): PASSENGER y dos filas de dato | dato, todos del mismo tamaño (mono 400 18, regular);
    # centrado en el alto de la foto. SEAT = fila del número del pedido + A (ventana); FLIGHT TIME = duración
    # estimada del vuelo (distancia a 830 km/h + 30 min de despegue y aterrizaje).
    half = (iw - 8) / 2
    vf, vlh = mono(400, 18), normal_lh(18)  # valores en regular (2026-12-26)
    if flight:
        mins = round((haversine_km(origin, dest) / 830 + 0.5) * 60 / 5) * 5
        ftime = f"{mins // 60}H {mins % 60:02d}M"
    else:
        ftime = "—"
    rows = [[("PASSENGER", T["passenger"])],
            [("ITEMS", T["seat"]), ("BOARDING", T["boarding"])],
            [("SEAT", f"{number % 40 or 40:02d}A"), ("FLIGHT TIME", ftime)]]
    gap = 12
    stack_h = len(rows) * (normal_lh(11) + vlh) + (len(rows) - 1) * gap
    fy = y + (184 - stack_h) / 2
    for row in rows:
        for k, (label, value) in enumerate(row):
            x, cw = (ix + k * (half + 8), half) if len(row) > 1 else (ix, iw)
            c.text(x, fy, label, mono(400, 11), normal_lh(11))
            c.text(x, fy + normal_lh(11), fit(value, vf, cw), vf, vlh)
        fy += normal_lh(11) + vlh + gap
    # BOARDED: caja girada -12° sobre la foto (left 34, top 146)
    bf, blh, bsp = mono(800, 13), 13 * 1.2, 1.3
    lines = ["BOARDED", T["boarded"]]
    bw = max(c.width(t, bf, bsp) for t in lines) + 16 + 6
    bh = 2 * blh + 6 + 6
    box = Draw(height=int(bh) + 2)
    box.img = box.img.crop((0, 0, round(bw * S), round(bh * S)))
    box.d = ImageDraw.Draw(box.img)
    box.rect(0, 0, bw, bh)
    box.rect(3, 3, bw - 3, bh - 3, fill=255)
    for k, t in enumerate(lines):
        box.text(bw / 2, 3 + 3 + k * blh, t, bf, blh, spacing=bsp, align="center")
    paste_rotated(c.img, box.img, Image.new("L", box.img.size, 255), PADX + 34 + bw / 2, top + 146 + bh / 2, -12)
    y += 184 + GAP

    # Ruta FROM → TO
    c.hline(y, 2)
    y += 1 + 12
    big = font("archivo", 900, 48)
    for x, align, label, code, note in [(PADX, "left", "FROM", T["from"], T["fromNote"]),
                                        (W - PADX, "right", "TO", T["to"], T["toNote"])]:
        c.text(x, y, label, mono(400, 11), normal_lh(11), align=align)
        c.text(x, y + normal_lh(11), code, big, 48 * 0.95, align=align)
        c.text(x, y + normal_lh(11) + 48 * 0.95, note, mono(400, 12), normal_lh(12), align=align)
    route_h = normal_lh(11) + 48 * 0.95 + normal_lh(12)
    left_w = max(c.width(T["from"], big), c.width("FROM", mono(400, 11)), c.width(T["fromNote"], mono(400, 12)))
    right_w = max(c.width(T["to"], big), c.width("TO", mono(400, 11)), c.width(T["toNote"], mono(400, 12)))
    ax = PADX + left_w + (INNER - left_w - right_w - 48) / 2   # space-between: flecha al centro del hueco
    ay = y + route_h - 26 - 22
    for (x0, y0), (x1, y1) in [((3, 11), (43, 11)), ((34, 3), (43, 11)), ((43, 11), (34, 19))]:
        c.d.line([((ax + x0) * S, (ay + y0) * S), ((ax + x1) * S, (ay + y1) * S)], fill=0, width=3 * S, joint="curve")
        for px, py in [(x0, y0), (x1, y1)]:  # puntas redondas
            r = 1.5 * S
            c.d.ellipse([(ax + px) * S - r, (ay + py) * S - r, (ax + px) * S + r, (ay + py) * S + r], fill=0)
    y += route_h + GAP

    c.hline(y, 2)
    y += 2 + GAP

    # Llegada (v2): la frase corta y WELCOME TO + PAÍS grande; a la derecha el sello del país con la ciudad
    colw = INNER - 144 - 10
    h1 = font("archivo", 900, 26)
    h1_lines = wrap("You've officially arrived.", h1, colw, spacing=-0.3)
    block = []  # (texto, fuente, alto de línea, espaciado)
    block += [(t, h1, 26 * 1.02, -0.3) for t in h1_lines]
    if flight:
        country = dest["country"].upper()
        size = 26
        while size > 14 and font("archivo", 900, size).getlength(country) / S > colw:
            size -= 1
        cf = font("archivo", 900, size)
        c_lines = [country] if cf.getlength(country) / S <= colw else wrap(country, cf, colw)
        block += [None, ("WELCOME TO", mono(400, 11), normal_lh(11), 1.1)]
        block += [(t, cf, size * 1.02, 0) for t in c_lines]
    block_h = sum(10 if b is None else b[2] for b in block)
    row_h = max(128, block_h)
    by = y + (row_h - block_h) / 2
    for b in block:
        if b is None:
            by += 10
            continue
        t, f, lh, sp = b
        c.text(PADX, by, t, f, lh, spacing=sp)
        by += lh
    if flight and stamp_index is None:
        simg, smask = entry_stamp(dest, yy, mm, dd)
    else:
        port = f"{dest['city']} · {dest['code']}" if flight else None
        simg, smask = stamp_image(yy, mm, dd, rng, stamp_index, port)
    rot = round(rng.random() * 24 - 12) if stamp_rotation is None else stamp_rotation
    paste_rotated(c.img, simg, smask, W - PADX - 72, y + row_h / 2, rot)
    y += row_h + GAP

    # CARRY-ON (agregado): lo que se pidió y la nota, para el barista
    notes = " ".join(str(job.get("notes") or "").split())
    if items or notes:
        c.hline(y, 2)
        y += 2 + 12
        y = carry_on(c, y, items, notes)

    # MRZ: borde 2 punteado, 16px 700, letter-spacing .04em, line-height 1.5
    for x in range(PADX, W - PADX, 12):  # trazos de 6 con huecos de 6 (como el navegador a 2 px)
        c.rect(x, y, min(x + 6, W - PADX), y + 2)
    y += 2 + 12
    for line in mrz:
        c.text(PADX, y, line, mono(400, 16), 24, spacing=0.64)
        y += 24
    y += GAP

    # Pie
    c.text(PADX, y, "21°01'N 89°34'W", mono(400, 12), normal_lh(12))
    c.text(W - PADX, y, "@LATTITUDECOFFEE", mono(700, 12), normal_lh(12), align="right")
    y += normal_lh(12) + PADY

    out = c.img.crop((0, 0, W * S, round(y * S))).resize((W, round(y)), Image.LANCZOS)
    return out.point(lambda v: 0 if v < THRESHOLD else 255, "1")


SAMPLE = {
    "id": 0,
    "number": 12,
    "day": "2026-12-18",
    "time": "09:42",
    "name": "Ana Pérez",
    "items": [{"name": "Dirty horchata", "n": 1}, {"name": "Latte", "n": 2}, {"name": "Grilled cheese sandwich", "n": 1}],
    "notes": "Leche de avena, menos hielo",
    "origin": {"code": "MID", "city": "Mérida", "country": "México", "lat": 20.94, "lon": -89.66},
    "dest": {"code": "LIS", "city": "Lisboa", "country": "Portugal", "lat": 38.77, "lon": -9.13},
    "avatar_svg": None,
}
