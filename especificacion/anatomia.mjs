import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HERE, launch, openProto, slug } from './lib.mjs';
import { rawExtract, enrich, signature } from './extract.mjs';
import { discoverRoutes } from './generate-spec.mjs';

export const KIND_COLOR = { component: '#d6246e', button: '#1d4ed8', field: '#15803d', icon: '#7c3aed', cell: '#0e7490', row: '#0e7490', box: '#475569', layout: '#94a3b8', text: '#64748b' };

const FALLBACK_NAME = {
  field: 'Input / Select (components/ui/input.jsx | select.jsx)',
  button: 'Button (components/ui/button.jsx)',
  icon: 'Ícono lucide-react (nombre no inferible del prototipo)',
  cell: 'TableCell / TableHead (components/ui/table.jsx)',
  row: 'TableRow (components/ui/table.jsx)',
  text: 'Texto',
  box: 'Contenedor con caja (sin componente real identificado)',
  layout: 'Contenedor de layout (flex/grid)',
  component: 'Componente',
};

function fmt(v) {
  return Array.isArray(v) ? (v.every((x) => x === v[0]) ? String(v[0]) : v.join(' ')) : String(v);
}

function describe(n) {
  const comp = n.rule ? `${n.rule.name}${n.rule.exists ? '' : ' [NO EXISTE]'} (${n.rule.file ?? 'crear'})` : FALLBACK_NAME[n.kind] || n.kind;
  const bits = [`${Math.round(n.w * 10) / 10}×${Math.round(n.h * 10) / 10}`];
  if (n.pad.some((v) => v)) bits.push('pad ' + (n.pad.every((v) => v === n.pad[0]) ? n.pad[0] : `${n.pad[0]} ${n.pad[1]} ${n.pad[2]} ${n.pad[3]}`));
  if (n.gap.some((v) => v)) bits.push('gap ' + (n.gap[0] === n.gap[1] ? n.gap[0] : `${n.gap[0]}/${n.gap[1]}`));
  const rmax = Math.max(...n.radius);
  if (rmax) bits.push('radio ' + (rmax >= 999 ? 'full' : rmax));
  if (n.border.some((v) => v)) bits.push('borde ' + fmt(n.border));
  return { comp, measures: bits.join(' · ') };
}

function typography(n) {
  if (!(n.own || n.kind === 'text')) return '';
  const f = n.font;
  const t = [`${f.family} ${f.size}px/${f.lh === 'normal' ? 'normal' : Math.round(parseFloat(f.lh) * 10) / 10 + 'px'} ${f.weight}`];
  if (f.tt && f.tt !== 'none') t.push(f.tt);
  if (f.ls && f.ls !== 'normal') t.push('ls ' + f.ls);
  return t.join(' ');
}

function tokensText(n) {
  const parts = [];
  for (const [k, v] of Object.entries(n.tokens)) parts.push(`${k}: ${v.join(' | ')}`);
  for (const o of n.offToken) parts.push(`⚠ ${o.prop} ${o.value} sin token`);
  return parts.join('; ');
}

export function buildItems(nodes) {
  const groups = new Map();
  for (const n of nodes) {
    const sig = signature(n);
    if (!groups.has(sig)) groups.set(sig, []);
    groups.get(sig).push(n);
  }
  const items = [];
  let k = 1;
  const order = [...groups.values()].sort((a, b) => a[0].i - b[0].i);
  for (const g of order) {
    const first = g[0];
    const d = describe(first);
    items.push({
      n: k++,
      kind: first.kind,
      component: d.comp,
      protoClass: `<${first.tag}${first.cls ? ' class="' + first.cls + '"' : ''}>`,
      props: first.props,
      measures: d.measures,
      box: { w: first.w, h: first.h },
      padding: first.pad,
      gap: first.gap,
      radius: Math.max(...first.radius),
      typography: typography(first),
      tokens: first.tokens,
      offToken: first.offToken,
      count: g.length,
      labels: [...new Set(g.map((x) => x.text).filter(Boolean))].slice(0, 4),
      instances: g.map((x) => x.i),
    });
  }
  return items;
}

export function gapRects(nodes) {
  const out = [];
  const byParent = new Map();
  for (const n of nodes) { if (!byParent.has(n.parent)) byParent.set(n.parent, []); byParent.get(n.parent).push(n); }
  for (const n of nodes) {
    const [rg, cg] = n.gap;
    if (!(rg > 0 || cg > 0)) continue;
    const ch = (byParent.get(n.i) || []).filter((c) => c.w > 0 && c.h > 0).sort((a, b) => a.y - b.y || a.x - b.x);
    for (let i = 0; i + 1 < ch.length; i++) {
      const a = ch[i], b = ch[i + 1];
      const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const hs = b.x - (a.x + a.w);
      const vs = b.y - (a.y + a.h);
      if (overlapY > Math.min(a.h, b.h) * 0.5 && cg > 0 && Math.abs(hs - cg) < 1.6) out.push({ x: a.x + a.w, y: Math.max(a.y, b.y), w: hs, h: overlapY, label: String(Math.round(cg)) });
      else if (overlapX > Math.min(a.w, b.w) * 0.5 && rg > 0 && Math.abs(vs - rg) < 1.6) out.push({ x: Math.max(a.x, b.x), y: a.y + a.h, w: overlapX, h: vs, label: String(Math.round(rg)) });
    }
  }
  return out;
}

