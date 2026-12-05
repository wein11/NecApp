#!/usr/bin/env node
// Site rule checker for the NecApp v3 redesign.
// Usage: node scripts/check-site.mjs [--rule R05,R08]
// Reads dist/ (after `npm run build`) and src/. No dependencies.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ORIGIN = 'https://necapp.com.ar';
const LONG_DASH = '\u2014';

// ---- Hard-coded constants -------------------------------------------------
const HOMES = ['/', '/en/', '/pt/'];
const FICHA_IDS = ['anna', 'thera', 'captureu', 'nexus', 'reports'];
const FICHA_BASES = ['/productos/', '/en/products/', '/pt/produtos/'];
const FICHAS = FICHA_BASES.flatMap((b) => FICHA_IDS.map((id) => `${b}${id}/`));
const ANNA_PAGES = FICHA_BASES.map((b) => `${b}anna/`);
// One group per solution: its page in es, en, pt.
const SOLUTION_GROUPS = [
  ['/soluciones/vestibular/', '/en/solutions/vestibular/', '/pt/solucoes/vestibular/'],
  ['/soluciones/movimiento/', '/en/solutions/motion/', '/pt/solucoes/movimento/'],
];
const SOLUTIONS = SOLUTION_GROUPS.flat();
// Vicon packages: one group per combo, its page in es, en, pt.
const COMBO_IDS = ['imu', 'run', 'gait', 'force', 'emg'];
const COMBO_GROUPS = COMBO_IDS.map((id) => [`/combos/${id}/`, `/en/combos/${id}/`, `/pt/combos/${id}/`]);
const COMBOS = COMBO_GROUPS.flat();
const ROUTES = [...HOMES, ...FICHAS, ...SOLUTIONS, ...COMBOS];
const ES_PAGES = [
  '/',
  '/404.html',
  ...FICHA_IDS.map((id) => `/productos/${id}/`),
  ...SOLUTION_GROUPS.map((g) => g[0]),
  ...COMBO_GROUPS.map((g) => g[0]),
];
const TUTEO = [
  'tu', 'tus', 'te', 'tienes', 'necesitas', 'puedes', 'cuéntanos',
  'escríbenos', 'revisa', 'completa', 'inténtalo', 'nos permites',
];
const DELETED_FILES = [
  'src/components/react/Stage.jsx',
  'src/components/react/Stage.css',
  'src/i18n/stage.ts',
  'src/scripts/signals.ts',
];
const DICT_FILES = ['src/i18n/es.ts', 'src/i18n/en.ts', 'src/i18n/pt.ts'];

// ---- Helpers --------------------------------------------------------------
const rel = (p) => path.relative(ROOT, p);

/** Maps a route ("/en/") or a file route ("/404.html") to its file in dist. */
function distFile(route) {
  if (route.endsWith('.html')) return path.join(DIST, route);
  return path.join(DIST, route, 'index.html');
}

function readIfExists(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
}

function readRoute(route) {
  return readIfExists(distFile(route));
}

function allHtmlFiles() {
  if (!fs.existsSync(DIST)) return [];
  return fs
    .readdirSync(DIST, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.html'))
    .map((f) => path.join(DIST, f));
}

function walk(dir, filter) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true })
    .map((f) => path.join(dir, String(f)))
    .filter((f) => fs.statSync(f).isFile() && filter(f));
}

