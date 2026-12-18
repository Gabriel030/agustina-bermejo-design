import fs from 'node:fs';
import path from 'node:path';
import { HERE } from './lib.mjs';
import { reverseColor, reverseRadius, reverseSpacing, reverseFontSize, reverseWeight } from './reverse-token.mjs';

const CATALOG = JSON.parse(fs.readFileSync(path.join(HERE, 'componentes.json'), 'utf8')).components;

export const COMPONENT_RULES = CATALOG.flatMap((c) =>
  (c.protoSelectors || []).map((selector) => ({ selector, id: c.id, name: c.name, file: c.file, exists: c.exists }))
).sort((a, b) => b.selector.length - a.selector.length);

const PAGE_FN = `(rules) => {
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'META', 'LINK', 'HEAD', 'TITLE', 'NOSCRIPT', 'BR', 'PATH', 'CIRCLE', 'RECT', 'LINE', 'POLYLINE', 'POLYGON', 'G']);
  const root = document.body;
  const sx = window.scrollX, sy = window.scrollY;
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const r1 = (v) => Math.round(v * 10) / 10;
  const out = [];
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const toRgb = (css) => {
    if (!css || css === 'transparent' || css === 'rgba(0, 0, 0, 0)') return 'rgba(0, 0, 0, 0)';
    if (memo.has(css)) return memo.get(css);
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = '#000';
    cx.fillStyle = css;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    const v = 'rgba(' + d[0] + ', ' + d[1] + ', ' + d[2] + ', ' + (Math.round(d[3] / 255 * 100) / 100) + ')';
    memo.set(css, v);
    return v;
  };
  const matchRule = (el) => {
    for (const r of rules) {
      try { if (el.matches(r.selector)) return r; } catch (e) {}
    }
    return null;
  };
  const ownText = (el) => {
    let t = '';
    for (const n of el.childNodes) if (n.nodeType === 3) t += n.textContent;
    return t.replace(/\\s+/g, ' ').trim();
  };
  const hasBox = (cs) => {
    const bg = cs.backgroundColor;
    const bgVis = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
    const bw = num(cs.borderTopWidth) + num(cs.borderRightWidth) + num(cs.borderBottomWidth) + num(cs.borderLeftWidth);
    return bgVis || bw > 0 || (cs.boxShadow && cs.boxShadow !== 'none');
  };
  const pathOf = (el) => {
    const parts = [];
    let e = el;
    while (e && e !== document.body && parts.length < 4) {
      let s = e.tagName.toLowerCase();
      if (e.id) s += '#' + e.id;
      const c = (e.getAttribute('class') || '').trim().split(/\\s+/).filter(Boolean).slice(0, 2).join('.');
      if (c) s += '.' + c;
      parts.unshift(s);
      e = e.parentElement;
    }
    return parts.join(' > ');
  };
  const walk = (el, parentIdx, depth) => {
    if (SKIP_TAGS.has(el.tagName.toUpperCase())) return;
    if (el === document.body) { for (const ch of el.children) walk(ch, -1, 0); return; }
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (el.closest('details:not([open])') && el.tagName !== 'SUMMARY' && el.parentElement && el.parentElement.tagName === 'DETAILS' && !el.parentElement.open) return;
    const rect = el.getBoundingClientRect();
    const isSvg = el.tagName.toLowerCase() === 'svg';
    const visible = rect.width > 0 && rect.height > 0;
    let myIdx = parentIdx;
    if (visible && !el.classList.contains('sr-only')) {
      const tag = el.tagName.toLowerCase();
      const rule = matchRule(el);
      const text = ownText(el);
      const box = hasBox(cs);
      const isField = ['input', 'select', 'textarea'].includes(tag);
      const isButton = tag === 'button' || el.classList.contains('btn') || el.getAttribute('role') === 'button';
      const gapPx = Math.max(num(cs.rowGap), num(cs.columnGap));
      const pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(num);
      const isLayout = (cs.display.includes('flex') || cs.display.includes('grid')) && (gapPx > 0 || pad.some((p) => p > 0));
      let kind = null;
      if (isSvg) kind = 'icon';
      else if (isField) kind = 'field';
      else if (isButton) kind = 'button';
      else if (tag === 'td' || tag === 'th') kind = 'cell';
      else if (tag === 'tr') kind = 'row';
      else if (rule) kind = 'component';
      else if (box) kind = 'box';
      else if (text) kind = 'text';
      else if (isLayout) kind = 'layout';
      if (kind) {
        const radii = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(num);
        const rec = {
          i: out.length,
          parent: parentIdx,
          depth,
          tag,
          cls: (el.getAttribute('class') || '').trim(),
          path: pathOf(el),
          kind,
          rule: rule ? { id: rule.id, name: rule.name, file: rule.file, exists: rule.exists, selector: rule.selector } : null,
          own: Boolean(text) || isField || isButton,
          text: (text || el.getAttribute('aria-label') || (isField ? (el.placeholder || el.value || '') : '') || '').slice(0, 80),
          x: r1(rect.left + sx), y: r1(rect.top + sy), w: r1(rect.width), h: r1(rect.height),
          pad,
          margin: [cs.marginTop, cs.marginRight, cs.marginBottom, cs.marginLeft].map(num),
          gap: [num(cs.rowGap), num(cs.columnGap)],
          border: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(num),
          borderColor: toRgb(cs.borderTopColor),
          radius: radii,
          display: cs.display,
          flexDirection: cs.flexDirection,
          flexWrap: cs.flexWrap,
          gridCols: cs.gridTemplateColumns === 'none' ? null : cs.gridTemplateColumns,
          justify: cs.justifyContent,
          align: cs.alignItems,
          position: cs.position,
          font: { size: num(cs.fontSize), weight: cs.fontWeight, family: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), lh: cs.lineHeight, ls: cs.letterSpacing, tt: cs.textTransform, color: toRgb(cs.color) },
          bg: toRgb(cs.backgroundColor),
          shadow: cs.boxShadow === 'none' ? null : cs.boxShadow,
          opacity: cs.opacity === '1' ? null : cs.opacity,
          state: {
            current: el.getAttribute('aria-current'),
            expanded: el.getAttribute('aria-expanded'),
            pressed: el.getAttribute('aria-pressed'),
            selected: el.getAttribute('aria-selected'),
            busy: el.getAttribute('aria-busy'),
            disabled: el.disabled === true || el.getAttribute('aria-disabled') === 'true',
            role: el.getAttribute('role'),
            href: el.getAttribute('href'),
            type: el.getAttribute('type'),
            checked: el.checked === true,
            ariaLabel: el.getAttribute('aria-label'),
          },
        };
        out.push(rec);
        myIdx = rec.i;
      }
    }
    for (const ch of el.children) walk(ch, myIdx, depth + (myIdx !== parentIdx ? 1 : 0));
  };
  walk(root, -1, 0);
  return {
    nodes: out,
    doc: { w: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), h: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight), vw: window.innerWidth, vh: window.innerHeight },
  };
}`;

