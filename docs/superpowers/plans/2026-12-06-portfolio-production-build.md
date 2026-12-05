# Portfolio production build (locked design 004) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the live site at the repo root match the locked design 004, using the data we have now, and remove the old BootstrapMade template.

**Architecture:** The site stays static, with no build tool, served by GitHub Pages from the repo root.
- The root `index.html` is the locked page, with only the two changes the brief allows: root-relative paths, and production head tags.
- Live numbers come from a committed `assets/js/contrib-data.js` (`window.CONTRIB = …`). A daily GitHub Action in this repo regenerates it from the profile repo's raw `contributions.json`.
- A single Node check script, `scripts/check-site.mjs`, proves three things: every local reference resolves, the data file is valid, and the root page has not drifted from the lock.

**Tech Stack:** HTML/CSS/vanilla JS, POSIX `sh` plus `curl`, Node 22 (only for the check script), GitHub Actions, and the `design-taste-frontend` scripts for screenshots and the gate.

**Spec:** `REDESIGN-BRIEF-v2.md` (section 6 is the build), together with the locked page `docs/design/004-boot/index.html` and `docs/design/004-boot/LOCKED.md`.

## Global Constraints

- **Build from the locked page, not from scratch.** Change only what each task below names.
- **Leave the locked folder alone.** `docs/design/004-boot/index.html` must keep its sha256 prefix `ed32a2ae0b0b016e`.
- **Paths:** `../../../` becomes root-relative, and `../data.js` becomes `assets/js/contrib-data.js`.
- **`PROJECTS` stays in `assets/js/projects-data.js`.** NotchPeek and Toskie are added only when the owner supplies their data (see "Owner's open items"). The locked page already handles them.
- **Keep `whoami/index.html`,** reachable through the terminal's "full whoami terminal ↗" link (`whoami/index.html`).
- **Real material only:** no testimonials, no stock `hero-bg.jpg`, no `IMG_2248.jpg`.
- **Ship one résumé:** `public/Mayank_FullStackFlutter v5.pdf`. Delete the byte-identical `public/ Mayank_Yadav_Senior_Flutter_Engineer.pdf`.
- **Work on the branch `build/004-boot`, not `main`.** Commit messages end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Owner's open items (build ships without them)

The owner said to build "with what we have". These stay as the locked page already handles them:
- Toskie's one-line description, and a NotchPeek recording.
- The CodeVIT start month.
- Whether to keep the theme switcher. It stays, because the design is locked with it.
- Whether 500k and 450k can both appear on one page. Only 500k appears, as in the locked page.

## Review Focus

1. **A data refresh fails or returns bad JSON.** The site must keep rendering the last good snapshot. The Action fails loudly and never commits an empty or broken `contrib-data.js`. *Test: Task 2 step 1.*
2. **Old template URLs, such as `/portfolio.html` or `/about.html`, are still linked from LinkedIn or search results.** A visitor should land on a page that takes them home, not on GitHub's bare 404. *Test: Task 3 step 1, which asserts `404.html` exists and links to `/`.*
3. **`whoami/index.html` breaks when template assets are removed.** It uses `../assets/img/favicon.jpg` and `profile-img.png`. *Test: Task 1's check script also scans `whoami/index.html`.*
4. **The résumé link has a space in its filename.** It must still download (`%20` decoded). *Test: Task 1's check decodes URIs before checking that the file exists.*
5. **The root page silently drifts from the lock** as later edits land. *Test: Task 1's body-equality assertion.*

---

### Task 1: Root page from the locked design, plus the site check

**Files:**
- Create: `scripts/check-site.mjs`
- Create: `assets/js/contrib-data.js`, the first snapshot
- Modify: `index.html`, replaced wholesale

**Interfaces:**
- Produces:
  - `node scripts/check-site.mjs`: exits 0 when all checks pass, otherwise 1, printing one `FAIL <reason>` line per failure.
  - `assets/js/contrib-data.js`: defines `window.CONTRIB` with the same shape as `captainrogers69/data/contributions.json` (`generated`, `stats`, `lifetime`, `days`).

- [ ] **Step 1: Write the failing check `scripts/check-site.mjs`.** Node built-ins only. It runs these checks:
  - **(a) Every local reference resolves.** For `index.html`, `whoami/index.html` and `404.html` (when it exists), every `src=` and `href=` value that isn't `http(s):`, `mailto:`, `#…` or a template literal `${…}` must resolve to a file. Strip the query and hash, then `decodeURI`.
  - **(b) The data file is valid.** `assets/js/contrib-data.js` must evaluate in a `vm` context to an object with `generated` (a string), `stats.total` (a number), `lifetime.total` (a number) and `days` (a non-empty array).
  - **(c) The lock hasn't moved.** The sha256 of `docs/design/004-boot/index.html` must start with `ed32a2ae0b0b016e`.
  - **(d) The root page matches the lock.**
    - Take the locked file's text from `<body` to the end. Replace `../data.js` with `assets/js/contrib-data.js`, then replace `../../../` with the empty string.
    - Take the root `index.html` from `<body` to the end.
    - The two strings must be identical. On a mismatch, print the first differing line.
  - **(e) None of the removed template paths exist on disk:** `Readme.txt`, `changelog.txt`, `forms/`, `assets/vendor/`, `about.html`, `portfolio.html`.
  - (e) only runs after Task 3. Guard it with a `--final` flag, and Task 3 adds that flag to its runs.

