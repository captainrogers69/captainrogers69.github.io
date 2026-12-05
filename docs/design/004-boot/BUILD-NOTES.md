# Build notes: 004 production build

## Live data

The data is fetched at build time and committed, not fetched at run time. `.github/workflows/refresh-data.yml` runs `scripts/build-data.sh` daily at 06:47 UTC, 30 minutes after the profile repo's own job refreshes `contributions.json`, and commits `assets/js/contrib-data.js`.

- **Why:** the locked page reads `window.CONTRIB` synchronously, so committing the data leaves its script unchanged. There is no loading state and no failure at run time. The source only changes once a day anyway.
- **The ceiling:** the numbers can be up to about 24 hours old. A failed or bad fetch fails the job and keeps the last good file.

## Verification (2026-12-06)

These behaviour checks ran in headless Chrome, driven by a small script over the Chrome DevTools Protocol (CDP). All of them passed:

- With reduced motion on, the intro is skipped.
- A normal boot runs to the end.
- A return visit shows "⚡ Reloaded 7 of 7 libraries".
- The backtick key opens the terminal. `help` lists the commands, `open payx` opens the PayX case view, and Escape closes the case view and then the terminal.
- Pressing Enter on an app row opens its case view.
- The résumé link resolves.
- `node scripts/check-site.mjs --final` and `--self-test` both pass.

**Owner to check on a real device:** touch on the phone-frame rail, plus Safari and Firefox.

## The design-taste-frontend gate

The gate was run at 1440, 1024, 768, 390 and 320 as a check only. It can't pass on this page without a redesign. It reports about 150 layout findings (section height, "no visual", container edges, heading scale), and they are all part of the locked design. Its own rule is that more than 5 waivers is itself a FAIL. So no `waivers.json` was written, and its layout, palette and section findings stand as waived for "locked design 004", per the brief.

Two findings are false positives:
- The terminal's `<label>` is hidden only while the terminal is closed.
- The skip link sits off-screen until it gets focus.

**These are real accessibility findings. They need an owner-approved change proposal, because they change the locked page:**

1. **Contrast.**
   - App-row meta text at rest is #38383a on #0A0A0A, 1.7:1. The proof line (`#1a5024`) is 2.1:1. Both brighten on hover only.
   - The hero "✓ Built" line is low too.
   - The unlit story words (#3A3A3C, 1.74:1) are the scroll-lit effect by design. They could rest a step brighter.
2. **Focus.** The app-row buttons show no visible focus ring.
3. **Scripts off.** With JS blocked, the hero line and its two buttons stay at opacity 0.

## After merge

Run **Refresh contribution data** once by hand (Actions, then "Run workflow"). Then confirm a "pages build and deployment" run follows the bot commit. If none follows, deploy with `actions/deploy-pages` or push with a PAT (review finding, 2026-12-06).

## Small fixes after review (2026-12-06)

- **Internal files stay off the public site.** `_config.yml` keeps `docs/`, `scripts/` and both briefs out of GitHub Pages.
- **Old links still work.** `404.html` sends the old template pages to `/` and the old résumé link to the current PDF.
- **The data swap is atomic.** `build-data.sh` writes its temp files beside the output, so the final `mv` is a true rename. `OUT` can be overridden, so the self-test never touches the real data file.
- **The check covers paths inside JavaScript.** `check-site.mjs` now verifies them and the frame images, and fails on placeholder copy. It found a broken PayX image path, now removed, and the placeholder "Short project description." in the PayX case view, now replaced with sourced copy.
- **Finder files are untracked.** `.DS_Store` is now in `.gitignore`.
