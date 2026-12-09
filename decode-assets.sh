#!/bin/bash
set -euo pipefail
echo "Decoding base64 assets..."
find . -name '*.b64' -print0 | while IFS= read -r -d '' f; do
  out="${f%.b64}"
  base64 -d "$f" > "$out"
  rm -f "$f"
  echo "Decoded: $out"
done
echo "Asset decoding complete."
