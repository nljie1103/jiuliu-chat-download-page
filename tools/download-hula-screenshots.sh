#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1
mkdir -p assets/img/hula
BASE="https://raw.githubusercontent.com/HuLaSpark/HuLa/master/preview"
fail=0
for name in img2-1.webp img2-2.webp img2-4.webp img2-9.webp img2-11.webp img3-1.webp img3-2.webp img3-3.webp; do
  target="assets/img/hula/$name"
  if [[ -s "$target" ]]; then echo "EXISTS $name"; continue; fi
  tmp="${target}.part"
  rm -f "$tmp"
  if curl --fail --location --silent --show-error --connect-timeout 10 --max-time 50 --retry 2 --output "$tmp" "$BASE/$name"; then
    size=$(wc -c < "$tmp")
    # Require WebP signature RIFF....WEBP and reject unexpectedly large/small responses.
    magic=$(head -c 4 "$tmp")
    fmt=$(dd if="$tmp" bs=1 skip=8 count=4 status=none 2>/dev/null)
    if [[ "$magic" == RIFF && "$fmt" == WEBP && "$size" -gt 2000 && "$size" -lt 15000000 ]]; then
      mv "$tmp" "$target"; chmod 644 "$target"; echo "OK $name ($size bytes)"; continue
    fi
  fi
  rm -f "$tmp"; echo "FAILED $name" >&2; fail=$((fail+1))
done
if [[ "$fail" -gt 0 ]]; then echo "Some images could not be downloaded. Website falls back to upstream URLs." >&2; exit 1; fi
echo "All selected HuLa screenshots are now hosted locally."
