"""Agente de impresión de la barra (Raspberry Pi + impresora térmica de 58 mm por USB).

Pregunta al sitio si hay pedidos (polling), dibuja el ticket (ticket.py) y lo imprime por ESC/POS.
Lo que pasa queda en state/agent.log (o journalctl -u lattitude-impresora).
Ni la Pi ni el módem abren puertos: la Pi siempre es la que llama.

  python agent.py               corre para siempre (así lo arranca systemd)
  python agent.py --dry-run     no imprime: guarda cada ticket como PNG en out/
  python agent.py --sample      dibuja un ticket de ejemplo en out/sample.png y termina
  python agent.py --test-print  imprime "Hola áéíóú ñ" y un ticket de ejemplo

Configuración en .env (ver .env.example). El agente solo dibuja datos (nombre, bebidas, notas);
nunca ejecuta nada de lo que recibe.
"""
from __future__ import annotations

import argparse
import json
import logging
import logging.handlers
import os
import sys
import time
from pathlib import Path

import requests
from dotenv import load_dotenv

import ticket

HERE = Path(__file__).parent
STATE = HERE / "state"
OUT = HERE / "out"
VERSION = "1.0"

load_dotenv(HERE / ".env")
SITE = os.environ.get("SITE_URL", "https://lattitudecoffee.mx").rstrip("/")
TOKEN = os.environ.get("PRINTER_TOKEN", "")
PRINTER = os.environ.get("PRINTER", "usb:0x0000:0x0000")  # usb:VID:PID  ó  file:/dev/usb/lp0
POLL = max(2, int(os.environ.get("POLL_SECONDS", "4")))
FEED_LINES = int(os.environ.get("FEED_LINES", "4"))

log = logging.getLogger("impresora")


def setup_logging():
    STATE.mkdir(exist_ok=True)
    fmt = logging.Formatter("%(asctime)s %(levelname)s %(message)s")
    fh = logging.handlers.RotatingFileHandler(STATE / "agent.log", maxBytes=1_000_000, backupCount=3)
    fh.setFormatter(fmt)
    sh = logging.StreamHandler(sys.stdout)
    sh.setFormatter(fmt)
    log.addHandler(fh)
    log.addHandler(sh)
    log.setLevel(logging.INFO)


# ---------- impresora ----------

def open_printer():
    from escpos.printer import File, Usb

    kind, _, rest = PRINTER.partition(":")
    if kind == "usb":
        vid, pid = (int(x, 16) for x in rest.split(":"))
        return Usb(vid, pid, profile="default")
    if kind == "file":
        return File(rest)
    raise ValueError(f"PRINTER inválido: {PRINTER}")


def print_image(img):
    p = open_printer()
    try:
        p.image(img, impl="bitImageRaster", center=False)
        p.text("\n" * FEED_LINES)  # sin cortador: espacio para arrancar el papel
    finally:
        try:
            p.close()
        except Exception:
            pass


# ---------- sitio ----------

S = requests.Session()
S.headers.update({"Authorization": f"Bearer {TOKEN}", "User-Agent": f"lattitude-impresora/{VERSION}"})


def api(method: str, path: str, **kw):
    return S.request(method, f"{SITE}{path}", timeout=15, **kw)


# Resultados que no se pudieron avisar (sin WiFi): se reintentan antes de pedir más trabajo.
PENDING_RESULTS = STATE / "pending_results.json"
PRINTED = STATE / "printed_ids.json"  # últimos ids impresos: nunca se imprime dos veces el mismo


def _load(p: Path, default):
    try:
        return json.loads(p.read_text())
    except Exception:
        return default


def _save(p: Path, data):
    tmp = p.with_suffix(".tmp")
    tmp.write_text(json.dumps(data))
    tmp.replace(p)


def report(job_id: int, ok: bool, error: str = ""):
    pending = _load(PENDING_RESULTS, [])
    pending.append({"id": job_id, "ok": ok, "error": error[:200]})
    _save(PENDING_RESULTS, pending)
    flush_results()


def flush_results():
    pending = _load(PENDING_RESULTS, [])
    left = []
    for r in pending:
        try:
            res = api("POST", "/api/impresora/resultado", json=r)
            if res.status_code >= 500:
                left.append(r)
        except requests.RequestException:
            left.append(r)
    _save(PENDING_RESULTS, left)
    return not left


def handle(job: dict, dry_run: bool):
    job_id = int(job["id"])
    printed = _load(PRINTED, [])
    if job_id in printed:
        log.info("pedido %s ya estaba impreso; solo aviso", job_id)
        report(job_id, True)
        return
    img = ticket.render(job)
    try:
        if dry_run:
            OUT.mkdir(exist_ok=True)
            path = OUT / f"pedido-{job['day']}-{int(job['number']):03d}.png"
            img.save(path)
            log.info("dry-run: %s", path)
        else:
            print_image(img)
            log.info("impreso pedido %s (nº %s, %s)", job_id, job.get("number"), job.get("name"))
    except Exception as e:  # sin papel, desconectada, USB…
        log.error("falló pedido %s: %s", job_id, e)
        report(job_id, False, str(e))
        return
    _save(PRINTED, (printed + [job_id])[-500:])
    report(job_id, True)


def printer_ready(dry_run: bool) -> str:
    """'' si se puede imprimir; si no, el error (y no se toman pedidos)."""
    if dry_run:
        return ""
    try:
        open_printer().close()
        return ""
    except Exception as e:
        return str(e)[:200]


def run(dry_run: bool):
    if not TOKEN:
        sys.exit("Falta PRINTER_TOKEN en .env")
    log.info("agente %s · %s · cada %ss · %s", VERSION, SITE, POLL, "DRY-RUN" if dry_run else PRINTER)
    last_error = ""
    while True:
        try:
            if not flush_results():
                time.sleep(POLL)
                continue
            last_error = printer_ready(dry_run)
            if last_error:
                log.warning("impresora no disponible: %s", last_error)
                time.sleep(max(POLL, 15))
                continue
            res = api("GET", "/api/impresora/siguiente")
            if res.status_code == 204:
                time.sleep(POLL)
                continue
            if res.status_code == 401:
                log.error("PRINTER_TOKEN rechazado por el sitio")
                time.sleep(60)
                continue
            res.raise_for_status()
            handle(res.json(), dry_run)  # si hubo uno, se pregunta de nuevo enseguida
        except requests.RequestException as e:
            last_error = f"red: {e}"[:200]
            log.warning("sin conexión: %s", e)
            time.sleep(max(POLL, 10))
        except Exception as e:
            last_error = str(e)[:200]
            log.exception("error inesperado")
            time.sleep(POLL)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--sample", action="store_true")
    ap.add_argument("--test-print", action="store_true")
    a = ap.parse_args()
    setup_logging()
    if a.sample or a.test_print:
        job = dict(ticket.SAMPLE)
        svg_path = HERE / "sample-avatar.svg"
        if svg_path.exists():
            job["avatar_svg"] = svg_path.read_text()
        img = ticket.render(job)
        OUT.mkdir(exist_ok=True)
        img.save(OUT / "sample.png")
        log.info("ejemplo: %s (%sx%s)", OUT / "sample.png", *img.size)
        if a.test_print:
            p = open_printer()
            p.text("Hola Lattitude · áéíóú ñ ¿¡\n\n")
            p.close()
            print_image(img)
        return
    run(a.dry_run)


if __name__ == "__main__":
    main()