function decode(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

/** Text with tags, scripts and styles removed. */
function stripTags(html) {
  return decode(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
  ).replace(/\s+/g, ' ');
}

/** Visible text of the page: the body only. */
function visibleText(html) {
  const body = html.match(/<body\b[\s\S]*<\/body>/i);
  return stripTags(body ? body[0] : html);
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'));
  return m ? decode(m[1]) : null;
}

function hasAttr(tag, name) {
  return new RegExp(`\\s${name}(\\s|=|>|/)`, 'i').test(tag);
}

const stripOrigin = (u) => u.replace(ORIGIN, '');

// ---- Rules (each returns string[] of failures) ----------------------------
function r01() {
  const files = [
    ...walk(path.join(ROOT, 'src'), () => true),
    ...walk(path.join(ROOT, 'docs'), (f) => f.endsWith('.md')),
    ...walk(path.join(ROOT, 'scripts'), () => true),
    ...fs
      .readdirSync(ROOT)
      .filter((f) => f.endsWith('.md'))
      .map((f) => path.join(ROOT, f)),
  ];
  const fails = [];
  for (const f of files) {
    if (/\.(png|jpe?g|webp|avif|gif|ico|woff2?|pdf|mp4)$/i.test(f)) continue;
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (line.includes(LONG_DASH)) fails.push(`${rel(f)}:${i + 1}`);
    });
  }
  return fails;
}

function r02() {
  return ROUTES.filter((r) => !fs.existsSync(distFile(r))).map((r) => `missing ${r}`);
}

function r03() {
  const fails = [];
  const patterns = [
    /<(a|button|span|div|p|li)\b[^>]*\bclass="[^"]*\b(?:btn|cta)\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi,
    /<(button)\b[^>]*>([\s\S]*?)<\/\1>/gi,
    /<(option)\b[^>]*>([\s\S]*?)<\/\1>/gi,
  ];
  for (const file of allHtmlFiles()) {
    const html = fs.readFileSync(file, 'utf8');
    const texts = [];
    for (const re of patterns) for (const m of html.matchAll(re)) texts.push(stripTags(m[2]));
    for (const m of html.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/gi)) {
      if (/type="radio"/i.test(m[1])) texts.push(stripTags(m[1]));
    }
    for (const t of texts) {
      if (/demo/i.test(t)) fails.push(`${rel(file)}: "${t.trim().slice(0, 60)}"`);
    }
  }
  return fails;
}

function r04() {
  const fails = [];
  for (const file of allHtmlFiles()) {
    const html = fs.readFileSync(file, 'utf8');
    if (html.includes('data-signal-section')) fails.push(`${rel(file)}: data-signal-section`);
    if (html.includes('data-show-signal')) fails.push(`${rel(file)}: data-show-signal`);
    for (const m of html.matchAll(/<astro-island\b[^>]*>/gi)) {
      const url = attr(m[0], 'component-url');
      if (url && /Stage\./.test(url)) fails.push(`${rel(file)}: astro-island ${url}`);
    }
  }
  return fails;
}

