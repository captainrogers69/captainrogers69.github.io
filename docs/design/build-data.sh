#!/bin/sh
# Regenerates data.js from the README repo's daily contributions.json (file:// pages can't fetch JSON).
cd "$(dirname "$0")" && { printf 'window.CONTRIB = '; cat ../../../captainrogers69/data/contributions.json; printf ';\n'; } > data.js
