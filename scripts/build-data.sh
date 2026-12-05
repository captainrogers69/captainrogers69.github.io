#!/bin/sh
# Writes assets/js/contrib-data.js from contributions.json (a path or URL; default: the profile repo's daily file).
# Bad or missing input exits non-zero and leaves the current file untouched.
set -eu
SRC=${1:-https://raw.githubusercontent.com/captainrogers69/captainrogers69/main/data/contributions.json}
# OUT can be overridden (the self-test writes to a temp file); temp files sit beside OUT so the mv is an atomic rename
OUT=${OUT:-"$(dirname "$0")/../assets/js/contrib-data.js"}
TMP=$(mktemp "$OUT.XXXXXX")
trap 'rm -f "$TMP" "$TMP.js"' EXIT
case "$SRC" in http*) curl -fsSL "$SRC" -o "$TMP" ;; *) cat "$SRC" > "$TMP" ;; esac
# every field the page reads; a renamed field upstream would otherwise commit a file that blanks the site
node -e 'const c=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")),s=c.stats||{},l=c.lifetime||{};
const ok=typeof c.generated==="string"&&c.days?.length>0&&typeof s.total==="number"&&"current_streak" in s&&"longest_streak" in s&&"best_day" in s&&"busiest_month" in s&&typeof l.total==="number"&&"since" in l&&"public_repos" in l;
if(!ok)process.exit(1)' "$TMP"
{ printf 'window.CONTRIB = '; cat "$TMP"; printf ';\n'; } > "$TMP.js"
mv "$TMP.js" "$OUT"
