#!/bin/sh
# Writes assets/js/contrib-data.js from contributions.json (a path or URL; default: the profile repo's daily file).
# Bad or missing input exits non-zero and leaves the current file untouched.
set -eu
SRC=${1:-https://raw.githubusercontent.com/captainrogers69/captainrogers69/main/data/contributions.json}
OUT="$(dirname "$0")/../assets/js/contrib-data.js"
TMP=$(mktemp)
trap 'rm -f "$TMP" "$TMP.js"' EXIT
case "$SRC" in http*) curl -fsSL "$SRC" -o "$TMP" ;; *) cat "$SRC" > "$TMP" ;; esac
node -e 'const c=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));if(typeof c.stats?.total!=="number"||!(c.days?.length>0))process.exit(1)' "$TMP"
{ printf 'window.CONTRIB = '; cat "$TMP"; printf ';\n'; } > "$TMP.js"
mv "$TMP.js" "$OUT"
