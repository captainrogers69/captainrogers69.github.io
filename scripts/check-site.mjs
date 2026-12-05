// Site check for the 004 build. `node scripts/check-site.mjs [--final] [--self-test]`
// Exits 1 with one "FAIL <reason>" line per failure.
import { readFileSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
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
}

// (b) data file shape
function loadData() {
  const ctx = { window: {} };
  vm.runInNewContext(read('assets/js/contrib-data.js'), ctx);
  return ctx.window.CONTRIB;
}
function checkData() {
  try {
    const c = loadData();
    if (typeof c?.generated !== 'string') fail('data: generated missing');
    if (typeof c?.stats?.total !== 'number') fail('data: stats.total missing');
    if (typeof c?.lifetime?.total !== 'number') fail('data: lifetime.total missing');
    if (!Array.isArray(c?.days) || !c.days.length) fail('data: days empty');
  } catch (e) { fail('data: ' + e.message); }
}

const LOCK = 'docs/design/004-boot/index.html';
function checkLock() {
  if (!sha(LOCK).startsWith('ed32a2ae0b0b016e')) fail('lock drifted: ' + LOCK);
  // whole document; only the production head lines (icon, touch icon, og) may be added
  const want = read(LOCK).replaceAll('../data.js', 'assets/js/contrib-data.js').replaceAll('../../../', '');
  const got = read('index.html').split('\n').filter(l => !/^<link rel="(icon|apple-touch-icon)"|^<meta property="og:/.test(l)).join('\n');
  if (want !== got) {
    const a = want.split('\n'), b = got.split('\n');
    const i = a.findIndex((l, k) => l !== b[k]);
    fail(`index.html differs from lock at line ${i + 1}: ${(b[i] ?? '<eof>').slice(0, 120)}`);
  }
}

function checkFinal() {
  for (const p of ['Readme.txt', 'changelog.txt', 'forms', 'assets/vendor', 'about.html', 'portfolio.html'])
    if (existsSync(r(p))) fail('template leftover: ' + p);
  if (!existsSync(r('404.html'))) fail('404.html missing');
  else if (!read('404.html').includes('href="/"')) fail('404.html has no link to /');
  const head = read('index.html').split('<body')[0];
  for (const k of ['og:title', 'og:description', 'og:image', 'rel="apple-touch-icon"'])
    if (!head.includes(k)) fail('head missing ' + k);
  const wf = read('.github/workflows/refresh-data.yml');
  if (wf.includes('[skip ci]')) fail('workflow: [skip ci] may stop the Pages deploy');
  const chk = wf.indexOf('node scripts/check-site.mjs'), commit = wf.indexOf('git-auto-commit-action');
  if (chk < 0 || chk > commit) fail('workflow: check-site must run before the commit step');
}

// build-data.sh must reject bad input without touching the data file
function selfTest() {
  const data = r('assets/js/contrib-data.js');
  const orig = readFileSync(data);
  const dir = mkdtempSync(join(tmpdir(), 'cs-'));
  const run = (name, body) => {
    const f = join(dir, name); writeFileSync(f, body);
    try { execFileSync('sh', [r('scripts/build-data.sh'), f], { stdio: 'pipe' }); return 0; } catch { return 1; }
  };
  try {
    if (!existsSync(r('scripts/build-data.sh'))) return fail('scripts/build-data.sh not found');
    const before = sha('assets/js/contrib-data.js');
    if (run('empty.json', '{}') !== 1) fail('self-test: {} accepted');
    if (run('bad.json', 'not json') !== 1) fail('self-test: invalid JSON accepted');
    if (sha('assets/js/contrib-data.js') !== before) fail('self-test: bad input changed data file');
    const ok = { generated: '2099-01-01', stats: { total: 1, current_streak: 1, longest_streak: 1, best_day: {}, busiest_month: {} },
      lifetime: { total: 1, since: 2021, public_repos: 1 }, days: [{ date: '2099-01-01', count: 1 }] };
    const { lifetime, ...noLifetime } = ok;
    if (run('nolife.json', JSON.stringify(noLifetime)) !== 1) fail('self-test: input without lifetime accepted');
    if (sha('assets/js/contrib-data.js') !== before) fail('self-test: incomplete input changed data file');
    if (run('ok.json', JSON.stringify(ok)) !== 0) fail('self-test: valid input rejected');
    else if (loadData()?.generated !== '2099-01-01') fail('self-test: valid input not written');
  } finally { writeFileSync(data, orig); }
}

if (args.has('--self-test')) selfTest();
else {
  for (const p of ['index.html', 'whoami/index.html', '404.html']) if (existsSync(r(p))) checkRefs(p);
  checkData(); checkLock();
  if (args.has('--final')) checkFinal();
}
fails.forEach(m => console.log('FAIL ' + m));
console.log(fails.length ? `${fails.length} failure(s)` : 'ok');
process.exit(fails.length ? 1 : 0);
