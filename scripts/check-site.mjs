// Site check. `node scripts/check-site.mjs [--final]`. Run by hand before pushing (no CI runs it).
// Exits 1 with one "FAIL <reason>" line per failure.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import vm from 'node:vm';

const ROOT = join(dirname(new URL(import.meta.url).pathname), '..');
const r = p => join(ROOT, p);
const args = new Set(process.argv.slice(2));
const fails = [];
const fail = m => fails.push(m);
const read = p => readFileSync(r(p), 'utf8');
const sha = p => createHash('sha256').update(readFileSync(r(p))).digest('hex');

// (a) every local src/href resolves
function checkRefs(page) {
  const html = read(page);
  for (const [, v] of html.matchAll(/(?:src|href)="([^"]*)"/g)) {
    if (!v || /^(https?:|mailto:|#|data:)/.test(v) || v.includes('${')) continue;
    const path = decodeURI(v.split(/[?#]/)[0]);
    const abs = path.startsWith('/') ? r(path) : join(dirname(r(page)), path);
    if (!existsSync(abs)) fail(`${page}: missing ${v}`);
  }
  for (const [, v] of html.matchAll(/url\(([^)'"]+)\)/g)) {
    if (/^(https?:|data:|#)/.test(v) || v.includes('${')) continue;
    if (!existsSync(join(dirname(r(page)), v))) fail(`${page}: missing url(${v})`);
  }
  // nothing loaded from other sites: the server's CSP would block it, and it leaks visitors to third parties
  for (const [m] of html.matchAll(/<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)="https?:[^"]*"/g))
    if (!/rel="canonical"/.test(m)) fail(`${page}: loads from another site: ${m.slice(0, 120)}`); // canonical only names a URL
}

// (a2) asset paths written inside JS: quoted 'assets/…' / 'public/…' strings, and the frame map's
// filenames (joined at run time onto IMG = 'assets/img/portfolio/')
function checkJsPaths() {
  const page = read('index.html'), data = read('assets/js/projects-data.js').replace(/^\s*\/\/.*$/gm, '');
  for (const src of [page, data])
    for (const [, v] of src.matchAll(/['"`]((?:assets|public)\/[^'"`$]+)['"`]/g))
      if (!existsSync(r(decodeURI(v)))) fail('js path missing: ' + v);
  if (/Short project description|Lorem ipsum/i.test(data)) fail('projects-data.js: placeholder copy would show in a case view');
  const fr = page.match(/const FR=\{([\s\S]*?)\};/);
  for (const [, f] of (fr ? fr[1] : '').matchAll(/'([\w.-]+\.(?:png|jpg))'/g))
    if (!existsSync(r('assets/img/portfolio/' + f))) fail('frame image missing: ' + f);
}

// (b) the fallback numbers, checked with the page's own clean(); tampered data must be rejected
function pageClean() {
  // works whatever the formatting: from `function clean(` up to `function loadData(`
  const page = read('index.html'), a = page.search(/function\s+clean\s*\(/), b = page.search(/function\s+loadData\s*\(/);
  if (a < 0 || b < a) throw new Error('clean() not found in index.html');
  const ctx = {};
  vm.runInNewContext(page.slice(a, b) + ';this.clean=clean', ctx);
  return ctx.clean;
}
function checkData() {
  try {
    const ctx = { window: {} };
    vm.runInNewContext(read('assets/js/contrib-fallback.js'), ctx);
    const fb = ctx.window.CONTRIB_FALLBACK, clean = pageClean();
    if (!clean(fb)) return fail('data: contrib-fallback.js is rejected by clean()');
    const bad = {
      'HTML in a count': f => { f.stats.current_streak = '<img src=x onerror=alert(1)>'; },
      'attribute break-out in level': f => { f.days[0].level = '1" onmouseover="x'; },
      'level 5': f => { f.days[0].level = 5; },
      'decimal count': f => { f.stats.best_day.count = 1.5; },
      'HTML in generated': f => { f.generated = '<svg/onload=x>'; },
      'since as a string': f => { f.lifetime.since = '2021'; },
      'no lifetime': f => { delete f.lifetime; },
      'no days': f => { f.days = []; },
    };
    for (const [name, spoil] of Object.entries(bad)) {
      const f = JSON.parse(JSON.stringify(fb)); spoil(f);
      if (clean(f)) fail('clean() accepted: ' + name);
    }
    for (const x of [null, {}, 'text', []]) if (clean(x)) fail('clean() accepted ' + JSON.stringify(x));
  } catch (e) { fail('data: ' + e.message); }
}

function checkFinal() {
  for (const p of ['Readme.txt', 'changelog.txt', 'forms', 'assets/vendor', 'about.html', 'portfolio.html'])
    if (existsSync(r(p))) fail('template leftover: ' + p);
  // résumé URLs the owner has shared; they must keep resolving
  for (const f of ['public/Mayank_Yadav_Senior_Flutter_Engineer.pdf', 'public/Mayank_FullStackFlutter v5.pdf'])
    if (!existsSync(r(f))) fail('shared résumé URL missing: ' + f);
  if (!existsSync(r('404.html'))) fail('404.html missing');
  else if (!read('404.html').includes('href="/"')) fail('404.html has no link to /');
  const head = read('index.html').split('<body')[0];
  for (const k of ['og:title', 'og:description', 'og:image', 'rel="apple-touch-icon"'])
    if (!head.includes(k)) fail('head missing ' + k);
  // internal docs stay off the public site
  const cfg = existsSync(r('_config.yml')) ? read('_config.yml') : '';
  for (const x of ['docs', 'scripts', 'README.md', 'netlify.toml', 'REDESIGN-BRIEF.md', 'REDESIGN-BRIEF-v2.md'])
    if (!new RegExp('^\\s*-\\s*' + x.replace('.', '\\.') + '\\s*$', 'm').test(cfg)) fail('_config.yml does not exclude ' + x);
  // old template URLs and the old résumé redirect from 404.html to pages that exist
  const nf = existsSync(r('404.html')) ? read('404.html') : '';
  const map = nf.match(/const MOVED=(\{[\s\S]*?\});/);
  if (!map) fail('404.html: no MOVED redirect map');
  else {
    const m = JSON.parse(map[1]);
    for (const k of ['/about.html', '/portfolio.html', '/portfolio-details.html', '/project-details.html', '/public/%20Mayank_Yadav_Senior_Flutter_Engineer.pdf'])
      if (!(k in m)) fail('404.html: no redirect for ' + k);
    for (const v of Object.values(m)) if (v !== '/' && !existsSync(r(decodeURI(v)))) fail('404.html: redirect target missing ' + v);
  }
  // no Finder litter in git
  const tracked = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(f => f.endsWith('.DS_Store'));
  if (tracked.length) fail('tracked .DS_Store: ' + tracked.join(', '));
}

for (const p of ['index.html', '404.html']) if (existsSync(r(p))) checkRefs(p);
checkJsPaths();
checkData();
if (args.has('--final')) checkFinal();
fails.forEach(m => console.log('FAIL ' + m));
console.log(fails.length ? `${fails.length} failure(s)` : 'ok');
process.exit(fails.length ? 1 : 0);