export const OVERLAY_FN = `({ items, nodes, gaps, doc, colors }) => {
  const layer = document.createElement('div');
  layer.id = '__anat';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:absolute;left:0;top:0;width:' + doc.w + 'px;height:' + doc.h + 'px;pointer-events:none;z-index:2147483647;overflow:hidden;contain:strict;';
  const el = (css, text) => { const d = document.createElement('div'); d.style.cssText = css; if (text !== undefined) d.textContent = text; layer.appendChild(d); return d; };
  const chip = (x, y, text, bg, fg) => el('position:absolute;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);padding:0 3px;font:600 9px/12px ui-monospace,Menlo,monospace;background:' + (bg || 'rgba(255,255,255,.94)') + ';color:' + (fg || '#111') + ';border:1px solid rgba(0,0,0,.45);border-radius:3px;white-space:nowrap;', text);
  const byN = new Map();
  for (const it of items) for (const i of it.instances) byN.set(i, it);
  for (const g of gaps) {
    el('position:absolute;left:' + g.x + 'px;top:' + g.y + 'px;width:' + g.w + 'px;height:' + g.h + 'px;background:rgba(249,115,22,.45);');
    if (g.w >= 10 && g.h >= 10) chip(g.x + g.w / 2, g.y + g.h / 2, g.label, '#f97316', '#fff');
  }
  for (const n of nodes) {
    const it = byN.get(n.i);
    if (!it) continue;
    const c = colors[n.kind] || '#475569';
    if (n.kind !== 'text') {
      const [pt, pr, pb, pl] = n.pad;
      const bt = n.border[0], br = n.border[1], bb = n.border[2], bl = n.border[3];
      const ix = n.x + bl, iy = n.y + bt, iw = n.w - bl - br, ih = n.h - bt - bb;
      const shade = (x, y, w, h, label) => {
        if (w <= 0 || h <= 0) return;
        el('position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background:rgba(34,197,94,.2);');
        if (label && n.kind !== 'cell' && w >= 12 && h >= 12) chip(x + w / 2, y + h / 2, label, '#16a34a', '#fff');
      };
      if (['component', 'button', 'field', 'cell', 'box'].includes(n.kind)) {
        shade(ix, iy, iw, pt, pt ? String(pt) : '');
        shade(ix, iy + ih - pb, iw, pb, pb ? String(pb) : '');
        shade(ix, iy + pt, pl, ih - pt - pb, pl ? String(pl) : '');
        shade(ix + iw - pr, iy + pt, pr, ih - pt - pb, pr ? String(pr) : '');
      }
    }
    el('position:absolute;box-sizing:border-box;left:' + n.x + 'px;top:' + n.y + 'px;width:' + n.w + 'px;height:' + n.h + 'px;border:1px ' + (n.kind === 'text' || n.kind === 'layout' ? 'dotted' : n.kind === 'box' || n.kind === 'cell' ? 'dashed' : 'solid') + ' ' + c + ';' + (n.kind === 'text' ? 'opacity:.55;' : ''));
  }
  for (const n of nodes) {
    const it = byN.get(n.i);
    if (!it) continue;
    const c = colors[n.kind] || '#475569';
    const big = n.kind === 'component' || n.kind === 'box';
    if (big && n.w >= 90 && n.h >= 26 && n.y > 14) {
      el('position:absolute;left:' + n.x + 'px;top:' + (n.y - 6) + 'px;width:' + n.w + 'px;height:0;border-top:1px solid ' + c + ';');
      el('position:absolute;left:' + n.x + 'px;top:' + (n.y - 9) + 'px;width:0;height:7px;border-left:1px solid ' + c + ';');
      el('position:absolute;left:' + (n.x + n.w) + 'px;top:' + (n.y - 9) + 'px;width:0;height:7px;border-left:1px solid ' + c + ';');
      chip(n.x + n.w / 2, n.y - 6, String(Math.round(n.w)), '#fff', c);
    }
    if (big && n.h >= 36 && n.w >= 40 && n.x > 14) {
      el('position:absolute;left:' + (n.x - 6) + 'px;top:' + n.y + 'px;width:0;height:' + n.h + 'px;border-left:1px solid ' + c + ';');
      chip(n.x - 6, n.y + n.h / 2, String(Math.round(n.h)), '#fff', c);
    }
    if (!big && n.kind !== 'text' && n.kind !== 'layout' && n.w >= 44 && n.h >= 18) chip(n.x + n.w - 2, n.y + n.h - 1, Math.round(n.w) + '×' + Math.round(n.h), 'rgba(255,255,255,.94)', c);
    const bs = n.kind === 'text' || n.kind === 'layout' ? 13 : 16;
    el('position:absolute;left:' + (n.x - 6) + 'px;top:' + (n.y - 7) + 'px;width:' + bs + 'px;height:' + bs + 'px;border-radius:50%;background:' + c + ';color:#fff;font:700 ' + (bs > 14 ? 9 : 8) + 'px/' + bs + 'px ui-monospace,Menlo,monospace;text-align:center;box-shadow:0 0 0 1px #fff;', String(it.n));
  }
  document.body.appendChild(layer);
}`;

