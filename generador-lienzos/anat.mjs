import fs from 'node:fs';
import path from 'node:path';
import { anatomyFor, KIND_COLOR } from '../especificacion/anatomia.mjs';

const KIND_NAME = { component: 'Componente real', button: 'Botón', field: 'Campo', icon: 'Ícono', cell: 'Celda / fila de tabla', row: 'Fila', box: 'Caja sin componente', layout: 'Layout (flex/grid)', text: 'Texto' };

export const TABLE_CSS = `
.at{width:1156px;table-layout:fixed;border-collapse:collapse;font:500 14px/19px Manrope,sans-serif;color:#111827}
.at th{padding:8px 10px;text-align:left;font:800 12px/16px Manrope,sans-serif;text-transform:uppercase;letter-spacing:.05em;color:#475569;background:#f1f5f9;border-bottom:2px solid #cbd5e1}
.at td{padding:9px 10px;vertical-align:top;border-top:1px solid #e2e8f0;overflow-wrap:anywhere}
.at .n{display:inline-block;min-width:28px;height:28px;border-radius:14px;color:#fff;font:800 14px/28px Manrope,sans-serif;text-align:center;padding:0 4px;box-sizing:border-box}
.at .nm{font-weight:800;font-size:14px}
.at .fl{display:block;font:500 12px/16px ui-monospace,Menlo,monospace;color:#475569;margin-top:2px}
.at .tg{display:block;font:500 12px/16px ui-monospace,Menlo,monospace;color:#1d4ed8;margin-top:2px}
.at .lb{display:block;font:500 12.5px/17px Manrope,sans-serif;color:#374151;margin-top:3px}
.at .m{display:block;font:600 13px/18px ui-monospace,Menlo,monospace}
.at .t{display:block;font:500 13px/18px Manrope,sans-serif}
.at .w{color:#b91c1c;font-weight:700}
.at .k{display:block;font:500 12.5px/17px ui-monospace,Menlo,monospace;color:#1f2937}
`;