export async function rawExtract(page) {
  return page.evaluate(`(${PAGE_FN})(${JSON.stringify(COMPONENT_RULES)})`);
}

const STATE_CLASSES = ['active', 'on', 'sel', 'locked', 'open', 'hol', 'today', 'out', 'due', 'compact', 'right'];
const TONES = ['neutral', 'accent', 'success', 'warning', 'danger', 'info'];

export function inferProps(n) {
  const cls = n.cls.split(/\s+/);
  const props = {};
  const id = n.rule?.id;
  if (id === 'button' || n.kind === 'button') {
    props.variant = cls.includes('primary') ? 'primary' : cls.includes('ghost') ? 'ghost' : n.tag === 'button' && cls.includes('icon-btn') ? 'outline (size icon-lg)' : 'outline';
    props.size = cls.includes('sm') ? 'default (32px)' : cls.includes('icon-btn') ? 'icon-lg' : 'lg (36px)';
    if (n.tag === 'a') props.asChild = true;
  }
  if (id === 'status-pill') props.tone = TONES.find((t) => cls.includes(t)) || 'neutral';
  if (id === 'notice') props.tone = ({ info: 'accent' }[TONES.find((t) => cls.includes(t))] || TONES.find((t) => cls.includes(t)) || 'neutral');
  if (id === 'tabs-line' && cls.includes('tab')) props.active = cls.includes('active');
  const flags = STATE_CLASSES.filter((s) => cls.includes(s));
  if (flags.length) props.stateClasses = flags;
  for (const [k, v] of Object.entries(n.state)) {
    if (v && v !== 'false' && k !== 'role' && k !== 'href' && k !== 'ariaLabel' && k !== 'type') props[k] = v;
  }
  if (n.state.role) props.role = n.state.role;
  return props;
}

function uniform(arr) {
  return arr.every((v) => v === arr[0]) ? arr[0] : arr;
}

