# Portfolio redesign: brief and instructions

For whoever redesigns captainrogers69.github.io, whether that's Claude or a person. It comes from the profile README work on 2026-12-05 (see `../captainrogers69/docs/superpowers/specs/2026-12-05-profile-readme-design.md`). Read it all before writing anything.

## 1. What a visitor should feel

In the owner's words: someone landing here should feel **"I have cooked"** (the owner speaking). Something creative and warm is there. They should leave **intrigued and impressed**, with the work and the numbers shown well, not dumped in a template.

That's the bar for every decision. If a section could sit on anyone's portfolio, it's wrong.

## 2. What exists today (and what has to go)

- The site is the BootstrapMade "Personal" template (`Readme.txt`), and it still shows:
  - the leftover template site name ("Personal") and "Resume - Personal Bootstrap Template" titles;
  - a "Dropdown 1 / Deep Dropdown" menu;
  - placeholder interests: "Dolor Sitema", "Sed perspiciatis", "Magni Dolores";
  - an autoplaying testimonial carousel (Swiper);
  - an AOS fade-up on every block;
  - three Google font families loaded in every weight.
- **Keep:** `whoami/index.html`, the interactive terminal profile. It's the one part that's genuinely the owner's own. It becomes a feature of the new site, not a side page.
- **Keep:** `assets/js/projects-data.js`, the real project data. It lists Intelligere, AllEvents (500k+ downloads), PayX, AllEvents Manager and Go2Homes, with store links and descriptions.
- **Keep:** the real screenshots in `assets/img/portfolio/`, and the resume PDFs in `public/`.
- Missing from the data: **NotchPeek** (a macOS notch companion, see `../notchpeek/README.md`) and **Toskie** (the owner has to supply one line on it).

## 3. Facts to use (never invent others)

- Mayank Yadav, Senior Mobile Engineer @ CodeVIT. Previously SoluLab, AllEvents, WashInTime.
- Flutter, Node.js, TypeScript. Android, iOS, macOS.
- Live GitHub numbers come from `../captainrogers69/data/contributions.json`, which a daily Action refreshes. Read it at build or run time rather than hard-coding numbers: commits this year, the current and longest streak, the best day, all-time total since 2021, and public repos.
- Links: LinkedIn mayank-mobiledev, X @captainroger69, and the live terminal at mayank-mobiledev.netlify.app/whoami.

## 4. Lessons already paid for (from three README rounds)

1. **Look, don't read.** Show every option as a finished-looking HTML page, side by side. Never describe options in prose.
2. **Keep proposals local.** Put them in this repo, under `docs/proposals/*.html`, and open them in the browser. Don't publish them to claude.ai.
3. **Finish the mockups.** Use real content, real screenshots and real numbers. No grey boxes, no `[brackets]`, no lorem. A wireframe got rejected as "wireframey".
4. **Make bold creative moves.** Reworking the current look got rejected as "not creative". Give the options range: one safe, one bold, one unexpected.
5. **Use genuine colours, not AI slop.** Every colour comes from a real source: GitHub's dark theme and contribution greens, NotchPeek's own `lib/app/theme.dart` tokens (`#0A0A0A`, `#1C1C1E`, `#F2F2F7`, `#8E8E93`, `#0A84FF`, `#30D158`), or the apps' own brand colours. **Banned:**
   - gradient sky washes;
   - neon or glowing borders;
   - glassmorphism;
   - violet or lavender;
   - the trendy display serif;
   - recolouring the owner's art.
6. **After a miss, iterate.** Ask what missed in one question, then come back bolder. Never fall back to "keep what you have".
7. **Warmth comes from the story,** like the notch opening or the city lighting up, not from an invented warm palette.

## 5. Skills to use, in this order

| Step | Skill | Why |
|---|---|---|
| Shape it | `superpowers:brainstorming` | Settle intent and approaches before building, one question at a time |
| Voice and copy | `brand`, then `copywriting` | Plain, specific, first-person copy with no slop phrases |
| Art direction and build | `design-taste-frontend` | This one **is** a website, so the skill fits fully. Kind: **service** (people hire the owner). Its house rules apply: one section per screen, equal edges, real icons, one hero entrance, one or two dealt moments, no carousels, no fade-in on scroll, and its gate must pass |
| UI details | `ui-ux-pro-max` | Accessibility, layout and type checks |
| Motion | `design-motion-principles` | Motion with a purpose, and an audit against AI-slop motion |
| Personal mark (optional) | `logo-design:logo-design` | Only if a monogram or mark is wanted; test it at 16 px |

