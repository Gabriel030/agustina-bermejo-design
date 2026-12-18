import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, protoUrl, VIEWPORTS, slug } from '../lib.mjs';
import { reverseColor, reverseRadius } from '../reverse-token.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (n) => args.includes('--' + n);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };

if (flag('help') || args.length === 0) {
  console.log(`uso:
  node visual-diff.mjs --ref-proto <rol> --ref-hash <ruta> --app-url <url> [opciones]
  node visual-diff.mjs --ref-proto <rol> --ref-hash <ruta> --app-proto <rol> --app-hash <ruta>
opciones:
  --viewports 1280,390     --modes light,dark     --out <carpeta>   --name <etiqueta>
  --user <usuario>         login en la app (la contrasena va en APP_PASSWORD; ver docs/context/test-users.md)
  --login-url <url>        default <origen de app-url>/login
  --mask "sel1,sel2"       selectores ocultados en ambas capturas (datos dinamicos)
  --ref-url <url|file://>  referencia arbitraria en lugar de --ref-proto
  --size-tol 2 --pad-tol 2 --radius-tol 1 --font-tol 0.5 --pixel-max 6 --major-max-pct 5
  --strict-order           una inversion de orden bloquea (por defecto bloquea)
salida: <out>/<name>/informe.md, informe.json, <vp>-<modo>-ref|app|diff|sbs.png. Exit 0 = PASA, 1 = NO PASA, 2 = error.`);
  process.exit(args.length ? 0 : 2);
}

const TOL = {
  size: +opt('size-tol', 2),
  pad: +opt('pad-tol', 2),
  radius: +opt('radius-tol', 1),
  font: +opt('font-tol', 0.5),
  pixelMax: +opt('pixel-max', 6),
  majorMaxPct: +opt('major-max-pct', 5),
  colorChannel: 10,
  pxChannel: 32,
};
const viewports = opt('viewports', '1280,390').split(',').map(Number);
const modes = opt('modes', 'light,dark').split(',');
const maskSel = opt('mask', '');
const user = opt('user', null);
const password = process.env.APP_PASSWORD || null;

function refTarget() {
  if (opt('ref-url', null)) return { url: opt('ref-url'), proto: false };
  return { url: protoUrl(opt('ref-proto')) + '#' + opt('ref-hash', 'inicio'), proto: true, label: `prototipo ${opt('ref-proto')}#${opt('ref-hash', 'inicio')}` };
}
function appTarget() {
  if (opt('app-proto', null)) return { url: protoUrl(opt('app-proto')) + '#' + opt('app-hash', 'inicio'), proto: true, label: `prototipo ${opt('app-proto')}#${opt('app-hash', 'inicio')}` };
  return { url: opt('app-url'), proto: false, label: opt('app-url') };
}
const REF = refTarget();
const APP = appTarget();
if (!REF.url || !APP.url) { console.error('falta --ref-proto/--ref-url y --app-url/--app-proto'); process.exit(2); }
REF.label = REF.label || REF.url;
const NAME = opt('name', slug(`${REF.label}__vs__${APP.label}`).slice(0, 80));
const OUT = path.join(opt('out', path.join(HERE, 'resultados')), NAME);
fs.mkdirSync(OUT, { recursive: true });