- [ ] **Step 2: Run it and confirm it fails.**
  Run: `node scripts/check-site.mjs`
  Expected: FAIL lines for (b), because there's no data file, and for (d), because the root is still the template.

- [ ] **Step 3: Build the root page.** Copy `docs/design/004-boot/index.html` to `index.html`, then:
  - replace every `../../../` with an empty prefix;
  - replace `../data.js` with `assets/js/contrib-data.js`;
  - add a `<link rel="icon" href="assets/img/favicon.jpg">` tag inside `<head>`.

  Generate `assets/js/contrib-data.js` with the same output format as `docs/design/build-data.sh`, sourced from `../captainrogers69/data/contributions.json`. Task 2 makes that its own script.

- [ ] **Step 4: Run it and confirm it passes.**
  Run: `node scripts/check-site.mjs`
  Expected: exit 0, no FAIL lines.

- [ ] **Step 5: Look at it.** Shoot the page at 1440 and 390 with `?skip`, and once without it, mid-intro:
  ```
  CHROME_PATH=$(ls -d ~/Library/Caches/ms-playwright/chromium-1255/chrome-mac*/*.app/Contents/MacOS/* | head -1) \
  node ~/.claude/skills/design-taste-frontend/scripts/shoot.mjs --url index.html --w 1440 --out <scratchpad>/build-1440.png --profile <scratchpad>/prof
  ```
  The shooter ignores query strings; force state with an injected `history.replaceState` in a temp copy, then delete it.
  Expected: the shot matches the locked page's screenshots: the name, seven rows, live numbers with today's data, the heatmap, the story, the close.

- [ ] **Step 6: Commit.**
  `git add index.html assets/js/contrib-data.js scripts/check-site.mjs && git commit -m "feat: root page from locked design 004"`

### Task 2: Daily data refresh

**Files:**
- Create: `scripts/build-data.sh`
- Create: `.github/workflows/refresh-data.yml`
- Create: `docs/design/004-boot/BUILD-NOTES.md`

**Interfaces:**
- Consumes: the `contrib-data.js` format from Task 1.
- Produces: `sh scripts/build-data.sh [path-or-url]`. The default source is `https://raw.githubusercontent.com/captainrogers69/captainrogers69/main/data/contributions.json`. The script writes `assets/js/contrib-data.js` atomically: it writes a temp file, validates it, then moves it into place. It exits non-zero and leaves the old file untouched when the source is missing or invalid.

- [ ] **Step 1: Write the failing test,** as a `--self-test` mode of `scripts/check-site.mjs`. It runs `sh scripts/build-data.sh` against three sources:
  - a temp file with `{}`;
  - a temp file with `not json`;
  - a temp file with a minimal valid object.

  Each time it records the sha of `assets/js/contrib-data.js` before and after. It asserts:
  - the two bad sources exit non-zero and leave the sha unchanged;
  - the valid source exits 0 and its `generated` lands in the file.

  Restore the real file at the end.

- [ ] **Step 2: Run it and confirm it fails.**
  Run: `node scripts/check-site.mjs --self-test`
  Expected: FAIL, `scripts/build-data.sh` not found.

- [ ] **Step 3: Write `scripts/build-data.sh`.**
  - Fetch with `curl -fsSL`, or `cat` a local path.
  - Validate with `node -e`: the source parses and has `stats.total` and `days.length > 0`.
  - Write `window.CONTRIB = <json>;`.
  - Use `set -eu`.

- [ ] **Step 4: Run it and confirm it passes.**
  Run: `node scripts/check-site.mjs --self-test && node scripts/check-site.mjs`
  Expected: both exit 0.

