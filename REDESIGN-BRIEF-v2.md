# Portfolio redesign: brief v2 (design locked)

This brief follows `REDESIGN-BRIEF.md` (2026-12-05) and records what the five proposal rounds settled. That file stays as it was. Where the two differ, this one wins. Read both before you build.

## 1. Status

**Design 004, "Boot, elevated", was locked by the owner on 2026-12-05.**

- The approved page is `docs/design/004-boot/index.html`.
- Its lock record, with a checksum, is in `docs/design/004-boot/LOCKED.md`.
- The next step is the production build, not more exploration (section 6).
- Proposal rounds 001 to 005 are kept locally in `docs/proposals-archive/`. That folder is git-ignored and is for reference only.

## 2. The rounds and what each one taught

| Round | What was shown | Verdict | Lesson |
|---|---|---|---|
| 001 | Store listing, The Notch, Release notes | "Below average, not how cool sites are supposed to be" | All three used one template skeleton (hero, then projects, then career, then contact) in three skins. A new skin doesn't fix a template layout. |
| 002 | Boot, Commit City, Phone OS: one big idea per site | Boot liked ("the style, the format, it's good"). City was "creative but has problems". | One cinematic idea with giant editorial type works. Boot's only problem was its colours. |
| 003 | Boot in Paper, Flutter and Commit green themes | Used inside 004 | Every theme came from a real colour source. The intro terminal stays GitHub dark in every theme. |
| 004 | Boot with six experience upgrades and all four themes | **Locked** | The layout plus interaction depth is the winner. |
| 005 | The Issue (magazine), The Canvas (Figma board), The Desktop (macOS with live NotchPeek) | Not chosen; 004 locked over them | Kept for reference. Parts may be proposed later as changes to 004 (section 7). |

## 3. What the locked design is

The site opens as the owner's terminal. `whoami` types itself, then `flutter build web --release` streams a build log naming the real projects and the live numbers. At "✓ Built" the terminal falls away, and the whoami name grows into "Mayank Yadav" in giant heavy sans. After that, the page runs in this order:

1. **Hero:** the giant name, one first-person line, the live commit count and streak, and two buttons: "See the work" and "Résumé".
2. **Apps I've shipped:** a typographic index with seven full-width rows of huge type: AllEvents, NotchPeek, Intelligere, PayX, AllEvents Manager, Go2Homes and Toskie.
   - Hovering a row shows a phone frame under the cursor, cycling that app's screens.
   - Clicking a row flies its title into a full-screen case view. The case view has a swipeable phone-frame rail and store links, and closing reverses the transition.
3. **The numbers, live from GitHub:** four huge figures that count up, a "last commit" line, and a full-year heatmap with a tooltip on every cell.
4. **Five years, six teams:** the career told as one sentence that lights word by word as it scrolls past, with each company snapping bright.
5. **Close:** "Let's build something.", then LinkedIn, X, GitHub, the résumé and the terminal.

Across the whole page:

- **The terminal drives the site.** Backtick or `>_ Terminal` opens it. The commands are `help`, `whoami`, `ls apps`, `open <app>`, `resume`, `contact`, `stats`, `theme <name>`, `clear` and `exit`. It has command history and Tab completion, and app names don't need to be exact.
- **Hot reload.** Return visits get "⚡ Reloaded 7 of 7 libraries in Nms" instead of the full build.
- **Themes.** Dark is the default. Paper, Flutter and Commit green can be picked from the footer swatches, the `theme` command, or `?theme=`. The choice is remembered.
- **Address parameters** used for testing and screenshots: `?skip`, `?reload`, `?open=<app>`, `?term=<cmd,cmd>` and `?theme=<name>`.

### Theme tokens (each comes from a real source)

| Theme | Ground | Ink | Accent / live | Heatmap | Source |
|---|---|---|---|---|---|
| Dark (default) | #0A0A0A | #F2F2F7 | #39d353 / links #0A84FF | GitHub dark greens | NotchPeek `theme.dart` + GitHub |
| Paper | #F2F2F7 | #0A0A0A | #1a7f37 / #0969da | GitHub light greens | Apple system greys + GitHub light |
| Flutter | #042B59 | #FFFFFF | #13B9FD | Flutter blues | Flutter brand |
| Commit green | #39d353 | #0A0A0A | #0A0A0A | darker greens | GitHub's top contribution square |

## 4. Facts settled in the rounds