const FEATURES_FN = `() => {
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgb = (css) => {
    if (!css || css === 'transparent' || css === 'rgba(0, 0, 0, 0)') return null;
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = css; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], Math.round(d[3] / 255 * 100) / 100];
  };
  const own = (el) => { let t = ''; for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent; return t.replace(/\\s+/g, ' ').trim(); };
  const full = (el) => (el.textContent || '').replace(/\\s+/g, ' ').trim();
  const out = [];
  const typeOf = (el, cs, r) => {
    const tag = el.tagName.toLowerCase();
    const cls = (el.getAttribute('class') || '');
    const slot = el.getAttribute('data-slot') || '';
    const role = el.getAttribute('role') || '';
    if (tag === 'svg') return 'icon';
    if (tag === 'table') return 'table';
    if (tag === 'th') return 'th';
    if (tag === 'td') return 'td';
    if (/^h[1-3]$/.test(tag)) return 'heading';
    if (['input', 'select', 'textarea'].includes(tag)) { const t = el.getAttribute('type'); return ['checkbox', 'radio', 'hidden'].includes(t) ? null : 'field'; }
    if (role === 'tab' || /(^|\\s)tab(\\s|$)/.test(cls) || slot === 'tabs-trigger') return 'tab';
    if (/(^|\\s)pill(\\s|$)/.test(cls) || slot === 'status-pill' || slot === 'badge') return 'pill';
    if (role === 'note' || role === 'alert' || /(^|\\s)(notice|banner)(\\s|$)/.test(cls)) return 'notice';
    if (tag === 'button' || role === 'button' || slot === 'button' || /(^|\\s)btn(\\s|$)/.test(cls)) return 'button';
    const bw = num(cs.borderTopWidth) + num(cs.borderBottomWidth) + num(cs.borderLeftWidth) + num(cs.borderRightWidth);
    const bg = rgb(cs.backgroundColor);
    const rad = num(cs.borderTopLeftRadius);
    if (bw > 0 && bg && bg[3] > 0.9 && rad >= 10 && rad <= 17 && r.width >= 160 && r.height >= 40) return 'card';
    if (tag === 'a' && own(el)) return 'link';
    if (own(el)) return 'text';
    return null;
  };
  const walk = (el) => {
    const tag = el.tagName.toLowerCase();
    if (['script', 'style', 'head', 'meta', 'link', 'title', 'noscript', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'g'].includes(tag)) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && !el.classList.contains('sr-only') && !el.closest('[class*="sr-only"]') && !el.closest('details:not([open]) > :not(summary)')) {
      const type = typeOf(el, cs, r);
      if (type) {
        const t = (type === 'field' ? (el.placeholder || el.getAttribute('aria-label') || '') : type === 'icon' ? '' : (type === 'text' || type === 'link') ? own(el) : (el.getAttribute('aria-label') || full(el))).slice(0, 90);
        out.push({
          type, tag, text: t,
          x: Math.round((r.left + scrollX) * 10) / 10, y: Math.round((r.top + scrollY) * 10) / 10, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
          pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(num),
          radius: Math.max(num(cs.borderTopLeftRadius), num(cs.borderTopRightRadius)),
          bw: num(cs.borderTopWidth),
          fs: num(cs.fontSize), fw: cs.fontWeight, color: rgb(cs.color), bg: rgb(cs.backgroundColor), border: rgb(cs.borderTopColor),
          disabled: el.disabled === true || el.getAttribute('aria-disabled') === 'true',
          cls: (el.getAttribute('class') || '').slice(0, 80),
        });
      }
    }
    for (const ch of el.children) walk(ch);
  };
  walk(document.body);
  return { items: out, doc: { w: document.documentElement.scrollWidth, h: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) } };
}`;

async function login(ctx, page, target) {
  if (!user || target.proto) return;
  if (!password) { console.error('falta APP_PASSWORD para el login (ver docs/context/test-users.md)'); process.exit(2); }
  const origin = new URL(target.url).origin;
  await page.goto(opt('login-url', origin + '/login'));
  await page.getByPlaceholder('DNI o email').fill(user);
  await page.locator('input[type=password]').fill(password);
  await page.getByRole('button', { name: 'Ingresar' }).click();
  await page.waitForTimeout(2500);
  const gate = page.getByRole('button', { name: 'Continuar' });
  if (await gate.count()) { await page.locator('[role=checkbox]').first().click(); await gate.click(); await page.waitForTimeout(1500); }
}

