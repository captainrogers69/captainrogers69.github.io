# What remains for 006

2026-12-28. 006 is approved and is now the site's `index.html`. It goes public when it is pushed and deployed. Fixed items are in `REVIEW.md`.

## Before launch

- [x] **Mayank approved 006** on 2026-12-28.
- [x] **Mayank said to build it** into the site, 2026-12-28.
- [ ] **Try it on a real iPhone.** Look at the intro and the green screen shrinking on scroll.
- [x] **Real Android phone** (Realme RMX3392, Android 14, Chrome 159), 2026-12-29. All pass; it scrolls at the screen's full 90 frames a second with a few short pauses. Found and fixed: a strip of page showed between the terminal and the keyboard.
- [x] **Android, iPad and iPhone checked again** with the intro, contact tiles and text changes, 2026-12-29. All pass.
- [ ] **Résumé.** Mayank is updating it. The PDF lacks CodeVIT, still mentions the Event Manager app, and counts 450k+ downloads across all apps. If the file name changes, update its three links in `page.src.html`.

## Going live

- [x] Copy `docs/design/006/root.html` to the root `index.html`.
- [x] Remove AllEvents Manager and "500k+" from `assets/js/projects-data.js`.
- [x] Refresh the fallback numbers in `assets/js/contrib-fallback.js`. They now say 1,582 contributions.
- [x] Update `README.md` and record the lock for 006.
- [x] Run `node scripts/check-site.mjs --final`. It must print `ok`.
- [ ] Commit, push and deploy.
- [ ] Then open the live site: links, live numbers, résumé download, and the preview image when the link is shared.

Until then the live site still has the dead PayX link, AllEvents Manager, "500k" and the old NotchPeek name.

## Later

- [ ] One real result each for Intelligere, Toskie and Go2Homes. For now they only give the role.
- [ ] Show the top of the new résumé's first page in its contact tile.
- [ ] DUM-E: when it ships, change "Nearly ready" and add its download link.
- [ ] iPhone Safari's bottom toolbar stays green in every section. Cosmetic. Removing the `theme-color` tag doesn't change it.
- [ ] At 1920x600, one tilted phone comes within a few pixels of the headline.
- [ ] Firefox is untested.

## Decided

- The script intro is back, about 2.5 seconds, on the first visit only. Later visits get a small "reloaded" note. `?intro` or typing `intro` in the terminal replays it; `?skip` leaves it out.
- Contributions stay between the first screen and the apps, as a break.
- The page says "Open to freelance work and new projects."
- Contact keeps the green tiles. Two other layouts were tried and turned down.
- The LinkedIn link is correct, confirmed by Mayank.

## Safari, simulator and emulator check

Every check passed: layout, scroll scene, links to an app, DUM-E switcher, terminal, images, fonts, live numbers and script errors.

- iPhone 17e and iPad mini simulators, iOS 26.5, in Safari.
- Safari's engine (WebKit) on this Mac at 1440x900, 1366x650, 1920x600, 1024x768 and 844x390. Not the Safari app itself, whose remote control is switched off.
- Android 13 emulator, Chrome 109, at 320x640 and 412x915, with real taps and typing in the terminal.

Found and fixed: Chrome before version 111 piled every screen of the ring into the top left corner; the iPhone keyboard covered the terminal's input, and a thin line showed under the top bar after a menu jump.
