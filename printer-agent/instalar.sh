#!/usr/bin/env bash
# En la Raspberry Pi (una sola vez, con la impresora conectada por USB y encendida):
#   ./printer-agent/instalar.sh
# Instala lo necesario, encuentra la impresora, hace una prueba de impresión y deja el agente
# corriendo como servicio (arranca solo al encender la Pi).
set -euo pipefail
cd "$(dirname "$0")"
DIR="$(pwd)"
ME="$(whoami)"

[ -f .env ] || { echo "Falta .env: corre subir.sh desde la Mac primero." >&2; exit 1; }

echo "1/5 · Paquetes del sistema"
sudo apt-get update -qq
sudo apt-get install -y -qq python3-venv libusb-1.0-0 libcairo2 usbutils >/dev/null

echo "2/5 · Entorno de Python (tarda unos minutos en la Pi 3)"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q --upgrade pip
.venv/bin/pip install -q -r requirements.txt

echo "3/5 · Impresora"
# Lo que no es la impresora en una Pi 3: concentradores (1d6b) y el chip USB/Ethernet de la placa (0424).
mapfile -t CANDIDATOS < <(lsusb | grep -v -E 'ID (1d6b|0424):' || true)
if [ "${#CANDIDATOS[@]}" -eq 1 ]; then
  ID=$(echo "${CANDIDATOS[0]}" | grep -o -E 'ID [0-9a-f]{4}:[0-9a-f]{4}' | cut -c4-)
  echo "   Encontrada: ${CANDIDATOS[0]}"
elif [ "${#CANDIDATOS[@]}" -eq 0 ]; then
  echo "   No aparece ningún dispositivo USB. Revisa que la impresora esté encendida y conectada." >&2
  echo "   Si sigue sin aparecer, su USB es solo para cargar y no sirve para imprimir." >&2
  exit 1
else
  printf '   %s\n' "${CANDIDATOS[@]}"
  read -rp "   ¿Cuál es la impresora? Escribe su ID (ej. 0416:5011): " ID
fi
VID="${ID%%:*}"; PID="${ID##*:}"
echo "SUBSYSTEM==\"usb\", ATTRS{idVendor}==\"$VID\", ATTRS{idProduct}==\"$PID\", MODE=\"0666\"" \
  | sudo tee /etc/udev/rules.d/99-escpos.rules >/dev/null
sudo udevadm control --reload && sudo udevadm trigger
if grep -q '^PRINTER=' .env; then sed -i "s/^PRINTER=.*/PRINTER=usb:0x$VID:0x$PID/" .env; else echo "PRINTER=usb:0x$VID:0x$PID" >> .env; fi
sleep 1

echo "4/5 · Prueba de impresión (acentos + ticket de ejemplo)"
if ! .venv/bin/python agent.py --test-print; then
  echo "   No imprimió. Si el error habla de 'Resource busy' o 'usblp', prueba en .env:  PRINTER=file:/dev/usb/lp0" >&2
  exit 1
fi
read -rp "   ¿Salieron bien el texto con acentos y el ticket? [s/n] " OK
[ "$OK" = "s" ] || { echo "   Revisa el README (sección Preparar la Pi)." >&2; exit 1; }

echo "5/5 · Servicio"
sed -e "s#^User=.*#User=$ME#" -e "s#/home/barra/printer-agent#$DIR#g" lattitude-impresora.service \
  | sudo tee /etc/systemd/system/lattitude-impresora.service >/dev/null
sudo systemctl daemon-reload
sudo systemctl enable --now lattitude-impresora
sleep 3
systemctl --no-pager --lines=5 status lattitude-impresora || true
echo
echo "Listo. La Pi ya está preguntando por pedidos. Para ver qué hace:  journalctl -u lattitude-impresora -f"