async function capture(browser, target, vw, mode) {
  const ctx = await browser.newContext({ viewport: VIEWPORTS[vw], locale: 'es-AR', reducedMotion: 'reduce', deviceScaleFactor: 1, isMobile: vw === 390, hasTouch: vw === 390 });
  const page = await ctx.newPage();
  await page.addInitScript((m) => { try { localStorage.setItem('theme', m); localStorage.setItem('tema', m); } catch (e) {} }, mode);
  await login(ctx, page, target);
  await page.goto(target.url, { waitUntil: 'load' });
  if (target.proto) await page.reload({ waitUntil: 'load' });
  await page.evaluate((m) => { document.documentElement.setAttribute('data-theme', m); document.documentElement.dataset.theme = m; }, mode);
  if (!target.proto) {
    await page.waitForFunction(() => !document.querySelector('[aria-busy="true"],.animate-pulse,.animate-spin,[role=progressbar]'), null, { timeout: +opt('settle-ms', 30000) }).catch(() => console.error('aviso: la pantalla sigue cargando tras el tiempo de espera'));
  }
  await page.waitForTimeout(target.proto ? 300 : 1800);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.evaluate(() => {
    const main = document.getElementById('main-content');
    if (!main) return;
    let e = main;
    while (e && e !== document.documentElement) { e.style.height = 'auto'; e.style.maxHeight = 'none'; e.style.overflow = 'visible'; e = e.parentElement; }
    document.documentElement.style.height = 'auto';
    document.body.style.height = 'auto';
  });
  await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
  const raw = await page.evaluate(`(${FEATURES_FN})()`);
  const plain = await page.screenshot({ fullPage: true });
  const css = '*{color:transparent!important;text-shadow:none!important;-webkit-text-fill-color:transparent!important}input::placeholder,textarea::placeholder{color:transparent!important}' + (maskSel ? `${maskSel}{visibility:hidden!important}` : '');
  const handle = await page.addStyleTag({ content: css });
  const masked = await page.screenshot({ fullPage: true });
  await ctx.close();
  return { raw, plain, masked };
}

const norm = (t) => t.toLowerCase().replace(/\d+([.,]\d+)*/g, '#').replace(/\s+/g, ' ').trim();
const tokenOf = (c, mode) => { if (!c) return null; const r = reverseColor(c, mode); return r.exact ? r.matches[0].token : null; };
const chanDiff = (a, b) => (!a && !b ? 0 : !a || !b ? 255 : Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2])));

