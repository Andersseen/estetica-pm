#!/usr/bin/env bash
# Tras desplegar: la portada, la página que lee D1 y la API deben responder.
set -euo pipefail

base=${1:?Falta la URL del despliegue}
for path in / /pages/price /api/v1/tarifas; do
  curl --fail --silent --show-error --retry 5 --retry-delay 3 --retry-all-errors \
    --output /dev/null "$base$path"
  echo "OK $base$path"
done

if curl --fail --silent "$base/pages/price" | grep -q 'no podemos mostrar las tarifas'; then
  echo 'La página de precios no puede leer la base de datos.' >&2
  exit 1
fi
