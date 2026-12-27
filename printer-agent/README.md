# Impresora de barra (Raspberry Pi)

El cliente pide en `/pedir/` con su tarjeta de lealtad → el pedido se guarda en D1 (`orders`) →
este agente, en una Raspberry Pi con una impresora térmica de 58 mm por USB, pregunta cada
pocos segundos si hay pedidos, dibuja el ticket con el avatar del cliente y lo imprime.
La Pi siempre llama al sitio; no hay que abrir puertos en el módem.

```
celular ──POST /api/pedidos──▶ Cloudflare (D1: orders) ◀──GET /api/impresora/siguiente── Pi ──USB──▶ impresora
                                                        ──POST /api/impresora/resultado──
```

## Archivos

- `agent.py` — el ciclo: pedir trabajo, imprimir, avisar resultado.
- `ticket.py` — dibuja el ticket "Boarding pass R5b" (384 px = 48 mm a 203 dpi, 1 bit), en inglés, igual a
  `design-assets/ticket-58mm/r5b/ticket.html` más CARRY-ON (productos y nota) para el barista.
- `fonts/` — Antonio, Archivo y JetBrains Mono (SIL OFL, ver `fonts/OFL-*.txt`).
- `stamps/` — los sellos de entrada, **uno por país** (36), sin fecha ni ciudad: `stamps.json` dice dónde van y el
  agente escribe la fecha y "CIUDAD · CÓDIGO" del destino. Un país sin sello usa el genérico (`entry_stamp`, con
  su código y ciudad). Para agregar un país: una línea en `STAMPS` de `design-assets/ticket-58mm/r5b/ticket.html`
  (`country` igual que en `src/lib/aeropuertos.ts`) y regenerar:
  `PLAYWRIGHT=<ruta a playwright> [CHROMIUM_PATH=<chrome>] node design-assets/ticket-58mm/r5b/stamps.mjs`.
- `lattitude-impresora.service` — systemd, arranca solo al encender.
- `.env.example` — configuración (copiar a `.env`).

## Instalar (rápido)

1. Raspberry Pi Imager → Raspberry Pi OS Lite (64-bit), con hostname `barra`, usuario `barra`, el WiFi de la cafetería, zona horaria `America/Merida` y SSH activado.
2. Pi encendida con la impresora conectada por USB. Desde la Mac, en la raíz del repo: `./printer-agent/subir.sh`
   (usa `printer-agent/.env.produccion`, que no se sube a git: tiene el `PRINTER_TOKEN` de producción).
3. `ssh barra@barra.local` y `./printer-agent/instalar.sh` — encuentra la impresora, imprime una prueba y deja el servicio corriendo.

Para actualizar el código después: solo `./printer-agent/subir.sh` (reinicia el servicio solo).

## Preparar la Pi a mano (lo mismo que hacen los scripts)

1. Raspberry Pi Imager: hostname `barra`, usuario `barra`, WiFi, zona horaria `America/Merida`, SSH activado.
2. `ssh barra@barra.local`, luego:
   ```
   sudo apt update && sudo apt install -y python3-venv libusb-1.0-0 libcairo2 git
   ```
3. Copiar esta carpeta a `/home/barra/printer-agent` y crear el entorno:
   ```
   cd ~/printer-agent && python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
   cp .env.example .env && nano .env   # PRINTER_TOKEN y PRINTER
   ```
4. Conectar la impresora por USB y buscarla: `lsusb` → anotar `ID xxxx:yyyy` y ponerlo en `.env` como `PRINTER=usb:0xxxxx:0xyyyy`.
   **Si no aparece en `lsusb`, el USB de la impresora solo carga batería** y hay que usar otra impresora.
5. Permiso de USB sin sudo:
   ```
   echo 'SUBSYSTEM=="usb", ATTRS{idVendor}=="xxxx", ATTRS{idProduct}=="yyyy", MODE="0666"' | sudo tee /etc/udev/rules.d/99-escpos.rules
   sudo udevadm control --reload && sudo udevadm trigger
   ```
   Si el módulo `usblp` toma la impresora, usar `PRINTER=file:/dev/usb/lp0` en lugar de `usb:`.
6. Prueba: `.venv/bin/python agent.py --test-print` (imprime acentos y un ticket de ejemplo).
7. Servicio:
   ```
   sudo cp lattitude-impresora.service /etc/systemd/system/
   sudo systemctl enable --now lattitude-impresora
   journalctl -u lattitude-impresora -f
   ```

**Revisar al recibir la impresora:** que no se apague sola tras unos minutos sin uso (si se apaga, a la hora del pedido no imprime).

## Probar sin impresora

```
.venv/bin/python agent.py --sample     # out/sample.png
.venv/bin/python agent.py --dry-run    # toma pedidos reales y guarda PNG en out/ en vez de imprimir
```
En Mac con Homebrew: `DYLD_FALLBACK_LIBRARY_PATH=/opt/homebrew/lib` para que cairosvg encuentre cairo.

## Reglas

- Estados de un pedido: `pending` → `printing` → `printed`, o `failed` con el motivo en `error`.
- Un pedido se imprime una sola vez. Si quedó "printing" sin respuesta 3 min (se fue el WiFi justo al imprimir), pasa a `failed` y se reimprime a mano; nunca se repite solo.
- Pedidos que esperaron más de 30 min sin imprimirse (Pi apagada) pasan a `failed` ("no se imprimió a tiempo").
- Sin impresora disponible el agente no toma pedidos; los deja en `pending`.
- Resultados que no se pudieron avisar (sin WiFi) se guardan en `state/` y se reenvían.
- Log con rotación en `state/agent.log`.
