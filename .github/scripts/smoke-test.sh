#!/usr/bin/env bash
# Post-deploy check: the home page, the page that reads D1 and the API must respond.
set -euo pipefail

base=${1:?Missing deployment URL}
environment=production
if [[ "$base" =~ ^https://([^.]+-)?estetica-pm-pre\.[^.]+\.workers\.dev/?$ ]]; then
  environment=preview
fi
for path in / /pages/price /api/v1/prices; do
  curl --fail --silent --show-error --retry 5 --retry-delay 3 --retry-all-errors \
    --output /dev/null "$base$path"
  echo "OK $base$path"
done

if curl --fail --silent "$base/pages/price" | grep -q 'no podemos mostrar las tarifas'; then
  echo 'The price page cannot read the database.' >&2
  exit 1
fi

# Exercise both the prerendered homepage and the server-rendered price page.
for path in / /pages/price; do
  headers=$(curl --fail --silent --show-error --dump-header - --output /dev/null "$base$path")
  if grep -Eiq '^x-robots-tag:.*noindex' <<< "$headers"; then
    actual=preview
  else
    actual=production
  fi
  if [[ "$actual" != "$environment" ]]; then
    echo "Unexpected indexing directive for $environment at $base$path" >&2
    exit 1
  fi
  echo "OK indexing policy for $base$path ($environment)"
done
