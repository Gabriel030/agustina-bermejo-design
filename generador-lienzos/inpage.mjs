export function inPage(opts) {
  const INHERITED = ['color','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-align','text-transform','white-space','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','list-style-type','word-break','visibility','border-collapse','font-variant-numeric','text-indent'];
  const PLAIN = ['display','flex-direction','flex-wrap','flex-grow','flex-shrink','justify-content','justify-items','justify-self','align-items','align-self','align-content','row-gap','column-gap','grid-auto-flow','grid-column-start','grid-column-end','grid-row-start','grid-row-end','position','z-index','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left','border-top-width','border-right-width','border-bottom-width','border-left-width','border-top-style','border-right-style','border-bottom-style','border-left-style','border-top-color','border-right-color','border-bottom-color','border-left-color','border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius','background-color','background-image','box-shadow','opacity','overflow-x','overflow-y','text-decoration-line','text-overflow','box-sizing','object-fit','aspect-ratio','transform','table-layout','vertical-align','text-wrap-mode','appearance','outline-style'];
  const DECL = ['width','height','min-width','min-height','max-width','max-height','flex-basis','margin-left','margin-right','margin-top','margin-bottom'];
  const SKIP_TAGS = new Set(['SCRIPT','STYLE','LINK','NOSCRIPT','META','TITLE']);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const cv = document.createElement('canvas'); cv.width = 1; cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const colorCache = {};
  const toRgb = (tok) => {
    if (colorCache[tok]) return colorCache[tok];
    const px = (bg) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = bg; cx.fillRect(0, 0, 1, 1); cx.fillStyle = tok; cx.fillRect(0, 0, 1, 1); return cx.getImageData(0, 0, 1, 1).data; };
    const w = px('#ffffff'), b = px('#000000');
    const a = Math.min(1, Math.max(0, 1 - (w[0] - b[0]) / 255));
    const r = a > 0.004 ? [0, 1, 2].map((i) => Math.min(255, Math.round(b[i] / a))) : [0, 0, 0];
    const out = a >= 0.995 ? `rgb(${r[0]}, ${r[1]}, ${r[2]})` : `rgba(${r[0]}, ${r[1]}, ${r[2]}, ${Math.round(a * 1000) / 1000})`;
    return (colorCache[tok] = out);
  };
  const fixColors = (v) => v.replace(/(?:oklch|oklab|lab|lch|color|hwb|color-mix)\((?:[^()]|\([^()]*\))*\)/g, (m) => toRgb(m));

  const rules = [];
  const walk = (list) => { for (const r of list) {
    if (r.type === 1) rules.push(r);
    else if (r.cssRules && r.type !== 7 && r.type !== 8) {
      if (r.type === 4 && !matchMedia(r.conditionText || r.media.mediaText).matches) continue;
      walk(r.cssRules);
    } } };
  for (const ss of document.styleSheets) { try { walk(ss.cssRules); } catch {} }

  const ifr = document.createElement('iframe');
  ifr.style.cssText = 'position:absolute;width:1280px;height:800px;visibility:hidden';
  document.body.appendChild(ifr);
  const idoc = ifr.contentDocument; idoc.open(); idoc.write('<!doctype html><html><body></body></html>'); idoc.close();
  const baseCache = {};
  const baseline = (el) => {
    const key = el.namespaceURI + el.tagName;
    if (baseCache[key]) return baseCache[key];
    const n = el.namespaceURI === SVGNS ? idoc.createElementNS(SVGNS, el.tagName) : idoc.createElement(el.tagName);
    idoc.body.appendChild(n);
    if (n.tagName === 'A') n.setAttribute('href', '#');
    return (baseCache[key] = idoc.defaultView.getComputedStyle(n));
  };

  const declared = (el, prop) => {
    let val = null;
    for (const r of rules) { let ok = false; try { ok = el.matches(r.selectorText); } catch {} if (!ok) continue; const v = r.style.getPropertyValue(prop); if (v) val = v; }
    const iv = el.style && el.style.getPropertyValue(prop); if (iv) val = iv;
    return val;
  };

  const styleOf = (el, pseudo, parentCS) => {
    const cs = getComputedStyle(el, pseudo || null);
    const base = pseudo ? baseline(document.createElement('span')) : baseline(el);
    const out = [];
    const isSvgInner = el.namespaceURI === SVGNS && el.tagName.toLowerCase() !== 'svg';
    const neutral = baseline(document.createElement('div'));
    for (const p of INHERITED) {
      const v = cs.getPropertyValue(p);
      if (!v) continue;
      if (parentCS) { if (v !== parentCS.getPropertyValue(p) || base.getPropertyValue(p) !== neutral.getPropertyValue(p)) out.push([p, v]); }
      else if (v !== base.getPropertyValue(p)) out.push([p, v]);
    }
    for (const p of PLAIN) {
      let v = cs.getPropertyValue(p);
      if (!v) continue;
      if (v === base.getPropertyValue(p)) continue;
      if (p === 'position' && (v === 'sticky')) continue;
      if (p === 'position' && v === 'fixed') v = 'absolute';
      if (p === 'outline-style') continue;
      if (p === 'appearance' && v === 'auto') continue;
      if (isSvgInner && /^(margin|padding|border|display)/.test(p)) continue;
      out.push([p, v]);
    }
    const pos = out.find(o => o[0] === 'position');
    if (pos && pos[1] !== 'static' && !pseudo) for (const p of ['top','right','bottom','left']) {
      const d = declared(el, p); if (!d || d.trim() === 'auto') continue;
      out.push([p, /var\(|calc\(|clamp\(|min\(|max\(/.test(d) ? cs.getPropertyValue(p) : d.trim()]);
    }
    if (pos && pos[1] !== 'static' && pseudo) for (const p of ['top','right','bottom','left']) { const v = cs.getPropertyValue(p); if (v && v !== 'auto') out.push([p, v]); }
    if (!pseudo && !isSvgInner) {
      for (const p of DECL) {
        const d = declared(el, p);
        if (!d) continue;
        const cv = cs.getPropertyValue(p);
        if (p.startsWith('margin')) { if (d.trim() === 'auto') out.push([p, 'auto']); continue; }
        if (/var\(|calc\(|clamp\(|min\(|max\(/.test(d)) { if (cv && cv !== 'auto' && cv !== 'none' && cv !== 'normal') out.push([p, cv]); }
        else if (d.trim() !== 'auto' && d.trim() !== 'none') out.push([p, d.trim()]);
      }
      const gt = cs.getPropertyValue('grid-template-columns');
      if (cs.display.includes('grid') && gt && gt !== 'none') {
        const tr = gt.split(/\s+/).filter(Boolean).map(parseFloat);
        if (tr.every(x => !isNaN(x))) {
          const allEq = tr.every(x => Math.abs(x - tr[0]) < 0.6);
          out.push(['grid-template-columns', allEq ? `repeat(${tr.length}, minmax(0, 1fr))` : tr.map(x => `minmax(0, ${x}fr)`).join(' ')]);
        }
      }
      const gr = cs.getPropertyValue('grid-template-rows');
      if (cs.display.includes('grid') && gr && gr !== 'none' && declared(el, 'grid-template-rows')) out.push(['grid-template-rows', gr]);
    }
    if (el.namespaceURI === SVGNS && el.tagName.toLowerCase() === 'svg') {
      out.push(['width', el.getBoundingClientRect().width + 'px'], ['height', el.getBoundingClientRect().height + 'px']);
    }
    if (el instanceof HTMLImageElement) { const r = el.getBoundingClientRect(); out.push(['width', r.width + 'px'], ['height', r.height + 'px']); }
    const seen = new Map(); for (const [k, v] of out) seen.set(k, v === '-webkit-center' ? 'center' : fixColors(v));
    return [...seen].map(([k, v]) => `${k}: ${v.replace(/"/g, "'")}`).join('; ');
  };

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{\{/g, '&#123;&#123;');
  const escA = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/\{\{/g, '&#123;&#123;');
  const KEEP = new Set(['aria-label','aria-hidden','aria-current','aria-selected','aria-expanded','role','alt','type','placeholder','title','disabled','checked','selected','colspan','rowspan','for','id','name','scope','viewBox','xmlns','d','cx','cy','r','rx','ry','x','y','x1','x2','y1','y2','points','width','height','stroke-linecap','stroke-linejoin','stroke-width','fill','stroke','fill-rule','clip-rule','transform','opacity','stroke-dasharray','stroke-dashoffset','offset','stop-color','stop-opacity','gradientUnits','clipPathUnits']);
  const stats = { pseudo: 0, elements: 0, clip: 0 };
  const serialize = (el, parentCS) => {
    if (SKIP_TAGS.has(el.tagName)) return '';
    const cs = getComputedStyle(el);
    if (cs.display === 'none') return '';
    if (el === ifr) return '';
    if ((cs.position === 'absolute' || cs.position === 'fixed') && el !== document.body) { const rc = el.getBoundingClientRect(); if (rc.bottom < 0 || rc.right < 0) return ''; }
    stats.elements++;
    const isSvg = el.namespaceURI === SVGNS;
    let tag = el.tagName === 'BODY' ? 'div' : (isSvg ? el.tagName : el.tagName.toLowerCase());
    let attrs = '';
    for (const a of el.attributes) {
      if (a.name === 'href') { if (tag === 'a') attrs += ' href="#"'; continue; }
      if (!KEEP.has(a.name) || a.name === 'checked' || a.name === 'selected') continue;
      if (a.name === 'placeholder') continue;
      if (isSvg && (a.name === 'width' || a.name === 'height') && tag === 'svg') continue;
      if (a.name === 'id') continue;
      attrs += ` ${a.name}="${escA(a.value)}"`;
    }
    if (tag === 'input' && el.value && !/checkbox|radio|file/.test(el.type)) attrs += ` value="${escA(el.value)}"`;
    if (tag === 'input' && /checkbox|radio/.test(el.type) && el.checked) attrs += ' checked=""';
    if (tag === 'option' && el.selected) attrs += ' selected=""';
    if (tag === 'svg' && !el.hasAttribute('xmlns')) attrs += ' xmlns="http://www.w3.org/2000/svg"';
    if (tag === 'svg' && !el.hasAttribute('aria-label') && !el.hasAttribute('aria-hidden')) attrs += ' aria-hidden="true"';
    let st = styleOf(el, null, el.tagName === 'BODY' ? getComputedStyle(document.documentElement) : parentCS);
    if (el.tagName === 'BODY') { st += '; position: relative; margin: 0'; }
    if (cs.position === 'fixed' && el.tagName !== 'BODY') {
      const rc = el.getBoundingClientRect();
      const keep = st.split('; ').filter(s => !/^(top|left|right|bottom|transform|position|z-index|width|height):/.test(s));
      if (rc.width >= innerWidth * 0.9 && rc.height >= innerHeight * 0.9) { stats.clip = innerHeight; st = keep.concat(['position: absolute', 'top: 0px', 'left: 0px', 'right: 0px', `height: ${innerHeight}px`, 'z-index: 100']).join('; '); }
      else st = keep.concat(['position: absolute', `top: ${Math.round(rc.top + scrollY)}px`, `left: ${Math.round(rc.left)}px`, 'width: max-content', 'z-index: 200']).join('; ');
    }
    const VOID = new Set(['input','img','br','hr','col','path','circle','rect','line','polyline','polygon','ellipse','stop']);
    const pseudoHtml = (ps) => {
      const pcs = getComputedStyle(el, ps);
      const c = pcs.content;
      if (!c || c === 'none' || c === 'normal') return '';
      if (pcs.display === 'none') return '';
      stats.pseudo++;
      let text = c.startsWith('"') ? c.slice(1, -1) : '';
      return `<span aria-hidden="true" style="${styleOf(el, ps, cs).replace(/"/g, "'")}">${esc(text)}</span>`;
    };
    let inner = pseudoHtml('::before');
    const flexish = /flex|grid|table/.test(cs.display) && !/inline/.test(cs.display) || cs.display === 'table-row';
    for (const n of el.childNodes) {
      if (n.nodeType === 3) {
        let t = n.textContent.replace(/\s+/g, ' ');
        if (!t.trim()) { if (!flexish && n.previousSibling && n.nextSibling && cs.whiteSpace !== 'pre') inner += ' '; continue; }
        inner += esc(t);
      } else if (n.nodeType === 1) inner += serialize(n, cs);
    }
    inner += pseudoHtml('::after');
    if (tag === 'textarea') inner = esc(el.value);
    let overlay = '';
    if ((tag === 'input' || tag === 'textarea') && el.getAttribute('placeholder') && !el.value) {
      let op = el.parentElement; while (op && getComputedStyle(op).position === 'static') op = op.parentElement;
      const ob = op ? op.getBoundingClientRect() : { left: 0, top: 0 };
      const ocs = op ? getComputedStyle(op) : null;
      const rc = el.getBoundingClientRect();
      const pcs = getComputedStyle(el, '::placeholder');
      const padL = parseFloat(cs.paddingLeft) || 0;
      const ph = fixColors(pcs.color && pcs.color !== cs.color ? pcs.color : 'rgba(110, 110, 120, 0.9)');
      stats.overlays = (stats.overlays || 0) + 1;
      overlay = `<span aria-hidden="true" style="position: absolute; left: ${Math.round((rc.left - ob.left - (ocs ? parseFloat(ocs.borderLeftWidth) : 0) + padL) * 10) / 10}px; top: ${Math.round((rc.top - ob.top - (ocs ? parseFloat(ocs.borderTopWidth) : 0)) * 10) / 10}px; height: ${rc.height}px; width: ${Math.max(0, rc.width - padL)}px; display: flex; align-items: center; overflow: hidden; white-space: nowrap; pointer-events: none; color: ${ph}; font-family: ${cs.fontFamily.replace(/"/g, "'")}; font-size: ${cs.fontSize}; font-weight: ${cs.fontWeight}">${esc(el.getAttribute('placeholder'))}</span>`;
    }
    const open = `<${tag}${attrs}${st ? ` style="${escA(st)}"` : ''}>`;
    if (VOID.has(tag) && !isSvg || (isSvg && VOID.has(tag) && !inner)) return open.replace(/>$/, '/>').replace(/^<(input|img|br|hr|col)/, '<$1') + overlay;
    return `${open}${inner}</${tag}>${overlay}`;
  };

  if (opts && opts.sel) {
    const root = document.querySelector(opts.sel);
    if (!root) { ifr.remove(); return null; }
    const rc = root.getBoundingClientRect();
    const frag = serialize(root, null);
    ifr.remove();
    return { html: `<div style="position: relative; width: ${Math.ceil(rc.width)}px; height: ${Math.ceil(rc.height)}px">${frag}</div>`, w: Math.ceil(rc.width), h: Math.ceil(rc.height), stats };
  }
  const body = document.body;
  const html = serialize(body, getComputedStyle(document.documentElement));
  ifr.remove();
  return { html, w: document.documentElement.scrollWidth, h: Math.ceil(body.getBoundingClientRect().height), stats };
}
