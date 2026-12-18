export function extract() {
  const COMP = [
    ['nav.topnav', 'TopNav'], ['.banner', 'Banner de términos'], ['.crumbs', 'Migas de pan'], ['header.ph', 'Encabezado de página'], ['.tabs', 'Pestañas'], ['.seg', 'Segmentado'],
    ['.tcard', 'Tabla de datos'], ['.pill', 'Píldora de estado'], ['.notice', 'Aviso'], ['.empty', 'Estado vacío'], ['.dialog', 'Diálogo'], ['.btn', 'Botón'], ['.stat', 'Tarjeta de indicador'],
    ['a.row, div.row', 'Fila de lista'], ['.kv', 'Lista clave-valor'], ['.field', 'Campo de formulario'], ['.toast', 'Toast'], ['.popover', 'Popover'], ['.cal-grid', 'Grilla de calendario'],
    ['.search', 'Buscador'], ['.infotip', 'Infotip'], ['.sk', 'Esqueleto de carga'], ['.chip', 'Chip de filtro'], ['.menu.open', 'Menú desplegable'], ['.theme-toggle', 'Interruptor de tema'],
    ['.card', 'Tarjeta'], ['.pager', 'Paginador'], ['.bar', 'Barra de progreso'], ['.date-box', 'Caja de fecha'], ['.spin', 'Indicador de espera']
  ];
  const comps = [];
  for (const [sel, name] of COMP) { const n = document.querySelectorAll(sel).length; if (n) comps.push({ name, n }); }
  const sy = window.scrollY, sx = window.scrollX;
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
  const label = (el) => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  const out = [];
  const seen = new Set();
  const INTER = 'a[href], button, [data-act], [data-menu], [data-pop], tr[data-href], input, select, textarea, summary';
  for (const el of document.querySelectorAll(INTER)) {
    if (seen.has(el) || !vis(el)) continue;
    if (el.closest('.sr-only')) continue;
    seen.add(el);
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const parent = el.parentElement ? getComputedStyle(el.parentElement) : cs;
    let cls = '';
    if (el.tagName === 'A' && !el.matches('.btn, .row, .nav-item, .brand, .crumbs a, .menu a, .tab')) {
      const block = el.querySelector('.stat, .card') || cs.display === 'block' && r.height > 40;
      const underlined = cs.textDecorationLine.includes('underline');
      const differs = cs.color !== parent.color || parseInt(cs.fontWeight, 10) >= 600;
      if (block && !el.querySelector('.chev')) cls = 'hidden-yes';
      else if (!underlined && !differs && !block) cls = 'hidden-yes';
    }
    out.push({
      tag: el.tagName.toLowerCase(), itype: el.type || '', text: label(el), href: el.getAttribute('href') || '', dh: el.dataset.href || '', act: el.dataset.act || '', v: el.dataset.v || '', dk: el.dataset.k || '', dt: el.dataset.t || '', did: el.dataset.id || '', dkind: el.dataset.kind || '', dform: el.dataset.form || '', ph: location.hash || '',
      menu: el.dataset.menu || '', pop: el.dataset.pop || '', dis: el.disabled || el.getAttribute('aria-disabled') === 'true', submit: el.type === 'submit',
      role: el.getAttribute('role') || '', inMenu: !!el.closest('.menu'), inDialog: !!el.closest('.dialog'), inNav: !!el.closest('nav.topnav'), cls,
      cname: (el.className && el.className.baseVal === undefined ? String(el.className) : '').slice(0, 60),
      parentSig: el.parentElement ? (el.parentElement.className || el.parentElement.tagName) + '' : '',
      rect: { x: r.left + sx, y: r.top + sy, w: r.width, h: r.height }
    });
  }
  for (const el of document.querySelectorAll('div.row, .stat, .card.stat')) {
    if (el.closest('a, button, [data-act]') || !vis(el)) continue;
    const r = el.getBoundingClientRect();
    out.push({ tag: el.tagName.toLowerCase(), itype: '', text: label(el), href: '', dh: '', act: '', v: '', menu: '', pop: '', dis: el.getAttribute('aria-disabled') === 'true', submit: false, role: '', inMenu: false, inDialog: false, inNav: false, cls: 'looks-no', cname: String(el.className).slice(0, 60), parentSig: '', rect: { x: r.left + sx, y: r.top + sy, w: r.width, h: r.height } });
  }
  return { items: out, comps, docH: Math.ceil(document.body.getBoundingClientRect().height), dialog: !!document.querySelector('.dialog'), hash: location.hash };
}