function r05() {
  const fails = [];
  const annaFiles = new Set(ANNA_PAGES.map(distFile));
  for (const route of ANNA_PAGES) {
    const html = readRoute(route);
    if (html === null) {
      fails.push(`missing ${route}`);
      continue;
    }
    for (const needle of ['ANMAT', 'K243709']) {
      if (!html.includes(needle)) fails.push(`${route} lacks ${needle}`);
    }
  }
  for (const file of allHtmlFiles()) {
    if (annaFiles.has(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    if (html.includes('ANMAT')) fails.push(`${rel(file)} mentions ANMAT`);
    if (/\bFDA\b/.test(html)) fails.push(`${rel(file)} mentions FDA`);
  }
  return fails;
}

function sectionKeys(html) {
  return [...html.matchAll(/<section\b[^>]*>/gi)].map((m) => {
    const id = attr(m[0], 'id');
    return id !== null ? `#${id}` : `.${attr(m[0], 'class') ?? ''}`;
  });
}

function r06() {
  const lists = HOMES.map((h) => {
    const html = readRoute(h);
    return html === null ? null : sectionKeys(html);
  });
  const fails = [];
  HOMES.forEach((h, i) => {
    if (lists[i] === null) fails.push(`missing ${h}`);
  });
  if (fails.length) return fails;
  const base = JSON.stringify(lists[0]);
  lists.forEach((l, i) => {
    if (JSON.stringify(l) !== base) {
      fails.push(`${HOMES[i]} sections differ from ${HOMES[0]}: [${l.join(' ')}] vs [${lists[0].join(' ')}]`);
    }
  });
  return fails;
}

function r07() {
  const fails = [];
  for (const h of HOMES) {
    const html = readRoute(h);
    if (html === null) {
      fails.push(`missing ${h}`);
      continue;
    }
    if (!html.includes('mailto:comercial@necapp.com.ar')) fails.push(`${h} lacks mailto:comercial@necapp.com.ar`);
    if (html.includes('PENDIENTE@')) fails.push(`${h} contains PENDIENTE@`);
  }
  return fails;
}

function r08() {
  const fails = [];
  for (const h of HOMES) {
    const html = readRoute(h);
    if (html === null) {
      fails.push(`missing ${h}`);
      continue;
    }
    const tags = [...html.matchAll(/<[a-z][\w-]*\b[^>]*\sdata-line(?:\s*=\s*"[^"]*")?[^>]*>/gi)].map((m) => m[0]);
    if (tags.length !== 2) {
      fails.push(`${h} has ${tags.length} [data-line] elements, expected 2`);
      continue;
    }
    const values = tags.map((t) => attr(t, 'data-line'));
    if (values[0] !== 'vestibular' || values[1] !== 'motion') {
      fails.push(`${h} data-line order is [${values.join(', ')}], expected [vestibular, motion]`);
    }
    if (attr(tags[0], 'class') !== attr(tags[1], 'class')) {
      fails.push(`${h} data-line class attributes differ`);
    }
  }
  return fails;
}

function r09() {
  const xml = readIfExists(path.join(DIST, 'sitemap-0.xml'));
  if (xml === null) return ['missing dist/sitemap-0.xml'];
  const locs = new Set([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].trim()));
  return ROUTES.filter((r) => !locs.has(ORIGIN + r)).map((r) => `sitemap lacks ${ORIGIN + r}`);
}

function r10() {
  const fails = [];
  for (const route of SOLUTIONS) {
    const html = readRoute(route);
    if (html === null) {
      fails.push(`missing ${route}`);
      continue;
    }
    const options = new Set(
      [...html.matchAll(/<option\b[^>]*>/gi)].map((m) => attr(m[0], 'value')).filter((v) => v !== null)
    );
    for (const m of html.matchAll(/<[a-z][\w-]*\b[^>]*\sdata-consult\s*=\s*"([^"]*)"[^>]*>/gi)) {
      const x = decode(m[1]);
      if (!options.has(x)) fails.push(`${route}: data-consult="${x}" has no matching <option>`);
    }
  }
  return fails;
}

function r11() {
  const fails = [];
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  for (const group of [...SOLUTION_GROUPS, ...COMBO_GROUPS]) {
    for (const route of group) {
      const html = readRoute(route);
      if (html === null) {
        fails.push(`missing ${route}`);
        continue;
      }
      const others = group.filter((g) => g !== route);
      const alts = [...html.matchAll(/<link\b[^>]*>/gi)]
        .map((m) => m[0])
        .filter((t) => attr(t, 'rel') === 'alternate' && attr(t, 'hreflang') !== null)
        .map((t) => stripOrigin(attr(t, 'href') ?? ''))
        .filter((h) => h !== route);
      if (!sameSet([...new Set(alts)], others)) {
        fails.push(`${route} hreflang alternates [${alts.join(', ')}] != [${others.join(', ')}]`);
      }
      const langBlock = html.match(/<[a-z][\w-]*\b[^>]*class="[^"]*\blangs\b[^"]*"[^>]*>[\s\S]*?<\/(?:nav|div|ul|span)>/i);
      const langLinks = langBlock
        ? [...langBlock[0].matchAll(/<a\b[^>]*>/gi)].map((m) => stripOrigin(attr(m[0], 'href') ?? '')).filter((h) => h !== route)
        : [];
      if (!sameSet([...new Set(langLinks)], others)) {
        fails.push(`${route} .langs links [${langLinks.join(', ')}] != [${others.join(', ')}]`);
      }
    }
  }
  return fails;
}

function r12() {
  const fails = [];
  for (const h of HOMES) {
    const html = readRoute(h);
    if (html === null) {
      fails.push(`missing ${h}`);
      continue;
    }
    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]).filter((t) => hasAttr(t, 'data-aud'));
    if (imgs.length !== 4) {
      fails.push(`${h} has ${imgs.length} img[data-aud], expected 4`);
      continue;
    }
    imgs.forEach((t, i) => {
      const active = attr(t, 'data-active') === 'true';
      if (active !== (i === 0)) fails.push(`${h} img[data-aud] #${i + 1} data-active should be ${i === 0}`);
    });
  }
  return fails;
}

