import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HERE, launch, openProto, slug } from './lib.mjs';
import { rawExtract, enrich, slimNode, colorsOnly, statesOf, COMPONENT_RULES } from './extract.mjs';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const role = opt('role', args.find((a) => !a.startsWith('--')) || 'alumno');
const routesArg = opt('routes', null);
const all = args.includes('--all');
const modes = opt('modes', 'light,dark').split(',');
const viewports = opt('viewports', '1280,390').split(',').map(Number);
const outDir = opt('out', path.join(HERE, role));
const RUTAS = JSON.parse(fs.readFileSync(path.join(HERE, 'rutas.json'), 'utf8'))[role] || { seed: ['inicio'], extra: [] };

export async function discoverRoutes(browser, role) {
  const seen = new Set();
  const queue = [...RUTAS.seed];
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  while (queue.length && seen.size < 80) {
    const h = queue.shift();
    if (seen.has(h)) continue;
    seen.add(h);
    await openProtoOn(page, role, h);
    const found = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"], tr[data-href], [data-href]')].map((a) => (a.getAttribute('href') || a.getAttribute('data-href') || '').replace(/^#/, '')).filter(Boolean));
    const ex = RUTAS.exclude ? new RegExp(RUTAS.exclude) : null;
    for (const f of found) if (!seen.has(f) && !queue.includes(f) && !(ex && ex.test(f))) queue.push(f);
  }
  await ctx.close();
  for (const e of RUTAS.extra) seen.add(e);
  return [...seen];
}

async function openProtoOn(page, role, hash) {
  const { protoUrl } = await import('./lib.mjs');
  await page.goto(protoUrl(role) + '#' + hash, { waitUntil: 'load' });
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(hash.includes('carga') ? 50 : 150);
}

function outline(nodes) {
  const lines = [];
  const walk = (parent, depth) => {
    for (const n of nodes) {
      if (n.parent !== parent) continue;
      if (['component', 'button', 'field', 'cell', 'row', 'box', 'icon'].includes(n.kind) || (n.kind === 'text' && depth < 6)) {
        const comp = n.rule ? n.rule.name + (n.rule.exists ? '' : ' [NO EXISTE]') : n.kind;
        lines.push(`${'  '.repeat(depth)}${comp}  <${n.tag}${n.cls ? '.' + n.cls.split(/\s+/).join('.') : ''}>  ${Math.round(n.w)}x${Math.round(n.h)} @${Math.round(n.x)},${Math.round(n.y)}${n.text ? '  "' + n.text.slice(0, 40) + '"' : ''}`);
        walk(n.i, depth + 1);
      } else walk(n.i, depth);
    }
  };
  walk(-1, 0);
  return lines;
}

function keyOf(n, counts) {
  const base = [n.rule ? n.rule.id : n.tag, n.kind, n.cls.split(/\s+/).filter((c) => !/^(active|on|sel|open)$/.test(c)).join('.'), n.text].join('|');
  counts[base] = (counts[base] || 0) + 1;
  return base + '#' + counts[base];
}

export function responsiveDiff(a, b) {
  const ca = {}, cb = {};
  const ma = new Map(a.nodes.map((n) => [keyOf(n, ca), n]));
  const mb = new Map(b.nodes.map((n) => [keyOf(n, cb), n]));
  const onlyWide = [], onlyNarrow = [], changed = [];
  for (const [k, n] of ma) {
    const m = mb.get(k);
    if (!m) { onlyWide.push({ comp: n.rule ? n.rule.name : n.kind, tag: n.tag, cls: n.cls, text: n.text }); continue; }
    const ch = {};
    if (n.display !== m.display || n.flexDirection !== m.flexDirection) ch.display = [n.display + ' ' + n.flexDirection, m.display + ' ' + m.flexDirection];
    if (n.gridCols !== m.gridCols && (n.gridCols || m.gridCols)) ch.gridCols = [n.gridCols, m.gridCols];
    if (n.font.size !== m.font.size && (n.text || n.kind === 'text')) ch.fontSize = [n.font.size, m.font.size];
    if (n.pad.join() !== m.pad.join()) ch.padding = [n.pad, m.pad];
    if (n.gap.join() !== m.gap.join()) ch.gap = [n.gap, m.gap];
    if (Math.abs(n.h - m.h) > 1 && ['button', 'field', 'component'].includes(n.kind)) ch.height = [n.h, m.h];
    if (Math.abs(n.w - m.w) > 1 && ['button', 'field', 'icon'].includes(n.kind)) ch.width = [n.w, m.w];
    if (n.position !== m.position) ch.position = [n.position, m.position];
    if (Object.keys(ch).length) changed.push({ comp: n.rule ? n.rule.name : n.kind, tag: n.tag, cls: n.cls, text: n.text, changes: ch });
  }
  for (const [k, n] of mb) if (!ma.has(k)) onlyNarrow.push({ comp: n.rule ? n.rule.name : n.kind, tag: n.tag, cls: n.cls, text: n.text });
  return {
    summary: { hiddenAt390: onlyWide.length, shownOnlyAt390: onlyNarrow.length, changedAt390: changed.length, docWidth1280: a.doc.w, docWidth390: b.doc.w, horizontalOverflow390: b.doc.w > b.doc.vw },
    hiddenAt390: onlyWide.slice(0, 60),
    shownOnlyAt390: onlyNarrow.slice(0, 40),
    changedAt390: changed.slice(0, 120),
  };
}