function structural(ref, app, mode) {
  const res = { counts: [], missing: [], extra: [], order: [], pairs: 0, blockers: [], majors: [], minors: [] };
  const types = [...new Set([...ref.map((i) => i.type), ...app.map((i) => i.type)])];
  const structural = ['button', 'tab', 'field', 'pill', 'notice', 'card', 'table', 'th', 'heading'];
  for (const t of types) {
    const a = ref.filter((i) => i.type === t).length;
    const b = app.filter((i) => i.type === t).length;
    res.counts.push({ type: t, ref: a, app: b, delta: b - a, blocking: structural.includes(t) && a !== b });
  }
  const matchedPairs = [];
  for (const t of types) {
    const R = ref.filter((i) => i.type === t);
    const A = app.filter((i) => i.type === t);
    const usedA = new Set();
    const labeled = !['card', 'table', 'icon', 'td'].includes(t);
    if (labeled) {
      const buckets = new Map();
      A.forEach((it, idx) => { const k = norm(it.text); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(idx); });
      for (const r of R) {
        const k = norm(r.text);
        const list = buckets.get(k);
        if (list && list.length) { const idx = list.shift(); usedA.add(idx); matchedPairs.push([r, A[idx]]); }
        else if (structural.includes(t) || t === 'link') res.missing.push({ type: t, text: r.text, at: `${Math.round(r.x)},${Math.round(r.y)}` });
      }
      A.forEach((it, idx) => { if (!usedA.has(idx) && (structural.includes(t))) res.extra.push({ type: t, text: it.text, at: `${Math.round(it.x)},${Math.round(it.y)}` }); });
    } else {
      const n = Math.min(R.length, A.length);
      for (let k = 0; k < n; k++) matchedPairs.push([R[k], A[k]]);
    }
  }
  res.pairs = matchedPairs.length;
  const ordered = matchedPairs.filter(([r]) => ['heading', 'button', 'tab', 'th', 'notice'].includes(r.type)).sort((x, y) => x[0].y - y[0].y || x[0].x - y[0].x);
  let maxApp = null;
  for (const [r, a] of ordered) {
    const key = a.y * 10000 + a.x;
    const rowRef = Math.round(r.y / 8);
    if (maxApp !== null && key < maxApp.key - 16 * 10000) res.order.push({ type: r.type, text: r.text, refAt: `${Math.round(r.x)},${Math.round(r.y)}`, appAt: `${Math.round(a.x)},${Math.round(a.y)}`, after: maxApp.text });
    if (maxApp === null || key > maxApp.key) maxApp = { key, text: r.text };
  }
  const add = (sev, r, a, what, rv, av, extra) => res[sev === 'blocker' ? 'blockers' : sev === 'major' ? 'majors' : 'minors'].push({ type: r.type, text: r.text.slice(0, 40), what, ref: rv, app: av, ...(extra || {}) });
  for (const [r, a] of matchedPairs) {
    if (r.type === 'icon') continue;
    const boxy = ['button', 'tab', 'field', 'pill', 'card', 'notice', 'th'].includes(r.type);
    if (boxy) {
      const dh = Math.abs(r.h - a.h);
      if (dh > TOL.size) add(dh > 4 ? 'blocker' : 'major', r, a, 'alto', r.h, a.h);
      const dw = Math.abs(r.w - a.w);
      if (['button', 'pill'].includes(r.type) && dw > TOL.size * 2) add(dw > 8 ? 'major' : 'minor', r, a, 'ancho', r.w, a.w);
      r.pad.forEach((p, k) => { const d = Math.abs(p - a.pad[k]); if (d > TOL.pad) add(d > 6 ? 'major' : 'minor', r, a, 'padding-' + ['sup', 'der', 'inf', 'izq'][k], p, a.pad[k]); });
      const dr = Math.abs(r.radius - a.radius);
      if (dr > TOL.radius && !(r.radius >= 999 && a.radius >= 999)) {
        const rt = reverseRadius(r.radius).matches[0]?.token, at = reverseRadius(a.radius).matches[0]?.token;
        add(dr >= 2 ? 'blocker' : 'minor', r, a, 'radio', `${r.radius}${rt ? ' (' + rt + ')' : ''}`, `${a.radius}${at ? ' (' + at + ')' : ''}`);
      }
      const bgd = chanDiff(r.bg, a.bg);
      if (bgd > TOL.colorChannel) add('blocker', r, a, 'fondo', `${tokenOf(r.bg, mode) || JSON.stringify(r.bg)}`, `${tokenOf(a.bg, mode) || JSON.stringify(a.bg)}`);
      const bd = r.bw > 0 || a.bw > 0 ? chanDiff(r.border, a.border) : 0;
      if (Math.abs(r.bw - a.bw) > 0.5) add('major', r, a, 'ancho de borde', r.bw, a.bw);
      else if (bd > TOL.colorChannel && r.bw > 0) add('major', r, a, 'color de borde', tokenOf(r.border, mode) || JSON.stringify(r.border), tokenOf(a.border, mode) || JSON.stringify(a.border));
    }
    if (r.text || ['th', 'td'].includes(r.type)) {
      const df = Math.abs(r.fs - a.fs);
      if (df > TOL.font) add(df > 1 ? 'blocker' : 'minor', r, a, 'tamano de fuente', r.fs, a.fs);
      if (String(r.fw) !== String(a.fw) && r.text) add(Math.abs(r.fw - a.fw) >= 200 ? 'major' : 'minor', r, a, 'peso de fuente', r.fw, a.fw);
      const cd = chanDiff(r.color, a.color);
      if (cd > TOL.colorChannel && r.text) add('major', r, a, 'color de texto', tokenOf(r.color, mode) || JSON.stringify(r.color), tokenOf(a.color, mode) || JSON.stringify(a.color));
    }
  }
  return res;
}