function r13() {
  const fails = [];
  for (const route of ES_PAGES) {
    const html = readRoute(route);
    if (html === null) continue; // missing pages are reported by R02 (404 is not covered there)
    const text = visibleText(html);
    for (const w of TUTEO) {
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${w}(?![\\p{L}\\p{N}])`, 'iu');
      const m = text.match(re);
      if (m) {
        const i = m.index ?? 0;
        fails.push(`${route}: "${w}" in "...${text.slice(Math.max(0, i - 25), i + w.length + 25)}..."`);
      }
    }
  }
  return fails;
}

function r14() {
  const fails = [];
  for (const f of DELETED_FILES) {
    if (fs.existsSync(path.join(ROOT, f))) fails.push(`${f} still exists`);
  }
  for (const f of DICT_FILES) {
    const src = readIfExists(path.join(ROOT, f));
    if (src === null) {
      fails.push(`missing ${f}`);
      continue;
    }
    if (/\bstage['"]?\s*:/.test(src)) fails.push(`${f} has a stage key`);
    if (/\bsignal\w*['"]?\s*:/i.test(src)) fails.push(`${f} has a signal key`);
  }
  return fails;
}

const RULES = [
  ['R01', 'dash', r01],
  ['R02', 'routes', r02],
  ['R03', 'no-demo', r03],
  ['R04', 'no-signal', r04],
  ['R05', 'regulatory', r05],
  ['R06', 'sections', r06],
  ['R07', 'email', r07],
  ['R08', 'lines', r08],
  ['R09', 'sitemap', r09],
  ['R10', 'consult', r10],
  ['R11', 'hreflang', r11],
  ['R12', 'audience', r12],
  ['R13', 'usted', r13],
  ['R14', 'deleted', r14],
];

// ---- Runner ---------------------------------------------------------------
function selectedIds(argv) {
  const i = argv.findIndex((a) => a === '--rule' || a.startsWith('--rule='));
  if (i === -1) return null;
  const raw = argv[i].includes('=') ? argv[i].split('=')[1] : argv[i + 1];
  return new Set((raw ?? '').split(',').map((s) => s.trim().toUpperCase()).filter(Boolean));
}

const selected = selectedIds(process.argv.slice(2));
if (selected) {
  const known = new Set(RULES.map((r) => r[0]));
  const unknown = [...selected].filter((s) => !known.has(s));
  if (unknown.length) {
    console.error(`Unknown rule(s): ${unknown.join(', ')}`);
    process.exit(2);
  }
}
if (!fs.existsSync(DIST)) console.error('warning: dist/ not found, run `npm run build` first');

let failed = false;
for (const [id, name, fn] of RULES) {
  if (selected && !selected.has(id)) continue;
  const fails = fn();
  if (fails.length === 0) {
    console.log(`PASS ${id} ${name}`);
  } else {
    failed = true;
    console.log(`FAIL ${id} ${name}: ${fails.join('; ')}`);
  }
}
process.exit(failed ? 1 : 0);
