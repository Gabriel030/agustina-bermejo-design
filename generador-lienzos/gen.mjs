import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '../especificacion/lib.mjs';
import { inPage } from './inpage.mjs';
import { extract, measure } from './interact.mjs';
import { drawFlow } from './flowdraw.mjs';
import { makeEncoder } from './imgs.mjs';
import { captureAnatomy, measureRows, chunkRows, tableBoard, imageBoard, TABLE_CSS, COL_W } from './anat.mjs';

const GEN_VERSION = 5;
const COL_MAXH = 3700;
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const ROLE_ID = opt('role', 'alumno');
const FORCE = opt('force', false);
const ONLY = opt('only', null) ? new RegExp(opt('only')) : null;
const POOL = +opt('pool', 6);
const IMG = opt('img', 'data');
const WITH_ANAT = !opt('no-anat', false);
const WITH_AUTO = !opt('no-auto', false);
const UC_ARG = opt('usecase', null);
const ALL_UC = !!opt('all-usecases', false);
const WITH_COMPONENTS = !!opt('components', false);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const DESIGN = path.resolve(HERE, '..');
const PROTO = `${DESIGN}/prototipos`;
const OUT = path.resolve(opt('out', `${HERE}/build-${ROLE_ID}`));
const CACHE = path.resolve(opt('cache', `${HERE}/cache-${ROLE_ID}`));
const REGISTRY = path.resolve(opt('registry', `${DESIGN}/indice-lienzos.json`));
const META = `${CACHE}/meta`, CIMG = `${CACHE}/img`, CANAT = `${CACHE}/anat`;
for (const d of [OUT, META, CIMG, CANAT]) fs.mkdirSync(d, { recursive: true });
const EXEC = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FONTS = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';
const DW = 1280, MW = 390, MS = 2;
if (!UC_ARG && !ALL_UC && !WITH_COMPONENTS) { console.log('Uso: node gen.mjs --role alumno (--usecase id[,id] | --all-usecases | --components) [--out dir] [--cache dir] [--only regex] [--force] [--no-anat] [--no-auto] [--img data|file] [--pool n] [--registry file]'); process.exit(1); }
const mod = await import(`./roles/${ROLE_ID}.mjs`);
const { COMPONENTS, AREAS } = mod;
const SCREENS = mod.SCREENS.map((s) => ({ ...s }));
const { FLOWS } = await import(`./roles/${ROLE_ID}.flows.mjs`);
const { makeResolver } = await import(`./roles/${ROLE_ID}.dest.mjs`);
const { USECASES, matchesRoute } = await import(`./roles/${ROLE_ID}.usecases.mjs`);
const ROLE = { id: ROLE_ID, label: ROLE_ID[0].toUpperCase() + ROLE_ID.slice(1), file: `${ROLE_ID}/index.html` };
const ROLE_LABEL = ROLE.label;

const H = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\{\{/g, '&#123;&#123;');
const MODES = [['dl', 'escritorio claro', DW, false], ['dd', 'escritorio oscuro', DW, true], ['ml', 'móvil claro', MW, false], ['md', 'móvil oscuro', MW, true]];
const stemOf = (k, m) => `${ROLE_ID}-${k}-${m}`;
const report = { prefail: [], errors: [], detected: [], auto: [], orphans: [] };

const protoSrc = fs.readFileSync(`${PROTO}/${ROLE.file}`, 'utf8');
const protoRoutes = new Set([...protoSrc.matchAll(/['"`]#([a-z0-9][a-z0-9-]*)['"`]/g)].map((m) => m[1]));

if (WITH_AUTO && mod.AUTO_AREAS) {
  const labels = new Map([...protoSrc.matchAll(/\['#([a-z0-9][a-z0-9-]*)',\s*'([^']+)'\]/g)].map((m) => [m[1], m[2]]));
  for (const [route, label] of labels) {
    if (SCREENS.some((s) => s.h === route)) continue;
    const area = (mod.AUTO_AREAS.find(([re]) => re.test(route)) || [null, AREAS[0].id])[1];
    let k = route;
    while (SCREENS.some((s) => s.k === k)) k += '-x';
    SCREENS.push({ k, h: route, t: label, area, st: `Estado nuevo del prototipo: #${route}`, pre: [], auto: true });
    report.auto.push(route);
  }
}
const SCREENS_ALL = SCREENS;
const resolve = makeResolver(SCREENS_ALL);
const scrBy = (k) => SCREENS_ALL.find((s) => s.k === k);

const caseScreens = (uc) => SCREENS_ALL.filter((s) => uc.rutas.some((r) => matchesRoute(r, s)));
const assigned = new Set();
for (const uc of USECASES) for (const s of caseScreens(uc)) assigned.add(s.k);
report.orphans = SCREENS_ALL.filter((s) => !assigned.has(s.k)).map((s) => `${s.k} (#${s.h})`);

const selectedUC = ALL_UC ? USECASES : UC_ARG ? String(UC_ARG).split(',').map((id) => { const u = USECASES.find((x) => x.id === id); if (!u) throw new Error(`caso de uso desconocido: ${id}`); return u; }) : [];

const flowOf = (uc) => (uc.flujo ? structuredClone(FLOWS.find((f) => f.id === uc.flujo)) : null);
const flowScreens = (f) => (f ? f.nodes.flatMap((n) => (n.type === 'screen' ? [n.ref] : n.type === 'pending' ? SCREENS_ALL.filter((s) => n.routes.includes(s.h) && !s.pre.length).map((s) => s.k) : [])) : []);
const ucScreens = (uc) => {
  const f = flowOf(uc);
  const base = caseScreens(uc);
  const extra = flowScreens(f).map(scrBy).filter((s) => s && protoRoutes.has(s.h) && !base.includes(s) && f.nodes.some((n) => n.type === 'pending' && n.routes.includes(s.h)));
  const list = [...base, ...extra];
  return ONLY ? list.filter((s) => ONLY.test(s.k)) : list;
};

const mkCanvas = (id, title) => ({ id, title, dir: `${OUT}/${id}`, proj: `${OUT}/${id}/project`, pages: [], boards: {}, order: [], notes: {}, sizes: {}, extra: new Set() });
const wrapDoc = (title, w, h, html, css) => `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<title>${H(title)}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="${FONTS}">
<style>
body{margin:0}${css ? '\n' + css : ''}
</style>
</helmet>
${html}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>
</body>
</html>
`;

const hash36 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36).slice(0, 4); };
function compact(html, name) {
  const re = / style="([^"]*)"/g;
  const counts = new Map();
  for (const m of html.matchAll(re)) counts.set(m[1], (counts.get(m[1]) || 0) + 1);
  const map = new Map(); let n = 0;
  const prefix = `q${hash36(name)}`;
  for (const [s, c] of counts) if (c >= 2 && s.length >= 22 && !/[&{}<>]/.test(s)) map.set(s, `${prefix}${(n++).toString(36)}`);
  const css = [...map].map(([s, c]) => `.${c}{${s}}`).join('');
  return { html: html.replace(re, (all, s) => (map.has(s) ? ` class="${map.get(s)}"` : all)), css };
}

function writeBoard(cv, name, title, w, h, html, css = '') {
  const c = compact(html, name);
  const file = `${cv.proj}/${name}.dc.html`;
  fs.writeFileSync(file, wrapDoc(title, w, h, c.html, css + c.css));
  cv.sizes[`${name}.dc.html`] = fs.statSync(file).size;
  return cv.sizes[`${name}.dc.html`];
}

const imgSrc = (cv, name, buf) => {
  if (IMG === 'file') {
    fs.mkdirSync(`${cv.proj}/img`, { recursive: true });
    fs.writeFileSync(`${cv.proj}/img/${name}.webp`, buf);
    cv.extra.add(`img/${name}.webp`);
    return `./img/${name}.webp`;
  }
  return `data:image/webp;base64,${buf.toString('base64')}`;
};

async function runPre(page, pre, tag) {
  for (const a of pre || []) {
    try {
      if (typeof a === 'string') await page.locator(a).first().click({ timeout: 3500 });
      else if (a.fill) await page.locator(a.fill[0]).first().fill(a.fill[1], { timeout: 3500 });
      else if (a.check) await page.locator(a.check).first().check({ timeout: 3500 });
      else if (a.file) await page.locator(a.file[0]).first().setInputFiles(a.file[1], { timeout: 3500 });
      else if (a.js) await page.evaluate(a.js);
      else if (a.hash) await page.evaluate((h) => { location.hash = h; }, a.hash);
      else if (a.wait) await page.waitForTimeout(a.wait);
    } catch (e) { report.prefail.push(`${tag}: ${JSON.stringify(a)}: ${e.message.split('\n')[0]}`); }
    await page.waitForTimeout(200);
  }
}

async function open(browser, hash, pre, width, dark, noTimers, tag) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 800 }, locale: 'es-AR', reducedMotion: 'reduce' });
  await ctx.addInitScript(({ dark, noTimers }) => {
    try { localStorage.setItem('ab-theme', dark ? 'dark' : 'light'); } catch {}
    if (noTimers) { const st = window.setTimeout; window.setTimeout = (f, t, ...a) => (t === 1800 || t === 2200 ? 0 : st(f, t, ...a)); }
  }, { dark, noTimers: !!noTimers });
  const page = await ctx.newPage();
  await page.goto(`file://${PROTO}/${ROLE.file}#${hash}`);
  await page.waitForTimeout(400);
  await page.evaluate(() => document.fonts.ready);
  if (dark) await page.evaluate(() => { try { if (typeof S !== 'undefined') S.theme = 'dark'; } catch {} document.documentElement.setAttribute('data-theme', 'dark'); });
  await runPre(page, pre, tag);
  await page.waitForTimeout(250);
  await page.evaluate(() => { document.querySelectorAll('details.demo').forEach((e) => e.remove()); document.querySelectorAll('*').forEach((e) => { if (getComputedStyle(e).position === 'sticky') e.style.setProperty('position', 'static', 'important'); }); window.scrollTo(0, 0); });
  return { page, ctx };
}

