import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const HERE = path.dirname(fileURLToPath(import.meta.url));
const DESIGN = path.resolve(HERE, '..');
const REGISTRY = path.resolve(opt('registry', `${DESIGN}/indice-lienzos.json`));
const OUT = path.resolve(opt('out', `${HERE}/build-indice/index.html`));
const reg = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
const H = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const roles = [...new Set(reg.lienzos.map((x) => x.rol))];
const total = reg.lienzos.length;
const pant = reg.lienzos.reduce((a, x) => a + (x.pantallas || 0), 0);
const fmtDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const card = (x) => {
  const pend = x.estado !== 'completo';
  const meta = x.caso === 'componentes' ? `${x.componentes} componentes` : `${x.pantallas} pantallas y estados`;
  return `<article class="card" data-q="${H((x.titulo + ' ' + x.descripcion + ' ' + x.rol + ' ' + x.estado).toLowerCase())}">
<h3>${x.url ? `<a href="${H(x.url)}">${H(x.titulo)}</a>` : H(x.titulo)}</h3>
<p>${H(x.descripcion)}</p>
<div class="meta"><span class="chip">${H(meta)}</span><span class="chip ${pend ? 'warn' : 'ok'}">${H(x.estado)}</span><span class="chip">${x.archivos} archivos · ${(x.bytes / 1e6).toFixed(1)} MB</span><span class="chip">${H(fmtDate(x.fecha))}</span></div>
<a class="open" href="${H(x.url || '#')}">Abrir lienzo</a>
</article>`;
};
const sections = roles.map((r) => `<section class="role" data-role="${H(r)}"><h2>${H(cap(r))}</h2><div class="grid">${reg.lienzos.filter((x) => x.rol === r).map(card).join('\n')}</div></section>`).join('\n');
const html = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="claude:search" content="Índice general de los lienzos de diseño de Agustina Bermejo: un lienzo por rol y caso de uso (pantallas en cuatro modos, flujos, anatomía con medidas, interacciones y componentes). Roles: ${H(roles.map(cap).join(', '))}.">
<title>Agustina Bermejo — Índice de lienzos de diseño</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
<style>
:root{--bg:#f8fafc;--surface:#ffffff;--ink:#0f172a;--soft:#475569;--line:#d1d5db;--accent:#0f766e;--link:#1d4ed8;--okbg:#dcfce7;--okink:#166534;--wbg:#fef3c7;--wink:#92400e;--chip:#f1f5f9}
:root[data-theme=dark]{--bg:#0b1220;--surface:#111a2e;--ink:#e5e7eb;--soft:#a5b0c2;--line:#2b3750;--accent:#5eead4;--link:#93c5fd;--okbg:#14532d;--okink:#bbf7d0;--wbg:#78350f;--wink:#fde68a;--chip:#1c2740}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:500 15px/22px Manrope,system-ui,sans-serif}
header{max-width:1200px;margin:0 auto;padding:40px 24px 8px;display:flex;gap:16px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap}
h1{margin:0;font-size:32px;line-height:40px;font-weight:800}
.sub{color:var(--soft);max-width:760px;margin:6px 0 0}
button.theme{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:8px 16px;font:700 14px Manrope,sans-serif;cursor:pointer;min-height:44px}
main{max-width:1200px;margin:0 auto;padding:8px 24px 64px}
.tools{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin:16px 0 8px}
label.s{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:13px;color:var(--soft);flex:1;min-width:260px}
input[type=search]{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:10px;padding:0 14px;font:500 16px Manrope,sans-serif;min-height:44px}
.count{color:var(--soft);font-size:13px}
h2{font-size:22px;margin:32px 0 12px;font-weight:800}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:8px}
.card h3{margin:0;font-size:17px;line-height:24px;font-weight:800}
.card p{margin:0;color:var(--soft);font-size:14px;line-height:21px;flex:1}
a{color:var(--link);font-weight:700}
.meta{display:flex;gap:6px;flex-wrap:wrap}
.chip{background:var(--chip);border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;color:var(--soft)}
.chip.ok{background:var(--okbg);color:var(--okink)}
.chip.warn{background:var(--wbg);color:var(--wink)}
.open{display:inline-flex;align-items:center;min-height:44px;margin-top:4px}
.legend{margin-top:40px;border-top:1px solid var(--line);padding-top:20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px 32px;font-size:14px;color:var(--soft)}
.legend b{color:var(--ink)}
.empty{color:var(--soft);padding:24px 0}
[hidden]{display:none!important}
</style>
</head>
<body>
<header>
<div><h1>Índice de lienzos de diseño</h1><p class="sub">Agustina Bermejo · un lienzo por rol y caso de uso, generados desde los prototipos HTML reales. ${total} lienzos · ${pant} pantallas y estados.</p></div>
<button class="theme" type="button" id="theme" aria-pressed="false">Tema oscuro</button>
</header>
<main>
<div class="tools"><label class="s">Buscar por rol, caso de uso o estado<input type="search" id="q" placeholder="Ej.: pagar, asistencia, pendientes"></label><span class="count" id="count" aria-live="polite"></span></div>
${sections || '<p class="empty">Todavía no hay lienzos publicados.</p>'}
<p class="empty" id="none" hidden>Ningún lienzo coincide con la búsqueda.</p>
<div class="legend">
<div><b>Pantallas</b> en cuatro modos: escritorio claro y oscuro (1280 px) y móvil claro y oscuro (390 px, ampliado ×2).</div>
<div><b>Anatomía</b>: captura con medidas, cotas, padding y gap, y tabla de componentes (nº, componente real, medidas, tipografía, tokens).</div>
<div><b>Interacciones</b>: elementos clickeables numerados con su destino.</div>
<div><b>Completo</b>: el flujo no tiene ramas pendientes. <b>Con ramas pendientes</b>: hay estados no dibujados en el prototipo o reglas a confirmar con el dueño.</div>
</div>
</main>
<script>
const root = document.documentElement, btn = document.getElementById('theme');
const set = (t) => { root.setAttribute('data-theme', t); btn.textContent = t === 'dark' ? 'Tema claro' : 'Tema oscuro'; btn.setAttribute('aria-pressed', t === 'dark'); try { localStorage.setItem('ab-index-theme', t); } catch (e) {} };
let saved = null; try { saved = localStorage.getItem('ab-index-theme'); } catch (e) {}
set(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
btn.addEventListener('click', () => set(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
const q = document.getElementById('q'), cards = [...document.querySelectorAll('.card')], count = document.getElementById('count');
const apply = () => {
  const t = q.value.trim().toLowerCase(); let n = 0;
  cards.forEach((c) => { const ok = !t || c.dataset.q.includes(t); c.hidden = !ok; if (ok) n++; });
  document.querySelectorAll('.role').forEach((r) => { r.hidden = ![...r.querySelectorAll('.card')].some((c) => !c.hidden); });
  document.getElementById('none').hidden = n > 0 || !cards.length;
  count.textContent = n + ' de ' + cards.length + ' lienzos';
};
q.addEventListener('input', apply); apply();
</script>
</body>
</html>
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
console.log(`índice generado: ${OUT} (${total} lienzos, ${html.length} bytes)`);
