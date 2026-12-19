#!/usr/bin/env bash
# Desde la Mac: copia el agente a la Raspberry Pi.
#   ./printer-agent/subir.sh                  (Pi en barra@barra.local)
#   ./printer-agent/subir.sh usuario@host     (otra dirección)
# La primera vez también le pone su configuración (.env.produccion → .env en la Pi).
# Después, para actualizar el código, se corre igual: la configuración de la Pi no se toca.
set -euo pipefail
HOST="${1:-barra@barra.local}"
cd "$(dirname "$0")"

if [ ! -f .env.produccion ]; then
  echo "Falta printer-agent/.env.produccion (SITE_URL y PRINTER_TOKEN de producción)." >&2
  exit 1
fi

echo "→ Copiando el agente a $HOST:printer-agent/"
rsync -a --delete \
  --exclude .env --exclude .env.produccion --exclude .venv --exclude out --exclude state --exclude __pycache__ \
  ./ "$HOST:printer-agent/"

echo "→ Configuración"
scp -q .env.produccion "$HOST:printer-agent/.env.nuevo"
ssh "$HOST" 'cd printer-agent && if [ -f .env ]; then rm .env.nuevo; echo "   (la Pi ya tenía .env: se conserva)"; else mv .env.nuevo .env; fi; chmod 600 .env; chmod +x instalar.sh subir.sh'

if ssh "$HOST" 'systemctl is-enabled lattitude-impresora >/dev/null 2>&1'; then
  echo "→ Reiniciando el servicio con el código nuevo"
  ssh "$HOST" 'sudo systemctl restart lattitude-impresora'
  echo "Listo."
else
  echo "Listo. Ahora en la Pi:  ssh $HOST   y luego   ./printer-agent/instalar.sh"
fi