Also follow `../skills-explorer/creative-playbook.md`: lock what's approved, and show any later change as a page with today and the proposed version side by side.

## 6. Creative ideas to explore

These are starting points: a strong round should mix a few, not use them all. They're grouped so each round can pick **one safe, one bold, one unexpected**.

**Signature pieces (tie the site to the README and to the owner's own product)**

- **Notch navigation.** The site's nav is a NotchPeek-style notch, top centre. On hover or tap it opens into the menu plus a "now playing" row showing the current role, a battery for the live streak and a 14-day commit strip. It's the same idea as the README hero, so the profile and the site read as one body of work.
- **Live Commit City.** The README's skyline, rebuilt here with real interaction. One building per week from `contributions.json`; hovering one shows that week's count. The tallest week has a beacon, and the city grows every day.
- **Two faces: site and terminal.** Pressing the backtick key (`` ` ``) or a small `>_` button drops the existing whoami terminal over the page, like a Quake-style console. The polished site and the hacker's terminal are the same person.

**Showing the work (the main job)**

- **Apps you can actually touch.** Each project sits in a real device frame showing its real screenshots, which you can scroll or swipe through. On a desktop the frame tilts toward the cursor by at most 2° (the only tilt allowed). Stretch goal: one screen built in Flutter web, so the portfolio literally runs the owner's craft.
- **Store-listing project pages.** Each project page reads like its real store listing: icon, real screenshots, the real download number ("500k+" for AllEvents), and live Play and App Store links. These are real facts in a familiar format.
- **NotchPeek demo.** A working miniature MacBook notch on its project page that opens on hover, using NotchPeek's own colours and type scale.

**Stats and story, told well**

- **Career as a changelog.** Experience written as release notes: `v1.0 · 2021 · WashInTime`, then up to `v5.0 · Senior @ CodeVIT`, each with "Added / Shipped / Fixed" lines in the owner's own words.
- **Resume as `git log`.** A compact view of commits with real dates and companies, plus a button to download the real PDF from `public/`.
- **Stats as a status bar.** A slim macOS-style bar with live numbers (commits this year, streak, repos). They're shown once, not repeated as a "stats" section of big counters.

**Delight (small, optional, never in the way)**

- **⌘K command palette.** Jump to any project, open the terminal, copy the email or download the resume. It's genuinely useful to the developers and recruiters who visit.
- **Testimonials as code review.** Real testimonials only, styled as review comments on a pull request, with an "Approved ✓" state. No carousel: a static stack of two or three.
- **Konami code.** It opens the notch with a small "you found it" line. One easter egg, not five.

## 7. Process

1. Run brainstorming first: confirm the intent above, ask about anything the owner still needs to answer (see section 9), and pick an approach.
2. Build **three finished directions** as local HTML in `docs/proposals/`, with today's site alongside. Every direction must use real projects, screenshots and numbers.
3. The owner reacts in taste words ("warmer", "less busy"). Mix and iterate until one is approved, then **lock** it.
4. Build the approved design with `design-taste-frontend` and run its gate until it passes, checking at 1440, 1024, 768, 390 and 320 px wide.
5. Remove everything left over from the template: the vendor libraries that are no longer used, the template credits and all placeholder text.

## 8. Anti-goals: a failure even if it works

- Anything that still reads as a Bootstrap template.
- Invented numbers, logos, clients or testimonials.
- Stock photos of laptops, code or handshakes.
- An autoplaying carousel, a fade-in on every section, scroll-jacking or parallax text.
- A dark gradient with glowing cards, otherwise known as the default AI portfolio.
- Losing the terminal personality, or the terminal taking over everything.

## 9. Open questions for the owner

- What does Toskie do, and which platforms is it on?
- Which projects should lead? Five are in the data, plus NotchPeek.
- Which resume PDF is current? There are two in `public/`.
- Real testimonials: which ones are real and approved for use? `testimonials.txt` is template markup and its contents need checking.
- Screen recordings or screenshots for NotchPeek and Toskie.