export function enrich(raw, theme) {
  const off = [];
  const nodes = raw.nodes.map((n) => {
    const tokens = {};
    const offToken = [];
    const note = (what, r, value) => {
      if (r.exact) tokens[what] = r.matches.slice(0, 2).map((m, k) => m.token + (k === 0 && m.utilities && m.utilities.length ? ' (' + m.utilities.slice(0, 2).join(', ') + ')' : ''));
      else if (r.tailwindFallback) tokens[what] = [r.tailwindFallback];
      else { offToken.push({ prop: what, value }); }
    };
    const colorOf = (what, v) => { if (!v || v === 'rgba(0, 0, 0, 0)' || v === 'transparent') return; note(what, reverseColor(v, theme), v); };
    colorOf('bg', n.bg);
    if (n.own || n.kind === 'text') colorOf('color', n.font.color);
    if (n.border.some((b) => b > 0)) colorOf('border', n.borderColor);
    const rmax = Math.max(...n.radius);
    if (rmax > 0) note('radius', reverseRadius(rmax >= 999 ? 9999 : rmax), rmax + 'px');
    if (n.own || n.kind === 'text') {
      note('fontSize', reverseFontSize(n.font.size), n.font.size + 'px');
    }
    n.pad.forEach((p, k) => { if (p > 0 && !reverseSpacing(p).exact) offToken.push({ prop: 'padding-' + ['top', 'right', 'bottom', 'left'][k], value: p + 'px' }); });
    n.gap.forEach((g, k) => { if (g > 0 && !reverseSpacing(g).exact) offToken.push({ prop: k ? 'column-gap' : 'row-gap', value: g + 'px' }); });
    if (n.kind !== 'icon' && n.kind !== 'text' && n.kind !== 'layout' && n.h > 0 && /^(button|field)$/.test(n.kind) && !reverseSpacing(n.h).exact) offToken.push({ prop: 'height', value: n.h + 'px' });
    const props = inferProps(n);
    if (offToken.length) for (const o of offToken) off.push({ node: n.i, path: n.path, ...o });
    return { ...n, tokens, offToken, props };
  });
  return { nodes, off, doc: raw.doc };
}

export function slimNode(n, withMeasures = true) {
  const o = { i: n.i, p: n.parent, kind: n.kind, comp: n.rule ? n.rule.name : null, file: n.rule ? n.rule.file : null, exists: n.rule ? n.rule.exists : undefined, tag: n.tag, cls: n.cls || undefined, text: n.text || undefined, props: Object.keys(n.props).length ? n.props : undefined };
  if (withMeasures) {
    o.box = { x: n.x, y: n.y, w: n.w, h: n.h };
    if (n.pad.some((v) => v)) o.padding = uniform(n.pad);
    if (n.margin.some((v) => v)) o.margin = uniform(n.margin);
    if (n.gap.some((v) => v)) o.gap = uniform(n.gap);
    if (n.border.some((v) => v)) o.border = uniform(n.border);
    const rmax = Math.max(...n.radius);
    if (rmax) o.radius = rmax >= 999 ? 'full' : uniform(n.radius);
    o.display = n.display + (n.display.includes('flex') ? ' ' + n.flexDirection : '') + (n.gridCols ? ' [' + n.gridCols + ']' : '');
    if (n.own || n.kind === 'text') o.font = { size: n.font.size, weight: n.font.weight, family: n.font.family, lineHeight: n.font.lh, ...(n.font.tt !== 'none' ? { transform: n.font.tt } : {}), ...(n.font.ls !== 'normal' ? { letterSpacing: n.font.ls } : {}) };
    if (n.shadow) o.shadow = n.shadow;
  }
  o.tokens = n.tokens;
  if (n.offToken.length) o.offToken = n.offToken;
  return o;
}

export function colorsOnly(n) {
  const o = { i: n.i, tokens: {} };
  for (const k of ['bg', 'color', 'border']) if (n.tokens[k]) o.tokens[k] = n.tokens[k];
  const off = n.offToken.filter((x) => ['bg', 'color', 'border'].includes(x.prop));
  if (off.length) o.offToken = off;
  return o;
}

export function statesOf(nodes) {
  const found = new Map();
  const add = (key, n) => { if (!found.has(key)) found.set(key, { state: key, count: 0, example: n.path + (n.text ? ' "' + n.text + '"' : '') }); found.get(key).count++; };
  for (const n of nodes) {
    const p = n.props;
    if (p.active) add('activo (.active)', n);
    if (p.current) add('aria-current=' + p.current, n);
    if (p.expanded === 'true') add('aria-expanded=true', n);
    if (p.pressed === 'true') add('aria-pressed=true', n);
    if (p.busy) add('aria-busy (cargando)', n);
    if (p.disabled) add('deshabilitado', n);
    if (p.role === 'alert') add('role=alert (error)', n);
    if (p.stateClasses) for (const s of p.stateClasses) add('clase .' + s, n);
    if (n.rule && n.rule.id === 'status-pill') add('pill ' + p.tone, n);
    if (n.rule && n.rule.id === 'notice') add('notice ' + p.tone, n);
    if (n.rule && n.rule.id === 'skeleton') add('skeleton (cargando)', n);
    if (n.rule && n.rule.id === 'empty-state') add('estado vacio / error (.empty)', n);
    if (n.rule && n.rule.id === 'dialog') add('dialogo abierto', n);
    if (n.cls.split(/\s+/).includes('locked')) add('fila bloqueada (.locked)', n);
  }
  return [...found.values()];
}

export function signature(n) {
  return [n.rule ? n.rule.id : n.tag, n.kind, Math.round(n.w), Math.round(n.h), n.pad.join(','), n.gap.join(','), n.radius.join(','), n.font.size, n.font.weight, JSON.stringify(n.tokens), n.cls.split(/\s+/).sort().join('.')].join('|');
}