const COLS = [['nº', 60], ['Componente real', 330], ['Medidas', 214], ['Tipografía', 190], ['Tokens de color · borde · radio', 318], ['×n', 44]];

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\{\{/g, '&#123;&#123;');

function compCell(it) {
  const m = /^(.*) \(([^()]*\.(?:jsx?|tsx?)|crear)\)$/.exec(it.component);
  const name = m ? m[1] : it.component;
  const file = m ? m[2] : '';
  const props = Object.keys(it.props || {}).length ? Object.entries(it.props).map(([k, v]) => `${k}: ${v}`).join(' · ') : '';
  return `<span class="nm">${esc(name)}</span>${file ? `<span class="fl">${esc(file)}</span>` : ''}<span class="tg">${esc(it.protoClass)}</span>${props ? `<span class="fl">${esc(props)}</span>` : ''}${it.labels.length ? `<span class="lb">«${esc(it.labels.join('» «'))}»</span>` : ''}`;
}

function rowHtml(it) {
  const col = KIND_COLOR[it.kind] || '#475569';
  const meas = it.measures.split(' · ').map((x) => `<span class="m">${esc(x)}</span>`).join('');
  const typo = it.typography ? esc(it.typography) : '<span style="color:#94a3b8">—</span>';
  const toks = Object.entries(it.tokens).map(([k, v]) => `<span class="k">${esc(k)}: ${esc(v.join(' | '))}</span>`).join('') + it.offToken.map((o) => `<span class="k w">⚠ ${esc(o.prop)} ${esc(o.value)} sin token</span>`).join('');
  return `<tr><td><span class="n" style="background:${col}">${it.n}</span></td><td>${compCell(it)}</td><td>${meas}</td><td><span class="t">${typo}</span></td><td>${toks || '<span style="color:#94a3b8">—</span>'}</td><td>${it.count}</td></tr>`;
}

export const tableHead = () => `<colgroup>${COLS.map(([, w]) => `<col style="width:${w}px">`).join('')}</colgroup><thead><tr>${COLS.map(([t]) => `<th>${esc(t)}</th>`).join('')}</tr></thead>`;

export async function measureRows(page, items) {
  const rows = items.map(rowHtml);
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"><style>body{margin:0}${TABLE_CSS}</style></head><body><table class="at">${tableHead()}<tbody>${rows.join('')}</tbody></table></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const hs = await page.evaluate(() => [...document.querySelectorAll('tbody tr')].map((r) => r.getBoundingClientRect().height));
  const head = await page.evaluate(() => document.querySelector('thead').getBoundingClientRect().height);
  return { rows, hs, head };
}

export function chunkRows(m, maxH) {
  const chunks = []; let cur = { rows: [], h: m.head };
  m.rows.forEach((r, i) => {
    if (cur.rows.length && cur.h + m.hs[i] > maxH) { chunks.push(cur); cur = { rows: [], h: m.head }; }
    cur.rows.push(r); cur.h += m.hs[i];
  });
  if (cur.rows.length) chunks.push(cur);
  return chunks;
}

export const COL_W = 1156;
export function tableBoard(scr, label, cols, idx, total) {
  const hdr = 92;
  const colH = Math.max(...cols.map((c) => c.h));
  const w = cols.length * COL_W + (cols.length - 1) * 32 + 64;
  const h = Math.ceil(hdr + colH + 40);
  const html = `<div style="width: ${w}px; height: ${h}px; box-sizing: border-box; padding: 24px 32px; background: #ffffff; border: 2px solid #cbd5e1; border-radius: 12px; font-family: Manrope, sans-serif; color: #111827">
<div style="font: 800 12px/16px Manrope, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b">Tabla de componentes · ${esc(label)}${total > 1 ? ` · parte ${idx + 1} de ${total}` : ''}</div>
<div style="font: 800 22px/28px Manrope, sans-serif; margin: 2px 0 14px">${esc(scr.t)}</div>
<div style="display: flex; gap: 32px; align-items: flex-start">${cols.map((c) => `<table class="at">${tableHead()}<tbody>${c.rows.join('')}</tbody></table>`).join('')}</div></div>`;
  return { w, h, html };
}

export function legendHtml() {
  const chip = (c, t, dash) => `<span style="display: inline-flex; align-items: center; gap: 8px; margin-right: 22px"><span style="display: inline-block; width: 22px; height: 14px; box-sizing: border-box; border: 2px ${dash || 'solid'} ${c}"></span>${esc(t)}</span>`;
  const fill = (bg, t) => `<span style="display: inline-flex; align-items: center; gap: 8px; margin-right: 22px"><span style="display: inline-block; width: 22px; height: 14px; background: ${bg}"></span>${esc(t)}</span>`;
  return `${chip(KIND_COLOR.component, 'Componente real')}${chip(KIND_COLOR.button, 'Botón')}${chip(KIND_COLOR.field, 'Campo')}${chip(KIND_COLOR.icon, 'Ícono')}${chip(KIND_COLOR.cell, 'Celda / fila', 'dashed')}${chip(KIND_COLOR.box, 'Caja sin componente', 'dashed')}${chip(KIND_COLOR.layout, 'Texto / layout', 'dotted')}${fill('rgba(34,197,94,.45)', 'Padding (px por lado)')}${fill('rgba(249,115,22,.6)', 'Gap (px)')}<span style="margin-right: 22px">Chip blanco = ancho × alto · cota superior = ancho · cota izquierda = alto · círculo = nº de la tabla</span>`;
}

export function imageBoard(scr, vwLabel, res, src, scaleWanted, cols = []) {
  const ratio = res.img.h / res.img.w;
  const hdr = 150;
  let dw = Math.round(res.doc.w * scaleWanted);
  if (dw * ratio + hdr + 36 > 7900) dw = Math.floor((7900 - hdr - 36) / ratio);
  const dh = Math.round(dw * ratio);
  const tw = cols.length ? cols.length * COL_W + (cols.length - 1) * 32 : 0;
  const colH = cols.length ? Math.max(...cols.map((c) => c.h)) : 0;
  const w = 56 + dw + (cols.length ? 40 + tw : 0);
  const h = Math.ceil(hdr + Math.max(dh, colH) + 36);
  const inst = res.items.reduce((a, b) => a + b.count, 0);
  const tables = cols.length ? `<div style="display: flex; gap: 32px; align-items: flex-start; margin-left: 40px; margin-top: 14px">${cols.map((c) => `<table class="at">${tableHead()}<tbody>${c.rows.join('')}</tbody></table>`).join('')}</div>` : '';
  const html = `<div style="width: ${w}px; height: ${h}px; box-sizing: border-box; padding: 24px 28px; background: #ffffff; border: 2px solid #cbd5e1; border-radius: 12px; font-family: Manrope, sans-serif; color: #111827">
<div style="font: 800 12px/16px Manrope, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b">Anatomía con medidas · ${esc(vwLabel)} · modo claro</div>
<div style="font: 800 26px/32px Manrope, sans-serif; margin: 2px 0 4px">${esc(scr.t)}</div>
<div style="font: 500 15px/20px Manrope, sans-serif; color: #374151">Ruta #${esc(scr.h)} · documento ${res.doc.w} × ${res.doc.h} px · ${res.items.length} grupos de elementos (${inst} instancias) · imagen a ${(dw / res.doc.w).toFixed(2).replace(/\.?0+$/, '')}×${cols.length ? ' · tabla de componentes a la derecha' : ''}</div>
<div style="font: 600 14px/20px Manrope, sans-serif; color: #1f2937; margin-top: 10px">${legendHtml()}</div>
<div style="display: flex; align-items: flex-start"><img src="${src}" alt="Anatomía con medidas de ${esc(scr.t)}" width="${dw}" height="${dh}" style="display: block; margin-top: 14px; width: ${dw}px; height: ${dh}px; border: 1px solid #e2e8f0">${tables}</div>
</div>`;
  return { w, h, html };
}

export async function captureAnatomy(browser, enc, role, scr, vw, o) {
  const stem = `${role}-${scr.k}-${vw}`;
  const meta = path.join(o.dir, `${stem}.json`), webp = path.join(o.dir, `${stem}.webp`);
  if (!o.force && fs.existsSync(meta) && fs.existsSync(webp)) return { ...JSON.parse(fs.readFileSync(meta, 'utf8')), webpFile: webp, cached: true };
  const pre = vw === 390 && scr.mpre ? scr.mpre : scr.pre;
  const tmp = path.join(o.dir, 'tmp');
  fs.mkdirSync(tmp, { recursive: true });
  const prepare = async (page) => {
    await o.runPre(page, pre, `${stem}-anat`);
    await page.waitForTimeout(250);
    await page.evaluate(() => { document.querySelectorAll('details.demo').forEach((e) => e.remove()); document.querySelectorAll('*').forEach((e) => { if (getComputedStyle(e).position === 'sticky') e.style.setProperty('position', 'static', 'important'); }); window.scrollTo(0, 0); });
  };
  const res = await anatomyFor(browser, role, scr.h, vw, tmp, { shootAllModes: false, prepare, skipPlain: true, stem });
  const png = path.join(tmp, res.files.anatomia);
  const out = await enc.encode(fs.readFileSync(png), { q: 0.75 });
  fs.writeFileSync(webp, out.buf);
  fs.unlinkSync(png);
  const data = { items: res.items, doc: res.doc, img: { w: out.w, h: out.h }, bytes: out.buf.length };
  fs.writeFileSync(meta, JSON.stringify(data));
  return { ...data, webpFile: webp, cached: false };
}