export async function anatomyFor(browser, role, hash, vw, outDir, { shootAllModes, prepare, skipPlain, stem } = {}) {
  const s = stem || slug(hash);
  const res = {};
  const modes = shootAllModes ? ['light', 'dark'] : ['light'];
  for (const mode of modes) {
    const { ctx, page } = await openProto(browser, role, hash, mode, vw);
    if (prepare) await prepare(page);
    const png = path.join(outDir, `${s}.${vw}.${mode === 'light' ? 'claro' : 'oscuro'}.png`);
    if (!skipPlain) await page.screenshot({ path: png, fullPage: true });
    if (mode === 'light') {
      const e = enrich(await rawExtract(page), 'light');
      const items = buildItems(e.nodes);
      await ctx.close();
      const hi = await openProto(browser, role, hash, mode, vw, 2);
      if (prepare) await prepare(hi.page);
      await hi.page.evaluate(`(${OVERLAY_FN})(${JSON.stringify({ items: items.map((x) => ({ n: x.n, instances: x.instances })), nodes: e.nodes.map((n) => ({ i: n.i, kind: n.kind, x: n.x, y: n.y, w: n.w, h: n.h, pad: n.pad, border: n.border })), gaps: gapRects(e.nodes), doc: e.doc, colors: KIND_COLOR })})`);
      const apng = path.join(outDir, `${s}.${vw}.anatomia.png`);
      await hi.page.screenshot({ path: apng, fullPage: true });
      await hi.ctx.close();
      res.items = items;
      res.doc = e.doc;
      res.files = { pantalla: path.basename(png), anatomia: path.basename(apng) };
      continue;
    }
    await ctx.close();
  }
  return res;
}

export function tableMarkdown(role, hash, vw, res) {
  const L = [];
  L.push(`# Anatomía ${role}/${hash} · ${vw === 1280 ? 'escritorio 1280' : 'móvil 390'} · claro`);
  L.push('');
  L.push(`Pantalla: ![](${res.files.pantalla})  Anatomía: ![](${res.files.anatomia})`);
  L.push('');
  L.push(`Documento ${res.doc.w}×${res.doc.h}px · ${res.items.length} grupos de elementos (${res.items.reduce((a, b) => a + b.count, 0)} instancias). Elementos con la misma firma de medidas/tokens se agrupan (columna ×n).`);
  L.push('');
  L.push('| nº | componente real | medidas (ancho×alto, padding, gap, radio) | tipografía | tokens de color/borde | ×n | etiquetas |');
  L.push('|---|---|---|---|---|---|---|');
  const esc = (t) => String(t).replace(/\|/g, '\\|');
  for (const it of res.items) {
    const props = Object.keys(it.props).length ? ' ' + JSON.stringify(it.props) : '';
    const tok = Object.entries(it.tokens).map(([k, v]) => `${k}: ${v.join(' | ')}`).concat(it.offToken.map((o) => `⚠ ${o.prop} ${o.value} sin token`)).join('; ');
    L.push(`| ${it.n} | ${esc(it.component)} \`${esc(it.protoClass)}\`${esc(props)} | ${esc(it.measures)} | ${esc(it.typography)} | ${esc(tok)} | ${it.count} | ${esc(it.labels.join(' / '))} |`);
  }
  return L.join('\n') + '\n';
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
  const role = opt('role', 'alumno');
  const viewports = opt('viewports', '1280,390').split(',').map(Number);
  const outDir = opt('out', path.join(HERE, role, 'anatomia'));
  const browser = await launch();
  const routes = opt('routes', null) ? opt('routes').split(',') : args.includes('--all') ? await discoverRoutes(browser, role) : ['inicio'];
  fs.mkdirSync(outDir, { recursive: true });
  const index = [];
  for (const h of routes) {
    for (const vw of viewports) {
      const res = await anatomyFor(browser, role, h, vw, outDir, { shootAllModes: true });
      const s = slug(h);
      fs.writeFileSync(path.join(outDir, `${s}.${vw}.anatomia.json`), JSON.stringify({ role, route: h, viewport: vw, mode: 'light', doc: res.doc, files: res.files, items: res.items }));
      fs.writeFileSync(path.join(outDir, `${s}.${vw}.anatomia.md`), tableMarkdown(role, h, vw, res));
      index.push({ route: h, viewport: vw, items: res.items.length, instances: res.items.reduce((a, b) => a + b.count, 0), noComponent: res.items.filter((i) => !/\(.*\.jsx?\)|NO EXISTE/.test(i.component) && i.kind !== 'text' && i.kind !== 'layout').length });
      console.log(h.padEnd(30), vw, 'grupos', res.items.length, 'doc', res.doc.w + 'x' + res.doc.h);
    }
  }
  fs.writeFileSync(path.join(outDir, '_index.json'), JSON.stringify(index, null, 1));
  await browser.close();
}