- [ ] **Step 5: Write the workflow `.github/workflows/refresh-data.yml`.**
  - Triggers: cron `47 6 * * *` (30 minutes after the profile repo's 06:17 job) and `workflow_dispatch`.
  - Permissions: `contents: write`.
  - Steps: checkout, then `sh scripts/build-data.sh`, then `stefanzweifel/git-auto-commit-action@v5` with `file_pattern: assets/js/contrib-data.js` and the message `chore: refresh contribution data [skip ci]`.

- [ ] **Step 6: Record the decision** in `BUILD-NOTES.md`, three lines:
  - The data is fetched at build time and committed, not fetched at run time.
  - Why: the locked page's script reads `window.CONTRIB` synchronously, so committing keeps it unchanged. There's no run-time failure mode or loading state. The source only changes daily anyway.
  - The ceiling: the data is at most about 24 hours old.

- [ ] **Step 7: Commit.**
  `git add scripts/build-data.sh scripts/check-site.mjs .github/workflows/refresh-data.yml docs/design/004-boot/BUILD-NOTES.md && git commit -m "feat: daily contribution data refresh"`

### Task 3: Remove the template, add 404, tidy the head

**Files:**
- Delete:
  - `Readme.txt`, `changelog.txt`
  - `about.html`, `contact.html`, `services.html`, `service-details.html`, `starter-page.html`, `portfolio.html`, `portfolio-details.html`, `project-details.html`
  - `forms/`, `assets/vendor/`
  - `interests.txt`, `testimonials.txt`, `resume.txt`
  - `public/ Mayank_Yadav_Senior_Flutter_Engineer.pdf`
  - `assets/css/`, `assets/scss/`, `assets/js/main.js`, `assets/js/project-details.js`. These are template-only: delete each one only if `grep -r` finds no reference from `index.html`, `whoami/`, `404.html` or `assets/js/projects-data.js`.
  - The template and stock images: `assets/img/hero-bg.jpg` (stock, banned), `services.jpg`, `testimonials-bg.jpg`, `testimonials/`.
- Keep: the owner's real photos (`profile-img.png`, `hero-bg-3.png`, `bg-4.png`), even where unused, plus `favicon.jpg`, `apple-touch-icon.jpg` and `assets/img/portfolio/`.
- Create: `404.html`
- Modify: the `index.html` `<head>`, with additions only

**Interfaces:**
- Consumes: `check-site.mjs --final` from Task 1.

- [ ] **Step 1: Extend the check.** Under `--final`, assert two more things:
  - `404.html` exists and contains `href="/"`;
  - the `index.html` head has `og:title`, `og:description`, `og:image` and `rel="apple-touch-icon"`, and every one of those resolves.

- [ ] **Step 2: Run it and confirm it fails.**
  Run: `node scripts/check-site.mjs --final`
  Expected: FAIL lines for the template files that still exist, the missing `404.html` and the missing og tags.

- [ ] **Step 3: Delete the files listed above.**
  - Write `404.html` in the dark theme's tokens (`#0A0A0A` ground, `#F2F2F7` ink, the `#39d353` prompt). It's a terminal-style line, `mayank@codevit ~ % cd <path>: no such page`, plus a link `href="/"` reading "back to the portfolio".
  - Add to the `index.html` head:
    - `og:title` = the page `<title>`;
    - `og:description` = the meta description;
    - `og:image` = `https://captainrogers69.github.io/assets/img/profile-img.png`;
    - `<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.jpg">`.

- [ ] **Step 4: Run it and confirm it passes.**
  Run: `node scripts/check-site.mjs --final && node scripts/check-site.mjs --self-test`
  Expected: both exit 0. Check (d) still holds, because only the head changed.

- [ ] **Step 5: Commit.**
  `git add -A && git commit -m "chore: remove BootstrapMade template, add 404 and share tags"`

### Task 4: Verification gate

**Files:**
- Create: `.taste-skill/waivers.json`, only if the gate conflicts with the lock
- Modify: nothing in the page, unless a check finds a real bug. That fix goes in the root page and, being a change, is flagged to the owner under the lock's change rule.

- [ ] **Step 1: Run the gate.**
  Run, with the CHROME_PATH from Task 1:
  ```
  node ~/.claude/skills/design-taste-frontend/scripts/consistency.mjs index.html --widths 1440,1024,768,390,320 --profile .taste-skill/chrome-check --page service
  ```
  Expected: a report. Waive each layout, palette or section finding that conflicts with the locked design in `.taste-skill/waivers.json`, with the reason `"locked design 004"`. Fix a finding only when it's a real bug: overflow, a broken reference, missing alt text or a focus trap.

- [ ] **Step 2: Check behaviour by hand,** with screenshots in the scratchpad:
  - **Reduced motion:** the intro is skipped, or shows its final frame.
  - **Keyboard:** backtick opens the terminal; `help`, `open payx` and `exit` work; Escape closes it; Tab reaches every link.
  - **The case view:** it opens on Enter and closes on Escape.
  - **Downloads:** the résumé link downloads the PDF.
  - **Return visits:** a second load shows the "⚡ Reloaded" line.

  Record each as pass or fail in `BUILD-NOTES.md`. Real touch on the phone rail, and Safari and Firefox, are listed there as "owner to check on device".

- [ ] **Step 3: Run the final check.**
  Run: `node scripts/check-site.mjs --final && node scripts/check-site.mjs --self-test`
  Expected: exit 0.

- [ ] **Step 4: Commit.**
  `git add -A && git commit -m "test: verification gate for 004 build"`. Then report to the owner. Merging to `main` is the owner's call.