Use these and nothing invented, as in the original brief.

- **Career,** with dates from the résumé PDF:

  | Dates | Company | Role and record |
  |---|---|---|
  | Aug 2021 – Feb 2022 | Gymin | Intern |
  | Feb 2022 – Jun 2023 | WashInTime | Intern, then developer from Dec 2022 |
  | Jul 2023 – Jul 2024 | AllEvents | Search made events 35% faster to find; shipped the Event Manager app with offline ticket scanning |
  | Jul – Dec 2024 | CodesLabz | Agora calls, Razorpay |
  | Jan 2025 – Feb 2026 | SoluLab | Led 8 engineers; owned PayX; stability up 45% |
  | 2026 – now | CodeVIT | Senior Mobile Engineer. The start month isn't in the résumé. |

- **Résumé:** both PDFs in `public/` are byte-identical. Ship one and delete the other.
- **Testimonials:** none are real. `testimonials.txt` is template filler (Saul Goodman and others). Ship no testimonials.
- **Photos:**
  - `assets/img/profile-img.png` (studio portrait) is real.
  - `assets/img/hero-bg-3.png` and `bg-4.png` (the bench and coffee photo) are real.
  - `hero-bg.jpg` is a stock image of code on monitors. It's banned, so don't use it.
  - `IMG_2248.jpg` is an event photo with other people in it. Don't use it.
- **App icons:** the real Play Store icons are in `docs/proposals-archive/002/icons/`. Move them into `assets/` if the build uses them.
- **Downloads:** AllEvents shows "500k+" (from `projects-data.js`). The résumé says "450k+ downloads" across all the apps. Both can be true, but have the owner confirm before both appear on one page.

## 5. Still open (owner)

1. **Toskie:** one line on what it does, and its platforms. It currently ships as its name and "Shipped".
2. **NotchPeek:** a screen recording or screenshots. The case view uses an HTML notch demo until then.
3. **CodeVIT start month.**
4. **Whether to keep the theme switcher** in production or ship dark only. The switcher is part of the locked design, so it stays unless the owner says otherwise.

## 6. The build (the next step)

1. **Plan first.** Write the implementation plan from this brief and the locked page. Do it with `superpowers:writing-plans`.
2. **Build from the locked page, not from scratch.** Make the root `index.html` match `docs/design/004-boot/index.html`:
   - The `../../../` paths become root-relative.
   - `PROJECTS` stays in `assets/js/projects-data.js`. Add NotchPeek and Toskie there.
3. **Live data in production.** The proposals read a generated `data.js`. The live site should get `contributions.json` at build time, from the daily Action in the `captainrogers69/captainrogers69` repo, or at run time from its raw GitHub URL, with the build-time copy as a fallback. The builder picks one and records why.
4. **Keep `whoami/index.html`.** The full terminal page stays reachable from the native terminal's "full whoami terminal ↗" link.
5. **Run the `design-taste-frontend` gate until it passes,** at 1440, 1024, 768, 390 and 320. Kind: service. The design is locked, so take the gate's own layout, palette and section picks as checks only. Where the gate conflicts with the locked design, waive it in `.taste-skill/waivers.json` with the reason "locked design 004", and don't redesign.
6. **Remove the template** (this list was checked against the repo on 2026-12-05):
   - The BootstrapMade markup and credits: `Readme.txt` and `changelog.txt`.
   - The template pages `about.html`, `contact.html`, `services.html`, `service-details.html`, `starter-page.html`, `portfolio.html`, `portfolio-details.html` and `project-details.html`, once nothing links to them.
   - The template's PHP mail form: the `forms/` folder.
   - Everything in `assets/vendor/`: aos, bootstrap, bootstrap-icons, glightbox, imagesloaded, isotope-layout, php-email-form, purecounter, swiper, typed.js and waypoints. The locked page uses none of them.
   - The placeholder text files (`interests.txt`, `testimonials.txt`, `resume.txt`) and the three-family Google Fonts load.
7. **Check** reduced motion, keyboard use of the terminal and the case views, real touch on the phone-frame rail, and that the résumé downloads.

## 7. Changing the locked design

Follow the rule in `LOCKED.md`. Any change starts as a page in `docs/proposals-archive/` that shows today's version next to the proposed one, with the reason. The owner approves before the locked page changes. Parts of 005 can come back this way: The Desktop's live NotchPeek notch or The Issue's bench-photo cover, for example. Nothing changes silently.
