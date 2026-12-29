# Locked: design 006 · Contact sheet

Approved by the owner on 2026-12-28 and built into the site's `index.html` the same day. It replaces design 004 (`../004-boot/`).

- Source: `page.src.html`. `gen.py` builds `root.html` from it, and the root `index.html` is a copy of `root.html`.
- sha256 of `root.html` and `index.html`: `21ad509652ed38ef…` (first 16 hex characters). If they differ, the lock has drifted.
- What is still open: `REMAINING.md`.

## Changing it

Show the owner the change in this folder first. Once approved, run `gen.py`, copy `root.html` to the root `index.html`, and update the sha256 above.
