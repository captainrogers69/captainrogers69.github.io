# Review of 006, before it goes live

2026-12-28. Compares the proposed page (`docs/design/006/`) with the live site (design 004, root `index.html`).

**Verdict: go with 006.** The fixes below were made in 006 later the same day. What remains is testing on real devices and Mayank's approval. The live site has not been changed.

The comparison and first impression describe 006 before the fixes.

Two AI reviewers looked at it:

- **First impression:** played a busy hiring manager. Saw only screenshots of both sites and wasn't told which was new.
- **Proper review:** read the code, ran the page in headless Chrome under the server's security policy, and checked claims against the résumé and the Weave and DUM-E sites.

## Live against proposed

| | Live (004) | Proposed (006) |
|---|---|---|
| First screen | Black, huge name, terminal intro | Green, name and 18 real app screens |
| App screens without a click | None on the page; hover or open a case | First screen and most app sections |
| Weave | Missing | Own section, three store links |
| DUM-E | Old name, NotchPeek | Current name, real panels to switch |
| PayX | Google Play link returns 404 | No link |
| Streak | Shows the current streak, now 0 | Shows the longest run, 75 days, when the current one is short |
| Terminal | Yes | Yes, without `theme` |
| Boot intro, four themes, case views | Yes | Removed |
| Design inspector fails, 1440 / 390 px | 9 / 7 | 0 / 0 |
| HTML size | 87 KB | 44 KB |

The inspector belongs to the skill that designed 006, so its score favours 006.

## First impression

Would keep 006 open, "easily": "A tells me he's a developer; B shows me apps I can go and check, plus a face and a readable job history." (A is live, B is 006.)

- **Live:** says he ships apps and shows none. Most remembered: a big green 0 captioned "day streak, and counting". Better than 006 at two things: 500k downloads on the first screen, and a calmer look.
- **006, remembered:** the ring of phones, Weave, the portrait, 500k downloads.
- **006, wants changed:**
  1. A direct way to get in touch, and whether he's open to jobs, freelance or both.
  2. Work before commits. The green-square note was confusing.
  3. What he did on each app: role, team, result.
- **Also:** the invoice screens are dull and small, the LinkedIn tile looks empty, "35% faster" needs a source, and "press the backtick key" makes no sense on a phone.

## Fixed

All done. Line numbers are for `root.html` as it was before the fixes. To change the page, edit `page.src.html`, then run `python3 docs/design/006/gen.py`.

### Must, before launch

- [x] **Short screens break** (59, 68, 73, 85-87). At 844x390, 720x450, 320x568 and 1920x600 the four commit figures are cut off and can't be reached. The ring runs under the hero text at 844x390, 720x450 and 1280x600, with smaller overlaps at 1366x650 and 1536x730. Use the scroll scene only on tall enough screens, let the year section grow otherwise, and shrink or drop ring frames.
- [x] **`/#payx` and `/#manager` open Intelligere on desktop** (491-493). Pick the app from the hash on load and on `hashchange`.

### Should

- [x] **Keyboard focus goes behind the green screen** after "Résumé" (437-439).
- [x] **Focus rings are hard or impossible to see** (40) on the LinkedIn and Résumé tiles, "See the work", "See DUM-E" and "Get it on Google Play". The terminal input has none (167).
- [x] **PayX wording** (309). "People use" is present tense, but the store page is gone. "Eight engineers. One app." overstates it: the résumé says the team worked across several apps. Suggested: "Led eight engineers. Owned PayX."
- [x] **AllEvents Manager screens show 2018 events** (307, and the ring). He joined in 2023.
- [x] **AllEvents art shows people's full names and towns** (`ae2-1`) and artists' photos (`ae2-4`). Drop both.
- [x] **500k downloads on the first screen**, a shorter commit scroll, and no green-square note.
- [x] **One line per app on what he did.**

### Nice

- [x] Top bar has the wrong colour after a menu jump (465).
- [x] The Weave phone doesn't lift on hover (100, 173); the mini bar has the same rule clash (174).
- [x] Say "contributions", not "commits": GitHub's count includes pull requests, issues and reviews.
- [x] Hide the backtick hint on phones.
- [x] `og:image` is a 1.5 MB portrait. Make a 1200x630 JPG and add `twitter:card`.
- [x] Phones download six ring images they never show, and the 92 KB terminal font loads while the terminal is closed.
- [x] Screen readers meet 365 separate squares. Give the graph one summary label.
- [x] Without JavaScript the graph area is empty. Add a `noscript` line.
- [x] With reduced motion at 844x390, the "Year" link lands too low (58).
- [x] `?open=toskie` and `?open=gox` do nothing.

Changed differently from the suggestion:

- The scroll scene stays on when the whole year fits one screen; other screens get two ordinary sections.
- The Terminal tile gave way to an email tile, so the backtick hint now lives in the top bar button's tooltip.
- The graph is one keyboard control: arrow keys read each day.
- The commit section still comes before the work, with a shorter scroll.

## Answers from Mayank

- Email: added to Contact and the terminal. Availability wasn't given, so the page says "Hiring, or building something?".
- Role on Intelligere, Go2Homes and Toskie: product engineer, mobile. Toskie's text and screens come from its Google Play listing.
- AllEvents Manager: dropped from 006. The live page and `assets/js/projects-data.js` still have it until 006 goes live.
- AllEvents had passed 450k downloads when he left. 006 says 450k; the live page still says 500k.
- TypeScript stays.

## Checked, no problem found

Fast scrolling, resizing, reloading mid-page, late data, the notch switcher, terminal commands, sideways scrolling, scroll speed, layout shift, title, description and canonical. Weave and DUM-E claims match their sites. Outbound links work; LinkedIn wasn't checked.

After the fixes: 13 screen sizes from 320x568 to 1920x1080, direct links, keyboard focus, terminal, reduced motion and the site check all pass in headless Chrome. The inspector shows 0 fails at 1440, 768 and 390 px.

**Not tested:** Safari, Firefox, a real phone.

## Going live

1. Look at the page again.
2. Test in Safari and on a real phone.
3. Get Mayank's approval, as `docs/design/004-boot/LOCKED.md` requires, and record it. Lock 006 with its own checksum.
4. Copy `docs/design/006/root.html` to the root `index.html`.
5. Update `README.md`: how the numbers load (snapshot first, live data within 6 seconds) and the Geist font. Refresh the fallback numbers. Remove AllEvents Manager and "500k+" from `assets/js/projects-data.js`.
6. Run `node scripts/check-site.mjs --final`. It must print `ok`.
7. Deploy with `assets/img/screens/`, `assets/img/og.jpg`, `assets/img/mayank.webp` and the Geist fonts.

Keep `assets/js/projects-data.js` (the site check needs it), `assets/img/profile-img.png` (the sharing image, until replaced) and both résumé PDFs (shared links).