export function measure(arg) {
  const toRgbCanvas = document.createElement('canvas'); toRgbCanvas.width = 1; toRgbCanvas.height = 1;
  const cx = toRgbCanvas.getContext('2d', { willReadFrequently: true });
  const cache = {};
  const toRgb = (tok) => {
    if (cache[tok]) return cache[tok];
    const px = (bg) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = bg; cx.fillRect(0, 0, 1, 1); cx.fillStyle = tok; cx.fillRect(0, 0, 1, 1); return cx.getImageData(0, 0, 1, 1).data; };
    const w = px('#ffffff'), b = px('#000000');
    const a = Math.min(1, Math.max(0, 1 - (w[0] - b[0]) / 255));
    const r = a > 0.004 ? [0, 1, 2].map((i) => Math.min(255, Math.round(b[i] / a))) : [0, 0, 0];
    return (cache[tok] = a >= 0.995 ? `rgb(${r[0]}, ${r[1]}, ${r[2]})` : `rgba(${r[0]}, ${r[1]}, ${r[2]}, ${Math.round(a * 100) / 100})`);
  };
  const names = new Set();
  for (const ss of document.styleSheets) { try { for (const r of ss.cssRules) { if (r.style) for (const p of r.style) if (p.startsWith('--')) names.add(p); } } catch {} }
  const probe = document.createElement('span'); document.body.appendChild(probe);
  const tokMap = {};
  const SKIP = /^--(fs|r|sh|row|shell|font|fw|lh|sp|space|z|ease|dur)-/;
  for (const n of names) {
    if (SKIP.test(n)) continue;
    probe.style.color = `var(${n})`;
    const c = getComputedStyle(probe).color; if (!c || c === 'rgb(0, 0, 0)' && !/black|ink/.test(n)) { }
    const rgb = toRgb(c);
    (tokMap[rgb] = tokMap[rgb] || []).push(n);
  }
  probe.remove();
  const tokOf = (c) => { if (!c) return ''; const rgb = toRgb(c); if (rgb === 'rgba(0, 0, 0, 0)' || /, 0\)$/.test(rgb)) return 'transparente'; const t = (tokMap[rgb] || []).filter((x) => !/^--(tone|pill)-/.test(x)).slice(0, 2); return `${rgb}${t.length ? ' · ' + t.join(', ') : ''}`; };
  const px = (v) => { const f = parseFloat(v); return Number.isNaN(f) ? v : String(Math.round(f * 100) / 100).replace(/\.0+$/, ''); };
  const box4 = (cs, p) => ['top', 'right', 'bottom', 'left'].map((s) => px(cs.getPropertyValue(`${p}-${s}`))).join(' ');
  return arg.map(([sel, name]) => {
    const el = document.querySelector(sel); if (!el) return null;
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    const bw = ['top', 'right', 'bottom', 'left'].map((s) => px(cs.getPropertyValue(`border-${s}-width`)));
    const radius = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px);
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    return {
      name, sel, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10, padding: box4(cs, 'padding'), margin: box4(cs, 'margin'), gap: cs.display.includes('flex') || cs.display.includes('grid') ? px(cs.rowGap) + (cs.columnGap !== cs.rowGap ? ' / ' + px(cs.columnGap) : '') : '',
      radius: radius.every((x) => x === radius[0]) ? radius[0] : radius.join(' '), border: bw.every((x) => x === bw[0]) ? (bw[0] === '0' ? 'sin borde' : `${bw[0]} ${cs.borderTopStyle} ${tokOf(cs.borderTopColor)}`) : `${bw.join(' ')} ${tokOf(cs.borderTopColor)}`,
      font: `${fam} ${px(cs.fontSize)}px / ${px(cs.lineHeight)} · peso ${cs.fontWeight}${cs.textTransform !== 'none' ? ' · ' + cs.textTransform : ''}${cs.letterSpacing !== 'normal' ? ' · ls ' + px(cs.letterSpacing) : ''}`,
      color: tokOf(cs.color), bg: tokOf(cs.backgroundColor), shadow: cs.boxShadow === 'none' ? '' : cs.boxShadow, display: cs.display
    };
  }).filter(Boolean).concat([{ __bg: tokOf(getComputedStyle(document.body).backgroundColor) , __bgraw: toRgb(getComputedStyle(document.body).backgroundColor) }]);
}