async function breakpointsOf(page) {
  return page.evaluate(() => {
    const out = new Set();
    for (const ss of document.styleSheets) {
      let rules;
      try { rules = ss.cssRules; } catch (e) { continue; }
      for (const r of rules) if (r.media) out.add(r.media.mediaText);
    }
    return [...out];
  });
}

export async function specForRoute(browser, role, hash, { modes, viewports }) {
  const shots = {};
  let breakpoints = [];
  let fonts = null;
  for (const mode of modes) {
    for (const vw of viewports) {
      const { ctx, page } = await openProto(browser, role, hash, mode, vw);
      const raw = await rawExtract(page);
      const finalHash = await page.evaluate(() => location.hash.replace('#', ''));
      if (!breakpoints.length) breakpoints = await breakpointsOf(page);
      if (!fonts) fonts = await page.evaluate(() => ({ manrope: document.fonts.check("600 14px Manrope"), sora: document.fonts.check("700 14px Sora") }));
      shots[`${vw}-${mode}`] = { ...enrich(raw, mode), finalHash };
      await ctx.close();
    }
  }
  return { shots, breakpoints, fonts };
}

export function buildSpecJson(role, hash, res, commit) {
  const keys = Object.keys(res.shots);
  const baseKey = keys.includes('1280-light') ? '1280-light' : keys[0];
  const spec = {
    meta: { role, route: hash, prototype: `prototipos/${role}/index.html#${hash}`, generatedAt: new Date().toISOString(), catalogCommit: commit, rules: COMPONENT_RULES.length, fonts: res.fonts, note: 'Medidas de 1280-light y 390-light son completas; los modos oscuros heredan medidas y solo difieren en tokens de color.' },
    breakpoints: res.breakpoints,
    screens: {},
  };
  for (const k of keys) {
    const s = res.shots[k];
    const isLight = k.endsWith('light');
    spec.screens[k] = {
      doc: s.doc,
      redirectedTo: s.finalHash !== hash ? s.finalHash : undefined,
      nodeCount: s.nodes.length,
      ...(isLight ? { outline: outline(s.nodes), nodes: s.nodes.map((n) => slimNode(n)) } : { nodes: s.nodes.map(colorsOnly) }),
    };
  }
  const states = {};
  for (const k of keys) states[k] = statesOf(res.shots[k].nodes);
  spec.states = states[baseKey];
  if (res.shots['1280-light'] && res.shots['390-light']) spec.responsive = responsiveDiff(res.shots['1280-light'], res.shots['390-light']);
  const off = {};
  for (const k of keys) for (const o of res.shots[k].off) { const key = o.prop + '=' + o.value; off[key] = off[key] || { prop: o.prop, value: o.value, count: 0, example: o.path, screens: new Set() }; off[key].count++; off[key].screens.add(k); }
  spec.offToken = Object.values(off).map((o) => ({ ...o, screens: [...o.screens] })).sort((a, b) => b.count - a.count);
  return spec;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const commit = JSON.parse(fs.readFileSync(path.join(HERE, 'componentes.json'), 'utf8')).source.commit;
  const browser = await launch();
  const routes = routesArg ? routesArg.split(',') : all ? await discoverRoutes(browser, role) : ['inicio'];
  fs.mkdirSync(outDir, { recursive: true });
  const index = [];
  for (const h of routes) {
    const res = await specForRoute(browser, role, h, { modes, viewports });
    const spec = buildSpecJson(role, h, res, commit);
    const file = path.join(outDir, slug(h) + '.spec.json');
    const json = JSON.stringify(spec);
    fs.writeFileSync(file, json);
    index.push({ route: h, file: path.basename(file), bytes: json.length, nodes1280: spec.screens['1280-light']?.nodeCount, off: spec.offToken.length, redirect: spec.screens['1280-light']?.redirectedTo });
    console.log(h.padEnd(34), String(json.length).padStart(8), 'B', 'nodos', spec.screens['1280-light']?.nodeCount, 'sin-token', spec.offToken.length);
  }
  fs.writeFileSync(path.join(outDir, '_index.json'), JSON.stringify(index, null, 1));
  await browser.close();
}