const browser = await chromium.launch({ executablePath: fs.existsSync(EXEC) ? EXEC : undefined, headless: true });
const enc = await makeEncoder(browser);

async function pool(items, n, fn) {
  const res = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; try { res[k] = await fn(items[k], k); } catch (e) { res[k] = { error: e.message.split('\n')[0] }; report.errors.push(`${items[k].tag || items[k].k || k}: ${e.message.split('\n')[0]}`); } } }));
  return res;
}


const imgPath = (stem, kind) => `${CIMG}/${stem}.${kind}.webp`;

async function captureScreen(scr, mode) {
  const [m, label, w, dark] = mode;
  const stem = stemOf(scr.k, m);
  const metaFile = `${META}/${stem}.json`;
  const isM = w === MW;
  if (!FORCE && fs.existsSync(metaFile)) {
    const c = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
    if (c.v === GEN_VERSION && fs.existsSync(c.htmlFile)) return c;
  }
  const pre = isM && scr.mpre ? scr.mpre : scr.pre;
  const { page, ctx } = await open(browser, scr.h, pre, w, dark, scr.noTimers, stem);
  let inter = null;
  if (m === 'dl') inter = await page.evaluate(extract);
  const r = await page.evaluate(inPage);
  let html = r.html, h = r.h;
  if (r.stats.clip) { h = r.stats.clip; html = `<div style="position: relative; width: ${w}px; height: ${h}px; overflow: hidden">${html}</div>`; }
  let full = null, thumb = null;
  if (m === 'dl') {
    const png = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: w, height: h } });
    full = await enc.encode(png, { q: 0.62, maxW: DW });
    thumb = await enc.encode(png, { q: 0.72, maxW: 420, cropH: 960, refW: DW });
    fs.writeFileSync(imgPath(stem, 'full'), full.buf);
    fs.writeFileSync(imgPath(stem, 'thumb'), thumb.buf);
  }
  await ctx.close();
  const title = isM ? `${scr.t} · ${label} (390 px, ampliado ×${MS})` : `${scr.t} · ${label}`;
  let bw = w, bh = h, boardHtml = html;
  if (isM) {
    bw = w * MS; bh = h * MS;
    boardHtml = `<div style="position: relative; width: ${bw}px; height: ${bh}px; overflow: hidden"><div style="position: absolute; left: 0; top: 0; width: ${w}px; height: ${h}px; transform: scale(${MS}); transform-origin: 0 0">${html}</div></div>`;
  }
  const htmlFile = `${META}/${stem}.html`;
  fs.writeFileSync(htmlFile, boardHtml);
  const meta = { v: GEN_VERSION, stem, k: scr.k, m, w: bw, h: bh, nw: w, nh: h, clip: !!r.stats.clip, title, inter, htmlFile, full: full && { w: full.w, h: full.h }, thumb: thumb && { w: thumb.w, h: thumb.h } };
  fs.writeFileSync(metaFile, JSON.stringify(meta));
  return meta;
}

const needed = new Map();
const addNeeded = (s) => { if (s && !needed.has(s.k)) needed.set(s.k, s); };
for (const uc of selectedUC) {
  for (const s of ucScreens(uc)) addNeeded(s);
  if (!ONLY) for (const k of flowScreens(flowOf(uc))) addNeeded(scrBy(k));
}
const t0 = Date.now();
const M = {};
{
  const jobs = [];
  for (const scr of needed.values()) for (const mode of MODES) jobs.push({ scr, mode, tag: stemOf(scr.k, mode[0]) });
  const metas = await pool(jobs, POOL, (j) => captureScreen(j.scr, j.mode));
  for (const m of metas) if (m && !m.error) M[m.stem] = m;
  console.log(`capturas: ${Object.keys(M).length}/${jobs.length} en ${(Date.now() - t0) / 1000}s`);
}
const dl = (k) => M[stemOf(k, 'dl')];