async function sbs(browser, refPng, appPng, labels) {
  const page = await browser.newPage();
  const b64 = (b) => 'data:image/png;base64,' + b.toString('base64');
  await page.setContent('<canvas id="c"></canvas>');
  const r = await page.evaluate(async ({ a, b, labels, pxMax }) => {
    const load = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = src; });
    const [ia, ib] = await Promise.all([load(a.plain), load(b.plain)]);
    const [ma, mb] = await Promise.all([load(a.masked), load(b.masked)]);
    const W = Math.max(ia.width, ib.width), H = Math.max(ia.height, ib.height);
    const oh = Math.min(ma.height, mb.height), ow = Math.min(ma.width, mb.width);
    const mk = (img, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); return x; };
    const xa = mk(ma, ow, oh), xb = mk(mb, ow, oh);
    const da = xa.getImageData(0, 0, ow, oh), db = xb.getImageData(0, 0, ow, oh);
    const diffC = document.createElement('canvas'); diffC.width = W; diffC.height = H;
    const dx = diffC.getContext('2d');
    dx.fillStyle = '#fff'; dx.fillRect(0, 0, W, H);
    dx.globalAlpha = 0.25; dx.drawImage(mb, 0, 0); dx.globalAlpha = 1;
    const out = dx.getImageData(0, 0, ow, oh);
    let bad = 0;
    for (let i = 0; i < da.data.length; i += 4) {
      const d = Math.abs(da.data[i] - db.data[i]) + Math.abs(da.data[i + 1] - db.data[i + 1]) + Math.abs(da.data[i + 2] - db.data[i + 2]);
      if (d > pxMax) { bad++; out.data[i] = 255; out.data[i + 1] = 0; out.data[i + 2] = 80; out.data[i + 3] = 255; }
    }
    dx.putImageData(out, 0, 0);
    if (ia.height !== ib.height) { dx.fillStyle = 'rgba(255,170,0,.35)'; dx.fillRect(0, oh, W, H - oh); }
    const gap = 16, head = 28;
    const S = document.createElement('canvas'); S.width = W * 3 + gap * 2; S.height = H + head;
    const sx = S.getContext('2d');
    sx.fillStyle = '#222'; sx.fillRect(0, 0, S.width, S.height);
    sx.fillStyle = '#fff'; sx.font = '600 16px sans-serif';
    sx.fillText(labels[0], 8, 19); sx.fillText(labels[1], W + gap + 8, 19); sx.fillText('diferencia (texto enmascarado)', 2 * (W + gap) + 8, 19);
    sx.drawImage(ia, 0, head); sx.drawImage(ib, W + gap, head); sx.drawImage(diffC, 2 * (W + gap), head);
    const url = (c) => c.toDataURL('image/png');
    return { pct: bad / (ow * oh) * 100, bad, area: ow * oh, hRef: ia.height, hApp: ib.height, diff: url(diffC), sbs: url(S) };
  }, { a: { plain: b64(refPng.plain), masked: b64(refPng.masked) }, b: { plain: b64(appPng.plain), masked: b64(appPng.masked) }, labels, pxMax: TOL.pxChannel });
  await page.close();
  return r;
}

const browser = await launch();
const report = { name: NAME, ref: REF.label, app: APP.label, generatedAt: new Date().toISOString(), tolerances: TOL, results: [] };
let allPass = true;
for (const mode of modes) {
  for (const vw of viewports) {
    const id = `${vw}-${mode === 'light' ? 'claro' : 'oscuro'}`;
    let refC, appC;
    try {
      refC = await capture(browser, REF, vw, mode);
      appC = await capture(browser, APP, vw, mode);
    } catch (e) {
      console.error('error de captura', id, e.message);
      process.exit(2);
    }
    fs.writeFileSync(path.join(OUT, `${id}-ref.png`), refC.plain);
    fs.writeFileSync(path.join(OUT, `${id}-app.png`), appC.plain);
    const px = await sbs(browser, refC, appC, ['REFERENCIA ' + REF.label, 'IMPLEMENTADA ' + APP.label]);
    fs.writeFileSync(path.join(OUT, `${id}-diff.png`), Buffer.from(px.diff.split(',')[1], 'base64'));
    fs.writeFileSync(path.join(OUT, `${id}-sbs.png`), Buffer.from(px.sbs.split(',')[1], 'base64'));
    const st = structural(refC.raw.items, appC.raw.items, mode);
    const heightDeltaPct = Math.abs(px.hRef - px.hApp) / px.hRef * 100;
    const majorPct = st.pairs ? st.majors.length / st.pairs * 100 : 0;
    const reasons = [];
    if (st.blockers.length) reasons.push(`${st.blockers.length} desvios bloqueantes`);
    if (st.missing.length) reasons.push(`${st.missing.length} componentes/etiquetas faltantes`);
    if (st.counts.some((c) => c.blocking)) reasons.push('cantidad distinta de ' + st.counts.filter((c) => c.blocking).map((c) => c.type).join(', '));
    if (st.order.length) reasons.push(`${st.order.length} inversiones de orden`);
    if (majorPct > TOL.majorMaxPct) reasons.push(`desvios mayores ${majorPct.toFixed(1)}% > ${TOL.majorMaxPct}%`);
    if (px.pct > TOL.pixelMax) reasons.push(`pixeles distintos ${px.pct.toFixed(2)}% > ${TOL.pixelMax}%`);
    if (heightDeltaPct > 15) reasons.push(`alto de pagina distinto ${heightDeltaPct.toFixed(1)}% > 15%`);
    const pass = reasons.length === 0;
    if (!pass) allPass = false;
    report.results.push({ id, vw, mode, pass, reasons, pixelDiffPct: +px.pct.toFixed(3), pageHeight: { ref: px.hRef, app: px.hApp, deltaPct: +heightDeltaPct.toFixed(1) }, pairs: st.pairs, majorPct: +majorPct.toFixed(1), ...st });
    console.log(`${id}: ${pass ? 'PASA' : 'NO PASA'}  pixeles ${px.pct.toFixed(2)}%  bloqueantes ${st.blockers.length}  mayores ${st.majors.length}  menores ${st.minors.length}  faltan ${st.missing.length}  orden ${st.order.length}`);
  }
}
await browser.close();

