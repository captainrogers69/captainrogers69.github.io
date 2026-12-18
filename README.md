# Portfolio: mayank-mobiledev.in

The design of the portfolio. Plain HTML, CSS and JS, no build step.

| Where | What |
| ----- | ---- |
| `https://mayank-mobiledev.in` | The main copy, on the server. Deployed from mobile-dev: `scripts/deploy.sh portfolio ~/Downloads/Proj/captainrogers69.github.io` |
| `https://captainrogers69.github.io` | GitHub Pages serves the same files on every push |
| `https://mayank-mobiledev.netlify.app` | Redirects everything to the main domain (`netlify.toml`) |

The main page names `https://mayank-mobiledev.in/` as the main copy (`<link rel="canonical">`), so search engines treat the others as duplicates.

Nothing in this repo runs on its own: no workflows. Only you change it.

## Where the numbers come from

The commit counts, streak and heatmap are **not stored here**. The page loads them in the visitor's browser from the profile repo:

`https://raw.githubusercontent.com/captainrogers69/captainrogers69/main/data/contributions.json`

The profile repo's own workflow updates that file once a day.

- `index.html` waits up to 2 seconds for that file, then draws the page once.
- `clean()` in `index.html` checks every field first: counts must be whole numbers, dates like `2026-12-18`, levels 0–4. Anything else is rejected, so nothing but plain numbers and dates reaches the page.
- If the file can't be loaded or is rejected, the page uses `assets/js/contrib-fallback.js`, a snapshot kept here.

The server's Content-Security-Policy allows the page to read from `raw.githubusercontent.com` (`connect-src`), and nothing else from outside. Fonts are in `assets/fonts/` (JetBrains Mono, OFL licence) for the same reason.

## Refresh the fallback (now and then, by hand)

```sh
cd ~/Downloads/Proj/captainrogers69.github.io
curl -fsS https://raw.githubusercontent.com/captainrogers69/captainrogers69/main/data/contributions.json -o /tmp/contrib.json
jq -e -f ../captainrogers69/scripts/check-contributions.jq /tmp/contrib.json > /dev/null && {
  printf '%s\n' "// Fallback numbers, shown when the live file from the profile repo can't be loaded." "// Not updated automatically. To refresh it, see README.md."
  printf 'window.CONTRIB_FALLBACK = '; jq . /tmp/contrib.json; printf ';\n'
} > assets/js/contrib-fallback.js
node scripts/check-site.mjs --final
```

The last line should print `ok`.

## Before you push

```sh
node scripts/check-site.mjs --final
```

It checks:
- every local file the pages link to exists
- nothing loads from another site
- the fallback passes `clean()`, and tampered data doesn't
- `404.html` and its old-URL redirects
- the shared résumé URLs still work
- `_config.yml` keeps `docs/`, `scripts/` and the `.md` files off GitHub Pages

Internal files (`docs/`, `scripts/`, `*.md`, `_config.yml`, `netlify.toml`) are not deployed to the server either: mobile-dev's `deploy.sh` skips them.