const A = {};
if (WITH_ANAT && selectedUC.length) {
  const ta = Date.now();
  const want = new Map();
  for (const uc of selectedUC) for (const s of ucScreens(uc)) want.set(s.k, s);
  const ajobs = [];
  for (const scr of want.values()) for (const vw of [1280, 390]) ajobs.push({ scr, vw, tag: `${scr.k}-${vw}` });
  const ares = await pool(ajobs, Math.max(2, Math.min(POOL, 4)), (j) => captureAnatomy(browser, enc, ROLE_ID, j.scr, j.vw, { dir: CANAT, force: FORCE, runPre }));
  ajobs.forEach((j, i) => { if (ares[i] && !ares[i].error) { (A[j.scr.k] = A[j.scr.k] || {})[j.vw] = ares[i]; } });
  console.log(`anatomía: ${ares.filter((x) => x && !x.error).length}/${ajobs.length} en ${(Date.now() - ta) / 1000}s`);
}

const emitScreen = (cv, meta) => writeBoard(cv, meta.stem, meta.title, meta.w, meta.h, fs.readFileSync(meta.htmlFile, 'utf8'));
const link = (k) => `${stemOf(k, 'dl')}.dc.html`;


function groupItems(items, hasDialog) {
  let list = items.filter((i) => i.rect.w > 2 && i.rect.h > 2);
  if (hasDialog) list = list.filter((i) => i.inDialog);
  const groups = new Map();
  for (const it of list) {
    const groupable = (it.act && it.tag === 'button') || it.tag === 'tr' || (it.tag === 'a' && /\brow\b/.test(it.cname)) || it.cls === 'looks-no' && /\brow\b/.test(it.cname) || (it.tag === 'a' && it.inNav && /nav-item/.test(it.cname)) || (it.tag === 'a' && it.inMenu);
    const key = groupable ? [it.cls, it.tag, it.act || (it.dh ? 'dh' : it.inMenu ? 'menu' : 'x'), it.parentSig].join('|') : `u${groups.size}-${it.tag}-${Math.round(it.rect.x)}-${Math.round(it.rect.y)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(it);
  }
  const out = [];
  for (const members of groups.values()) {
    const x1 = Math.min(...members.map((m) => m.rect.x)), y1 = Math.min(...members.map((m) => m.rect.y));
    const x2 = Math.max(...members.map((m) => m.rect.x + m.rect.w)), y2 = Math.max(...members.map((m) => m.rect.y + m.rect.h));
    out.push({ members, rect: { x: x1, y: y1, w: x2 - x1, h: y2 - y1 } });
  }
  out.sort((a, b) => a.rect.y - b.rect.y || a.rect.x - b.rect.x);
  return out.slice(0, 44);
}

const TYPE_STYLE = {
  nav: ['Navega', '#c2410c'], state: ['Cambia estado', '#1d4ed8'], dialog: ['Abre diálogo', '#7e22ce'], menu: ['Abre menú', '#0f766e'], popover: ['Ayuda', '#0f766e'],
  action: ['Acción', '#b45309'], field: ['Campo', '#475569'], none: ['Sin acción', '#6b7280'], 'looks-no': ['Parece clickeable, no lo es', '#b91c1c'], 'hidden-yes': ['Clickeable, no lo parece', '#0e7490']
};

function describeGroup(g) {
  const res = g.members.map((m) => ({ m, r: resolve(m) }));
  const first = res[0].r;
  const n = g.members.length;
  const type = first.type;
  const subs = n > 1 ? res.slice(0, 7).map((x) => `${x.m.text || x.m.v || x.m.dh || '·'} → ${x.r.to && M[stemOf(x.r.to, 'dl')] ? scrBy(x.r.to).t : x.r.text}`) : [];
  let name = n > 1 ? `${n} elementos: ${g.members.slice(0, 4).map((x) => x.text || x.v).filter(Boolean).join(' · ')}${n > 4 ? '…' : ''}` : (g.members[0].text || g.members[0].itype || g.members[0].tag);
  if (!name) name = g.members[0].tag;
  const text = n > 1 && first.type === 'nav' ? `Cada uno navega a su ruta (${n})` : first.text;
  const tos = [...new Set(res.map((x) => x.r.to).filter(Boolean))];
  return { type, name, text, subs, tos, more: n > 7 ? n - 7 : 0 };
}

const AREA_OF_PLACEHOLDER = 0;
function makeIntBoard(cv, scr) {
  const d = dl(scr.k); if (!d) return null;
  const inter = d.inter || { items: [], comps: [], dialog: false, hash: '' };
  const groups = groupItems(inter.items, inter.dialog);
  const descs = groups.map(describeGroup);
  const stem = `${ROLE_ID}-${scr.k}-int`;
  let markers = '';
  groups.forEach((g, i) => {
    const t = descs[i].type;
    const col = t === 'looks-no' ? '#dc2626' : t === 'hidden-yes' ? '#0891b2' : '#ff6b1a';
    const dash = t === 'looks-no' ? 'dashed' : 'solid';
    const r = g.rect;
    markers += `<div aria-hidden="true" style="position: absolute; left: ${Math.round(r.x) - 2}px; top: ${Math.round(r.y) - 2}px; width: ${Math.round(r.w) + 4}px; height: ${Math.round(r.h) + 4}px; box-sizing: border-box; border: 2px ${dash} ${col}; border-radius: 6px; background: ${col}1a; pointer-events: none"></div>`;
    markers += `<div aria-hidden="true" style="position: absolute; left: ${Math.max(0, Math.round(r.x) - 12)}px; top: ${Math.max(0, Math.round(r.y) - 12)}px; min-width: 24px; height: 24px; padding: 0 5px; box-sizing: border-box; border-radius: 12px; background: ${col}; color: #ffffff; font: 800 13px/24px Manrope, sans-serif; text-align: center; pointer-events: none; box-shadow: 0 0 0 2px #ffffff">${i + 1}</div>`;
  });
  let rows = '';
  descs.forEach((dsc, i) => {
    const [tl, tc] = TYPE_STYLE[dsc.type] || TYPE_STYLE.none;
    const col = dsc.type === 'looks-no' ? '#dc2626' : dsc.type === 'hidden-yes' ? '#0891b2' : '#ff6b1a';
    const tos = dsc.tos.filter((k) => M[stemOf(k, 'dl')]).slice(0, 3).map((k) => `<a href="${link(k)}" style="color: #1d4ed8; font-weight: 700">${H(scrBy(k).t)}</a>`).join(' · ');
    rows += `<div style="display: flex; gap: 10px; padding: 9px 0; border-top: 1px solid #e5e7eb"><div style="flex: none; width: 24px; height: 24px; border-radius: 12px; background: ${col}; color: #ffffff; font: 800 12px/24px Manrope, sans-serif; text-align: center">${i + 1}</div><div style="flex: 1; min-width: 0"><div style="font-size: 13px; font-weight: 700; color: #111827">${H(dsc.name)} <span style="font-weight: 700; font-size: 11px; color: ${tc}; text-transform: uppercase; letter-spacing: 0.04em; margin-left: 4px">${tl}</span></div><div style="font-size: 12px; line-height: 17px; color: #374151; margin-top: 2px">${H(dsc.text)}</div>${dsc.subs.map((s) => `<div style="font-size: 11.5px; line-height: 16px; color: #4b5563; margin-top: 2px">· ${H(s)}</div>`).join('')}${dsc.more ? `<div style="font-size: 11.5px; color: #4b5563">· y ${dsc.more} más</div>` : ''}${tos ? `<div style="font-size: 12px; margin-top: 3px">Ir a: ${tos}</div>` : ''}</div></div>`;
  });
  if (!rows) rows = '<div style="font-size: 13px; color: #4b5563; padding: 9px 0">Sin elementos interactivos detectados.</div>';
  const compsTxt = inter.comps.map((c) => `${c.name} ×${c.n}`).join(' · ');
  const modesLinks = MODES.map(([m, l]) => `<a href="${stemOf(scr.k, m)}.dc.html" style="color: #1d4ed8; font-weight: 700">${l}</a>`).join(' · ');
  const area = AREA_OF[scr.area];
  const est = 560 + descs.reduce((a, x) => a + 50 + Math.ceil(x.text.length / 62) * 17 + x.subs.length * 17 + (x.tos.length ? 20 : 0), 0);
  const boardH = Math.max(d.h, est);
  const ml = M[stemOf(scr.k, 'ml')];
  const anatTxt = WITH_ANAT ? 'Anatomía con medidas, tamaños de cajas y tabla de componentes en la página Anatomía de este lienzo (escritorio y móvil).' : 'No generada en esta corrida.';
  const ficha = `<div style="position: absolute; left: ${DW + 40}px; top: 0; width: 600px; height: ${boardH}px; box-sizing: border-box; padding: 22px 24px; background: #ffffff; border: 1px solid #d1d5db; border-radius: 12px; font-family: Manrope, sans-serif; color: #111827; overflow: hidden">
<div style="font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #6b7280">Ficha de la pantalla</div>
<div style="font-size: 20px; line-height: 26px; font-weight: 800; margin-top: 4px">${H(scr.t)}</div>
<div style="display: grid; grid-template-columns: 112px 1fr; gap: 5px 12px; margin-top: 12px; font-size: 12.5px; line-height: 17px">
<div style="color: #6b7280; font-weight: 700">Ruta hash</div><div style="font-family: ui-monospace, Menlo, monospace">#${H(scr.h)}${scr.pre.length ? ' + interacción previa' : ''}</div>
<div style="color: #6b7280; font-weight: 700">Área</div><div>${H(area.name)}</div>
<div style="color: #6b7280; font-weight: 700">Estado</div><div>${H(scr.st)}</div>
<div style="color: #6b7280; font-weight: 700">Viewport</div><div>Escritorio ${DW} × ${d.nh} px · Móvil ${MW} × ${ml ? ml.nh : '—'} px (se muestra ampliado ×${MS})</div>
<div style="color: #6b7280; font-weight: 700">Modos</div><div>${modesLinks}</div>
<div style="color: #6b7280; font-weight: 700">Componentes</div><div>${H(compsTxt)}</div>
<div style="color: #6b7280; font-weight: 700">Especificación</div><div style="color: #92400e">${H(anatTxt)}</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; font-size: 11.5px; font-weight: 700"><span style="color: #ff6b1a">● Elemento clickeable</span><span style="color: #dc2626">● Parece clickeable y no lo es</span><span style="color: #0891b2">● Es clickeable y no lo parece</span></div>
<div style="font-size: 14px; font-weight: 800; margin: 14px 0 4px">Elemento → Destino</div>
${rows}
</div>`;
  const fullBuf = fs.readFileSync(imgPath(d.stem, 'full'));
  const shot = `<img src="${imgSrc(cv, d.stem + '-full', fullBuf)}" alt="Captura de ${H(scr.t)}" width="${DW}" height="${d.h}" style="display: block; width: ${DW}px; height: ${d.h}px">`;
  const html = `<div style="position: relative; width: ${DW + 40 + 600}px; height: ${boardH}px; font-family: Manrope, sans-serif"><div style="position: absolute; left: 0; top: 0; width: ${DW}px; height: ${d.h}px">${shot}</div>${markers}${ficha}</div>`;
  const size = writeBoard(cv, stem, `${scr.t} · interacciones y ficha`, DW + 40 + 600, boardH, html);
  return { stem, w: DW + 40 + 600, h: boardH, n: groups.length, size };
}
const AREA_OF = Object.fromEntries(AREAS.map((a) => [a.id, a]));

const GAP = 100, START = 640, ROWGAP = 320;
const addBoard = (cv, stem, x, y, w, h, title, page, extra = {}) => { const f = `${stem}.dc.html`; cv.boards[f] = { x, y, w, h, title, page, ...extra }; cv.order.push(f); };
const MWD = MW * MS;
const colX = [0, DW + GAP, 2 * DW + 2 * GAP, 2 * DW + MWD + 3 * GAP];
const VW = { 1280: ['escritorio 1280 px', 'd', 2], 390: ['móvil 390 px', 'm', 2.5] };

const REGLAS = new Map();
{
  const f = `${DESIGN}/relevamiento/reglas-y-condicionales.md`;
  if (fs.existsSync(f)) for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    const c = line.split('|').map((x) => x.trim());
    if (/^[A-Z]{1,2}\d+$/.test(c[1] || '') && c.length > 8) REGLAS.set(c[1], { id: c[1], flujo: c[2], condicion: c[3], si: c[4], no: c[5], dibujado: c[c.length - 2] });
  }
}
const registry = fs.existsSync(REGISTRY) ? JSON.parse(fs.readFileSync(REGISTRY, 'utf8')) : { indiceGeneral: null, lienzos: [] };
const regOf = (rol, caso) => registry.lienzos.find((x) => x.rol === rol && x.caso === caso);

let mpage = null;
const measureHtml = async (html, w, css = '') => {
  if (!mpage) mpage = await (await browser.newContext({ viewport: { width: w, height: 900 } })).newPage();
  await mpage.setViewportSize({ width: w, height: 900 });
  await mpage.setContent(`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>body{margin:0}${css}</style></head><body>${html}</body></html>`);
  await mpage.evaluate(() => document.fonts.ready);
  return mpage.evaluate(() => Math.ceil(document.body.getBoundingClientRect().height));
};

const finish = (cv, extraManifest) => {
  const created = { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') };
  const canvas = { v: 3, createdOnFiles: created, title: cv.title, launch: { view: 'canvas', page: cv.pages[0].id }, pages: cv.pages, boards: cv.boards, order: cv.order, notes: cv.notes, designSystems: [] };
  fs.writeFileSync(`${cv.proj}/canvas.json`, JSON.stringify(canvas, null, 1));
  const keep = cv.order.filter((f) => fs.existsSync(`${cv.proj}/${f}`));
  const batches = []; let cur = { files: ['canvas.json'], bytes: fs.statSync(`${cv.proj}/canvas.json`).size };
  for (const f of [...keep, ...cv.extra]) {
    const sz = fs.statSync(`${cv.proj}/${f}`).size;
    if (cur.files.length >= 140 || cur.bytes + sz > 11e6) { batches.push(cur); cur = { files: [], bytes: 0 }; }
    cur.files.push(f); cur.bytes += sz;
  }
  batches.push(cur);
  fs.writeFileSync(`${cv.dir}/batches.json`, JSON.stringify(batches.map((b) => ({ n: b.files.length, mb: +(b.bytes / 1e6).toFixed(2), files: b.files })), null, 1));
  const sizes = Object.values(cv.sizes);
  const grp = {};
  for (const [f, s] of Object.entries(cv.sizes)) {
    const g = /-(dl|dd|ml|md)\.dc\.html$/.test(f) ? 'pantalla-' + f.match(/-(dl|dd|ml|md)\.dc\.html$/)[1] : /-int\./.test(f) ? 'interacciones' : /-flow-/.test(f) ? 'flujo' : /-comp-/.test(f) ? 'componente' : /-anat-/.test(f) ? 'anatomía' : /-tab-/.test(f) ? 'anatomía-tabla' : 'otro';
    (grp[g] = grp[g] || []).push(s);
  }
  const pageHeights = {};
  for (const b of Object.values(cv.boards)) pageHeights[b.page] = Math.max(pageHeights[b.page] || 0, b.y + b.h);
  const stats = { archivos: sizes.length + cv.extra.size + 1, boards: cv.order.length, bytesTotal: sizes.reduce((a, b) => a + b, 0), lotes: batches.map((b) => `${b.files.length}/${(b.bytes / 1e6).toFixed(1)}MB`), paginas: cv.pages.map((p) => `${p.id}=${Math.round(pageHeights[p.id] || 0)}`).join(' '), porGrupo: Object.fromEntries(Object.entries(grp).map(([g, v]) => [g, { n: v.length, total: v.reduce((a, b) => a + b, 0), medio: Math.round(v.reduce((a, b) => a + b, 0) / v.length), max: Math.max(...v) }])) };
  const manifest = { rol: ROLE_ID, titulo: cv.title, canvas: cv.id, generado: new Date().toISOString(), ...extraManifest, ...stats };
  fs.writeFileSync(`${cv.dir}/manifest.json`, JSON.stringify(manifest, null, 1));
  if (stats.archivos > 512) console.log(`AVISO: ${cv.title} excede el tope de 512 archivos (${stats.archivos})`);
  return manifest;
};

const titleNote = (cv, page, text, maxW, desc) => {
  cv.notes[`t-${page}`] = { x: 0, y: 0, text, kind: 'title1', maxW, page };
  if (desc) cv.notes[`l-${page}`] = { x: 0, y: 190, text: desc, w: 1700, size: 'm', fill: 'gray', page };
};

async function buildCase(uc) {
  const cv = mkCanvas(`${ROLE_ID}-${uc.id}`, `Agustina Bermejo — ${ROLE_LABEL} · ${uc.titulo}`);
  fs.rmSync(cv.dir, { recursive: true, force: true }); fs.mkdirSync(cv.proj, { recursive: true });
  const scrs = ucScreens(uc).filter((s) => dl(s.k));
  const inCase = new Set(scrs.map((s) => s.k));
  const flow = flowOf(uc);
  let flowInfo = null;
  if (flow) {
    for (const n of flow.nodes) {
      if (n.type !== 'pending' || !n.routes.length) continue;
      const s = SCREENS_ALL.find((x) => n.routes.includes(x.h) && !x.pre.length && dl(x.k));
      if (s && protoRoutes.has(s.h)) { n.type = 'screen'; n.ref = s.k; n.wasPending = true; report.detected.push(`${uc.titulo}: ${n.label} -> #${s.h}`); }
    }
    const thumbCache = {};
    const thumb = (k) => {
      const d = dl(k); if (!d || !d.thumb) return null;
      if (!thumbCache[k]) thumbCache[k] = { src: imgSrc(cv, d.stem + '-thumb', fs.readFileSync(imgPath(d.stem, 'thumb'))), w: d.thumb.w, h: d.thumb.h };
      return thumbCache[k];
    };
    const r = drawFlow(flow, { M, stemOf, SCREENS: SCREENS_ALL, H, link, thumb, hasBoard: (k) => inCase.has(k) });
    writeBoard(cv, `${ROLE_ID}-flow-${flow.id}`, `Flujo · ${flow.title}`, r.w, r.h, r.html);
    flowInfo = { stem: `${ROLE_ID}-flow-${flow.id}`, w: r.w, h: r.h, missing: r.missing, title: flow.title, intro: flow.intro };
  }
  const pendientes = flowInfo ? flowInfo.missing : [];

  const P = { resumen: 'resumen', flujo: 'flujo', pantallas: 'pantallas', anat: 'anatomia', inter: 'interacciones' };
  const pages = [['resumen', 'Resumen'], ['flujo', 'Flujo'], ['pantallas', 'Pantallas'], ['anatomia', 'Anatomía'], ['interacciones', 'Interacciones']];
  for (const [id, name] of pages) cv.pages.push({ id, name });

  titleNote(cv, P.pantallas, `${uc.titulo} · pantallas`, 5200, `Cada fila es una pantalla o estado de este caso de uso: escritorio claro, escritorio oscuro, móvil claro y móvil oscuro. Los móviles de 390 px se muestran ampliados ×${MS} para que se lean (las medidas siguen siendo las de 390 px). El mapa de interacciones está en la página Interacciones y las medidas en la página Anatomía.`);
  let y = START;
  for (const scr of scrs) {
    const bs = MODES.map(([m]) => M[stemOf(scr.k, m)]).filter(Boolean);
    const rowH = Math.max(...bs.map((b) => b.h));
    cv.notes[`n-${scr.k}`] = { x: 0, y: y - 170, text: `${scr.t}  ·  #${scr.h}  ·  ${scr.st}${scr.auto ? '  ·  estado nuevo del prototipo' : ''}`, w: 1700, size: 'm', bold: true, fill: 'orange', page: P.pantallas };
    MODES.forEach(([m], i) => {
      const b = M[stemOf(scr.k, m)]; if (!b) return;
      emitScreen(cv, b);
      addBoard(cv, b.stem, colX[i], y, b.w, b.h, b.title, P.pantallas, b.clip || b.nw === MW ? {} : { expand: 'fill' });
    });
    y += rowH + ROWGAP;
  }

  titleNote(cv, P.inter, `${uc.titulo} · interacciones`, 2000, 'Por pantalla: la captura con los elementos clickeables numerados (naranja), los que parecen clickeables y no lo son (rojo punteado) y los que lo son sin parecerlo (cian), y la ficha con la tabla Elemento → Destino.');
  y = START;
  for (const scr of scrs) {
    const ib = makeIntBoard(cv, scr); if (!ib) continue;
    cv.notes[`i-${scr.k}`] = { x: 0, y: y - 170, text: `${scr.t}  ·  #${scr.h}`, w: 1700, size: 'm', bold: true, fill: 'orange', page: P.inter };
    addBoard(cv, ib.stem, 0, y, ib.w, ib.h, `${scr.t} · interacciones y ficha`, P.inter, { is_interactive: true });
    y += ib.h + ROWGAP;
  }

  let anatCount = 0;
  if (WITH_ANAT) {
    titleNote(cv, P.anat, `${uc.titulo} · anatomía`, 4600, 'Por pantalla, escritorio (1280 px) y móvil (390 px, imagen ampliada ×2): la captura con el overlay de medidas (contornos por tipo, cotas de ancho y alto, padding verde, gap naranja, números de llamada) y, a la derecha, la tabla de todos los componentes que la componen (nº, componente real, medidas, tipografía, tokens). Si la tabla no entra, sigue en boards contiguos. Modo claro; el oscuro hereda las mismas medidas.');
    y = START;
    for (const scr of scrs) {
      for (const vw of [1280, 390]) {
        const res = A[scr.k] && A[scr.k][vw]; if (!res) continue;
        const [vwLabel, suf, sc] = VW[vw];
        const mm = await measureRows(mpage || (await (async () => { await measureHtml('', 2000); return mpage; })()), res.items);
        const chunks = chunkRows(mm, COL_MAXH);
        const first = chunks.slice(0, 2), rest = chunks.slice(2);
        const src = imgSrc(cv, `${ROLE_ID}-${scr.k}-anat-${suf}`, fs.readFileSync(res.webpFile));
        const ib = imageBoard(scr, vwLabel, res, src, sc, first);
        const stem = `${ROLE_ID}-${scr.k}-anat-${suf}`;
        writeBoard(cv, stem, `${scr.t} · anatomía ${vwLabel}`, ib.w, ib.h, ib.html, TABLE_CSS);
        addBoard(cv, stem, 0, y, ib.w, ib.h, `${scr.t} · anatomía ${vwLabel}`, P.anat);
        cv.notes[`a-${scr.k}-${suf}`] = { x: 0, y: y - 170, text: `${scr.t}  ·  #${scr.h}  ·  ${vwLabel}  ·  ${res.items.length} grupos de elementos`, w: 1700, size: 'm', bold: true, fill: 'orange', page: P.anat };
        let rowH = ib.h, x = ib.w + GAP;
        const groupsOf = [];
        for (let i = 0; i < rest.length; i += 3) groupsOf.push(rest.slice(i, i + 3));
        groupsOf.forEach((g, i) => {
          const tb = tableBoard(scr, vwLabel, g, i, groupsOf.length);
          const ts = `${ROLE_ID}-${scr.k}-tab-${suf}${i + 1}`;
          writeBoard(cv, ts, `${scr.t} · tabla ${vwLabel} (continuación)`, tb.w, tb.h, tb.html, TABLE_CSS);
          addBoard(cv, ts, x, y, tb.w, tb.h, `${scr.t} · tabla ${vwLabel} (continuación ${i + 1}/${groupsOf.length})`, P.anat);
          x += tb.w + GAP; rowH = Math.max(rowH, tb.h);
        });
        y += rowH + ROWGAP; anatCount++;
      }
    }
  } else titleNote(cv, P.anat, `${uc.titulo} · anatomía`, 2000, 'La anatomía no se generó en esta corrida (--no-anat).');

  if (flowInfo) {
    titleNote(cv, P.flujo, `${uc.titulo} · flujo`, 6400, 'Diagrama con decisiones (rombos azules) y bucles de reintento (naranja punteado). Dos tipos de pendiente: ámbar = estado no dibujado en el prototipo; violeta = regla a confirmar con el dueño. Cuando el prototipo ya tiene la ruta de un nodo pendiente, el nodo pasa a ser la pantalla enlazada (Play abre el board).');
    addBoard(cv, flowInfo.stem, 0, START, flowInfo.w, flowInfo.h, `Flujo · ${flowInfo.title}`, P.flujo, { is_interactive: true });
  } else {
    titleNote(cv, P.flujo, `${uc.titulo} · flujo`, 2000, 'Este caso de uso no tiene un diagrama de decisiones propio todavía: es navegación entre las pantallas de la página Pantallas. Cuando se relevan sus decisiones y bucles, el diagrama va en esta página.');
  }

  const nb = (uc.vecinos || []).map((id) => { const u = USECASES.find((x) => x.id === id); if (!u) return ''; const r = regOf(uc.rol, id); return `<li style="margin: 4px 0">${r && r.url ? `<a href="${H(r.url)}" style="color: #1d4ed8; font-weight: 700">${H(`${ROLE_LABEL} · ${u.titulo}`)}</a>` : `<b>${H(`${ROLE_LABEL} · ${u.titulo}`)}</b> <span style="color: #6b7280">(lienzo aún no publicado)</span>`}</li>`; }).join('');
  const rules = (uc.reglas || []).map((id) => REGLAS.get(id)).filter(Boolean).map((r) => `<div style="padding: 10px 0; border-top: 1px solid #e5e7eb"><div style="font-size: 14px; font-weight: 800"><span style="font-family: ui-monospace, Menlo, monospace; color: #7c3aed">${H(r.id)}</span> · ${H(r.flujo)}</div><div style="font-size: 13px; line-height: 19px; color: #374151; margin-top: 2px">${H(r.condicion)}</div><div style="font-size: 12.5px; line-height: 18px; color: #4b5563; margin-top: 2px"><b>Si se cumple:</b> ${H(r.si)} · <b>Si no:</b> ${H(r.no)}</div><div style="font-size: 12px; color: #92400e; margin-top: 2px">¿Dibujado en el prototipo? ${H(r.dibujado)}</div></div>`).join('') || '<div style="font-size: 13px; color: #6b7280">Sin reglas de negocio específicas relevadas para este caso de uso.</div>';
  const states = scrs.map((s) => `<div style="display: flex; gap: 10px; padding: 6px 0; border-top: 1px solid #e5e7eb"><a href="${link(s.k)}" style="flex: none; width: 420px; color: #1d4ed8; font-weight: 700; font-size: 13.5px">${H(s.t)}</a><div style="font-size: 13px; color: #374151; flex: 1">${H(s.st)} <span style="font-family: ui-monospace, Menlo, monospace; color: #6b7280">#${H(s.h)}</span></div></div>`).join('');
  const pend = pendientes.length ? pendientes.map((m) => `<li style="margin: 4px 0; font-size: 13px"><b style="color: ${m.type.startsWith('regla') ? '#7c3aed' : '#b45309'}">${H(m.type)}</b> · ${H(m.node)}</li>`).join('') : '<li style="font-size: 13px; color: #166534">Sin ramas pendientes en el flujo.</li>';
  const estado = pendientes.length ? 'con ramas pendientes' : 'completo';
  const idxUrl = registry.indiceGeneral && registry.indiceGeneral.url;
  const html = `<div style="width: 2000px; box-sizing: border-box; padding: 48px 56px; background: #f8fafc; font-family: Manrope, sans-serif; color: #111827; display: flex; flex-direction: column; gap: 28px">
<div><div style="font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b">${H(ROLE_LABEL)} · caso de uso</div><div style="font-size: 34px; line-height: 42px; font-weight: 800; margin-top: 4px">${H(uc.titulo)}</div><div style="font-size: 16px; line-height: 24px; color: #374151; margin-top: 8px; max-width: 1300px">${H(uc.descripcion)}</div>
<div style="display: flex; gap: 12px; margin-top: 14px; font-size: 13px; font-weight: 700"><span style="padding: 4px 12px; border-radius: 14px; background: #e0f2fe; color: #075985">${scrs.length} pantallas y estados</span><span style="padding: 4px 12px; border-radius: 14px; background: ${pendientes.length ? '#fef3c7' : '#dcfce7'}; color: ${pendientes.length ? '#92400e' : '#166534'}">${estado}</span><span style="padding: 4px 12px; border-radius: 14px; background: #f1f5f9; color: #334155">Actores: ${H(uc.actores.join(' · '))}</span></div></div>
<div style="display: grid; grid-template-columns: 1.3fr 1fr; gap: 32px">
<div><div style="font-size: 16px; font-weight: 800; margin-bottom: 6px">Pantallas y estados</div>${states}</div>
<div style="display: flex; flex-direction: column; gap: 22px">
<div><div style="font-size: 16px; font-weight: 800; margin-bottom: 6px">Reglas de negocio relacionadas</div>${rules}<div style="font-size: 12px; color: #6b7280; margin-top: 6px">Fuente: relevamiento/reglas-y-condicionales.md</div></div>
<div><div style="font-size: 16px; font-weight: 800; margin-bottom: 6px">Pendientes del flujo</div><ul style="margin: 0; padding-left: 18px">${pend}</ul></div>
<div><div style="font-size: 16px; font-weight: 800; margin-bottom: 6px">Casos de uso vecinos</div><ul style="margin: 0; padding-left: 18px; font-size: 13px">${nb}</ul></div>
<div><div style="font-size: 16px; font-weight: 800; margin-bottom: 6px">Navegación</div><div style="font-size: 13px; line-height: 20px">Páginas de este lienzo: Resumen · Flujo · Pantallas · Anatomía · Interacciones.<br>${idxUrl ? `<a href="${H(idxUrl)}" style="color: #1d4ed8; font-weight: 700">Índice general de lienzos</a>` : 'Índice general de lienzos: se enlaza cuando está publicado.'}</div></div>
</div></div></div>`;
  const rh = await measureHtml(html, 2000);
  writeBoard(cv, 'Main', 'Resumen', 2000, rh + 8, html);
  cv.boards['Main.dc.html'] = { x: 0, y: 340, w: 2000, h: rh + 8, title: `Resumen · ${uc.titulo}`, page: P.resumen, is_interactive: true };
  cv.order.unshift('Main.dc.html');
  titleNote(cv, P.resumen, `Agustina Bermejo — ${ROLE_LABEL} · ${uc.titulo}`, 2000);
  const m = finish(cv, { caso: uc.id, casoTitulo: uc.titulo, descripcion: uc.descripcion, pantallas: scrs.length, anatomias: anatCount, pendientes: pendientes.length, estado, vecinos: uc.vecinos, pendientesDetalle: pendientes });
  console.log(`${cv.id}: ${m.pantallas} pantallas, ${m.archivos} archivos, ${(m.bytesTotal / 1e6).toFixed(2)} MB, lotes ${m.lotes.join(' ')}, estado ${estado}`);
  return m;
}