const L = [];
L.push(`# Informe de contrato visual`, '', `- Referencia: ${REF.label}`, `- Implementada: ${APP.label}`, `- Generado: ${report.generatedAt}`, `- Tolerancias: tamano ±${TOL.size}px, padding ±${TOL.pad}px, radio ±${TOL.radius}px, fuente ±${TOL.font}px, color ±${TOL.colorChannel}/255 por canal, pixeles distintos max ${TOL.pixelMax}% (texto enmascarado), desvios mayores max ${TOL.majorMaxPct}% de pares`, '', `## Veredicto global: ${allPass ? 'PASA' : 'NO PASA'}`, '', '| captura | veredicto | pixeles distintos | alto ref → app | pares comparados | bloqueantes | mayores | menores | faltan | orden |', '|---|---|---|---|---|---|---|---|---|---|');
for (const r of report.results) L.push(`| ${r.id} | ${r.pass ? 'PASA' : 'NO PASA'} | ${r.pixelDiffPct}% | ${r.pageHeight.ref} → ${r.pageHeight.app} (${r.pageHeight.deltaPct}%) | ${r.pairs} | ${r.blockers.length} | ${r.majors.length} | ${r.minors.length} | ${r.missing.length} | ${r.order.length} |`);
const tab = (rows, cols) => rows.length ? ['| ' + cols.join(' | ') + ' |', '|' + cols.map(() => '---').join('|') + '|', ...rows.map((x) => '| ' + cols.map((c) => String(x[c] ?? '').replace(/\|/g, '\\|')).join(' | ') + ' |')] : ['(ninguno)'];
for (const r of report.results) {
  L.push('', `## ${r.id} — ${r.pass ? 'PASA' : 'NO PASA'}`, '');
  if (r.reasons.length) L.push('Motivos: ' + r.reasons.join('; '), '');
  L.push(`![${r.id}](${r.id}-sbs.png)`, '', '### Cantidad de componentes por tipo', '', ...tab(r.counts.map((c) => ({ ...c, blocking: c.blocking ? 'BLOQUEA' : '' })), ['type', 'ref', 'app', 'delta', 'blocking']));
  L.push('', '### Faltan en la implementada (existen en la referencia)', '', ...tab(r.missing, ['type', 'text', 'at']));
  L.push('', '### Sobran en la implementada', '', ...tab(r.extra.slice(0, 40), ['type', 'text', 'at']));
  L.push('', '### Orden distinto', '', ...tab(r.order, ['type', 'text', 'refAt', 'appAt', 'after']));
  L.push('', '### Desvios bloqueantes', '', ...tab(r.blockers.slice(0, 60), ['type', 'text', 'what', 'ref', 'app']));
  L.push('', '### Desvios mayores', '', ...tab(r.majors.slice(0, 60), ['type', 'text', 'what', 'ref', 'app']));
  L.push('', `### Desvios menores (primeros 30 de ${r.minors.length})`, '', ...tab(r.minors.slice(0, 30), ['type', 'text', 'what', 'ref', 'app']));
}
fs.writeFileSync(path.join(OUT, 'informe.md'), L.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'informe.json'), JSON.stringify(report, null, 1));
console.log('informe:', path.join(OUT, 'informe.md'));
process.exit(allPass ? 0 : 1);