async function buildComponents() {
  const cv = mkCanvas(`${ROLE_ID}-componentes`, `Agustina Bermejo — ${ROLE_LABEL} · Componentes`);
  fs.rmSync(cv.dir, { recursive: true, force: true }); fs.mkdirSync(cv.proj, { recursive: true });
  const COMPS = ONLY ? COMPONENTS.filter((c) => ONLY.test(c.id)) : COMPONENTS;
  const compMeta = {};
  async function captureComponent(c) {
    const out = { id: c.id, boards: [], measures: {} };
    const modes = c.mobile ? MODES : MODES.slice(0, 2);
    for (const [m, label, w, dark] of modes) {
      const stem = `${ROLE_ID}-comp-${c.id}-${m}`;
      const { page, ctx } = await open(browser, c.h, w === MW && c.mpre ? c.mpre : c.pre, w, dark, c.noTimers, stem);
      const r = await page.evaluate(inPage, { sel: c.sel });
      if (!r) { report.errors.push(`comp ${c.id}: selector sin match ${c.sel}`); await ctx.close(); continue; }
      const ms = await page.evaluate(measure, [[c.sel, c.name], ...c.subs.map(([s, n]) => [s, n])]);
      const bgm = ms.find((x) => x.__bg !== undefined);
      const bg = bgm ? bgm.__bgraw : '#ffffff';
      const bw = Math.min(Math.max(r.w + 64, 220), 1500), bh = r.h + 64;
      const size = writeBoard(cv, stem, `${c.name} · ${label}`, bw, bh, `<div style="width: ${bw}px; height: ${bh}px; box-sizing: border-box; padding: 32px; background-color: ${bg}; position: relative">${r.html}</div>`);
      out.boards.push({ stem, m, label, w: bw, h: bh, size });
      out.measures[m] = ms.filter((x) => x.__bg === undefined);
      await ctx.close();
    }
    return out;
  }
  const comps = await pool(COMPS, 4, captureComponent);
  comps.forEach((c, i) => { if (c && !c.error) compMeta[COMPS[i].id] = c; });
  const BUDGET = 9000;
  const compPages = [];
  let cur = null;
  for (const c of COMPS) {
    const cm = compMeta[c.id]; if (!cm || !cm.boards.length) continue;
    const rowH = Math.max(...cm.boards.map((b) => b.h), 260 + (cm.measures.dl || []).length * 70);
    if (!cur || cur.y + rowH > BUDGET + START) { cur = { id: `componentes-${compPages.length + 1}`, y: START, items: [] }; compPages.push(cur); }
    cur.items.push({ c, cm, y: cur.y, rowH });
    cur.y += rowH + ROWGAP;
  }
  const measureTable = (cm) => {
    const L = cm.measures.dl || [], D = cm.measures.dd || [];
    return L.map((x, i) => {
      const d = D[i] || {};
      return `<tr><td style="padding: 7px 8px; border-top: 1px solid #e5e7eb; font-weight: 700; vertical-align: top; width: 150px">${H(x.name)}</td><td style="padding: 7px 8px; border-top: 1px solid #e5e7eb; vertical-align: top">${x.w} × ${x.h} px<br>padding ${H(x.padding)}${x.margin !== '0 0 0 0' ? `<br>margen ${H(x.margin)}` : ''}${x.gap ? `<br>gap ${H(x.gap)}` : ''}<br>radio ${H(x.radius)}<br>borde ${H(x.border)}</td><td style="padding: 7px 8px; border-top: 1px solid #e5e7eb; vertical-align: top">${H(x.font)}<br>color · claro: ${H(x.color)}<br>color · oscuro: ${H(d.color || '')}<br>fondo · claro: ${H(x.bg)}<br>fondo · oscuro: ${H(d.bg || '')}${x.shadow ? `<br>sombra ${H(x.shadow.slice(0, 60))}` : ''}</td></tr>`;
    }).join('');
  };
  cv.pages.push({ id: 'resumen', name: 'Resumen' });
  for (const p of compPages) {
    cv.pages.push({ id: p.id, name: compPages.length > 1 ? `Componentes (${p.id.split('-')[1]}/${compPages.length})` : 'Componentes' });
    titleNote(cv, p.id, `Componentes reutilizables del ${ROLE_LABEL}`, 3600, 'Cada patrón tal como aparece en el rol, en claro y oscuro, con sus medidas y tokens medidos sobre el prototipo real (getComputedStyle). Es la referencia visual de la capa de especificación.');
    for (const it of p.items) {
      const { c, cm, y } = it;
      cv.notes[`c-${c.id}`] = { x: 0, y: y - 170, text: c.name, w: 900, size: 'm', bold: true, fill: 'orange', page: p.id };
      let x = 0;
      for (const b of cm.boards) { addBoard(cv, b.stem, x, y, b.w, b.h, `${c.name} · ${b.label}`, p.id); x += b.w + GAP; }
      const mt = `${ROLE_ID}-comp-${c.id}-med`;
      const mh = Math.max(300, 120 + (cm.measures.dl || []).length * 150);
      writeBoard(cv, mt, `${c.name} · medidas`, 1000, mh, `<div style="width: 1000px; height: ${mh}px; box-sizing: border-box; padding: 20px 24px; background: #ffffff; border: 1px solid #d1d5db; border-radius: 12px; font-family: Manrope, sans-serif; color: #111827"><div style="font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #6b7280">Medidas y tokens (medidos en el prototipo)</div><div style="font-size: 18px; font-weight: 800; margin: 4px 0 8px">${H(c.name)}</div><table style="width: 100%; border-collapse: collapse; font-size: 12px; line-height: 17px; text-align: left"><thead><tr><th style="padding: 6px 8px; font-size: 11px; color: #6b7280">Elemento</th><th style="padding: 6px 8px; font-size: 11px; color: #6b7280">Caja · espaciado · radio · borde</th><th style="padding: 6px 8px; font-size: 11px; color: #6b7280">Tipografía · color · fondo (token)</th></tr></thead><tbody>${measureTable(cm)}</tbody></table></div>`);
      addBoard(cv, mt, x, y, 1000, mh, `${c.name} · medidas`, p.id);
    }
  }
  const links = compPages.map((p, i) => `<a href="#page-${p.id}" style="display: block; padding: 10px 14px; border: 1px solid #d1d5db; border-radius: 10px; color: #111827; text-decoration: none; background: #ffffff; font-weight: 800">${compPages.length > 1 ? `Componentes (${i + 1}/${compPages.length})` : 'Componentes'}</a>`).join('');
  const html = `<div style="width: 1400px; box-sizing: border-box; padding: 48px 56px; background: #f8fafc; font-family: Manrope, sans-serif; color: #111827; display: flex; flex-direction: column; gap: 20px"><div style="font-size: 30px; font-weight: 800">Componentes del ${H(ROLE_LABEL)}</div><div style="font-size: 15px; line-height: 22px; color: #374151; max-width: 1000px">Patrones reutilizables comunes a todos los casos de uso del rol, medidos sobre el prototipo real: ${Object.keys(compMeta).length} componentes, cada uno en claro y oscuro (y móvil donde cambia) con su tabla de medidas y tokens. Los lienzos por caso de uso traen las pantallas, flujos y anatomía.</div>${links}${registry.indiceGeneral && registry.indiceGeneral.url ? `<a href="${H(registry.indiceGeneral.url)}" style="color: #1d4ed8; font-weight: 700">Índice general de lienzos</a>` : ''}</div>`;
  writeBoard(cv, 'Main', 'Resumen', 1400, 420, html);
  cv.boards['Main.dc.html'] = { x: 0, y: 340, w: 1400, h: 420, title: 'Resumen · Componentes', page: 'resumen', is_interactive: true };
  cv.order.unshift('Main.dc.html');
  titleNote(cv, 'resumen', `Agustina Bermejo — ${ROLE_LABEL} · Componentes`, 1400);
  const m = finish(cv, { caso: 'componentes', casoTitulo: 'Componentes', descripcion: `Componentes reutilizables del ${ROLE_LABEL}`, pantallas: 0, componentes: Object.keys(compMeta).length, pendientes: 0, estado: 'completo' });
  console.log(`${cv.id}: ${m.componentes} componentes, ${m.archivos} archivos, ${(m.bytesTotal / 1e6).toFixed(2)} MB`);
  return m;
}

const results = [];
if (mpage === null && selectedUC.length) await measureHtml('', 2000);
for (const uc of selectedUC) results.push(await buildCase(uc));
if (WITH_COMPONENTS) results.push(await buildComponents());
fs.writeFileSync(`${OUT}/report.json`, JSON.stringify({ report, canvases: results.map((r) => ({ canvas: r.canvas, titulo: r.titulo, pantallas: r.pantallas, archivos: r.archivos, bytesTotal: r.bytesTotal, lotes: r.lotes, paginas: r.paginas, porGrupo: r.porGrupo, pendientes: r.pendientes })) }, null, 1));
console.log(`huérfanas (rutas sin caso de uso): ${report.orphans.length}${report.orphans.length ? ' → ' + report.orphans.join(', ') : ''}`);
console.log(`prefail: ${report.prefail.length}, errores: ${report.errors.length}, detectados: ${report.detected.length}, auto: ${report.auto.length}`);
if (report.errors.length) console.log(report.errors.join('\n'));
if (report.detected.length) console.log('detectados:\n' + report.detected.join('\n'));
await enc.close();
await browser.close();
