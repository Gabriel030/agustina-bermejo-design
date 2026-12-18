import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DB = JSON.parse(fs.readFileSync(path.join(HERE, 'tokens-claro-oscuro.json'), 'utf8'));

const SEMANTIC_ORDER = ['--accent', '--accent-soft', '--accent-ink', '--surface', '--bg1', '--border', '--ink', '--ink-soft', '--ink-faint', '--on-accent', '--success', '--success-bg', '--success-ink', '--warning', '--warning-bg', '--warning-ink', '--danger', '--danger-bg', '--danger-ink', '--neutral-bg', '--neutral-ink', '--highlight', '--highlight-bg', '--highlight-ink', '--table-head', '--row-hover'];

export function parseColor(input) {
  if (Array.isArray(input)) return input.length === 3 ? [...input, 1] : input;
  const s = String(input).trim();
  let m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i.exec(s);
  if (m) {
    let a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return [Math.round(+m[1]), Math.round(+m[2]), Math.round(+m[3]), a];
  }
  m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(s);
  if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16), m[2] ? parseInt(m[2], 16) / 255 : 1];
  return null;
}

function utilityNames(token, group) {
  return Object.values(DB.utilities).filter((u) => u.token === token && u.group === group).map((u) => u.suffix);
}

export function reverseColor(value, theme = 'light', tol = 1) {
  const c = parseColor(value);
  if (!c) return { input: value, matches: [], exact: false };
  if (c[3] === 0) return { input: value, matches: [{ token: 'transparent', utilities: [] }], exact: true };
  const matches = [];
  for (const [name, t] of Object.entries(DB.tokens)) {
    if (t.kind !== 'color') continue;
    const v = t[theme].value;
    if (!Array.isArray(v)) continue;
    if (Math.abs(v[0] - c[0]) <= tol && Math.abs(v[1] - c[1]) <= tol && Math.abs(v[2] - c[2]) <= tol && Math.abs(v[3] - c[3]) <= 0.02) {
      matches.push({ token: name, utilities: utilityNames(name, 'color') });
    }
  }
  matches.sort((a, b) => {
    const ia = SEMANTIC_ORDER.indexOf(a.token);
    const ib = SEMANTIC_ORDER.indexOf(b.token);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.token.length - b.token.length;
  });
  return { input: value, matches, exact: matches.length > 0 };
}

export function reverseRadius(px) {
  const v = parseFloat(px);
  if (v >= 999) return { input: px, matches: [{ token: 'rounded-full', utilities: ['full'] }], exact: true };
  if (v === 0) return { input: px, matches: [], exact: true };
  const matches = [];
  for (const [name, t] of Object.entries(DB.tokens)) {
    if (!/^--r-/.test(name) || t.kind !== 'length') continue;
    if (Math.abs(t.light.value - v) < 0.01) matches.push({ token: name, utilities: utilityNames(name, 'radius') });
  }
  const ex = Object.entries(DB.tokens)
    .filter(([n, t]) => /^--r-/.test(n) && Math.abs(t.light.value - v) < 0.01)
    .map(([n]) => n);
  const tw = { 4: 'rounded-sm(tailwind 0.25rem)', 6: 'rounded-md(tailwind)', 8: 'rounded-lg(tailwind)', 12: 'rounded-xl(tailwind)', 16: 'rounded-2xl(tailwind)' }[v];
  return { input: px, matches, exact: ex.length > 0, tailwindFallback: ex.length ? undefined : tw };
}

export function reverseSpacing(px) {
  const v = parseFloat(px);
  if (v === 0) return { input: px, matches: [{ token: 'spacing-0' }], exact: true };
  const steps = v / 4;
  const matches = [];
  if (Number.isInteger(steps * 2)) matches.push({ token: `spacing-${steps}`, utilities: [`p-${steps}`, `gap-${steps}`, `m-${steps}`] });
  for (const [name, t] of Object.entries(DB.tokens)) {
    if (['--row-h', '--enter-distance'].includes(name) && Math.abs(t.light.value - v) < 0.01) matches.push({ token: name });
  }
  return { input: px, matches, exact: matches.length > 0 };
}

export function reverseFontSize(px) {
  const v = parseFloat(px);
  const matches = [];
  for (const [k, t] of Object.entries(DB.textSizes)) {
    if (t.px === v || t.mdAndUp === v) matches.push({ token: t.token ?? k, utilities: [k] });
  }
  const tw = { 12: 'text-xs', 14: 'text-sm', 16: 'text-base', 18: 'text-lg', 20: 'text-xl', 24: 'text-2xl' }[v];
  if (tw) matches.push({ token: 'tailwind-default', utilities: [tw] });
  return { input: px, matches, exact: matches.length > 0 };
}

export function reverseWeight(w) {
  const n = parseInt(w, 10);
  const name = { 400: 'font-normal', 500: 'font-medium', 600: 'font-semibold', 700: 'font-bold' }[n];
  return { input: w, matches: name ? [{ token: name }] : [], exact: Boolean(name) };
}

export function reverseAny(kind, value, theme = 'light') {
  if (kind === 'color') return reverseColor(value, theme);
  if (kind === 'radius') return reverseRadius(value);
  if (kind === 'space') return reverseSpacing(value);
  if (kind === 'font-size') return reverseFontSize(value);
  if (kind === 'weight') return reverseWeight(value);
  throw new Error('tipo desconocido: ' + kind);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const theme = args.includes('--dark') ? 'dark' : 'light';
  const kinds = { '--radius': 'radius', '--space': 'space', '--font-size': 'font-size', '--weight': 'weight' };
  let out;
  const k = args.find((a) => kinds[a]);
  if (k) out = reverseAny(kinds[k], args[args.indexOf(k) + 1], theme);
  else {
    const v = args.filter((a) => !a.startsWith('--')).join(' ');
    if (!v) {
      console.error('uso: node reverse-token.mjs "rgb(5, 87, 98)" [--dark] | --radius 8px | --space 12px | --font-size 13px | --weight 600');
      process.exit(2);
    }
    out = reverseColor(v, theme);
  }
  console.log(JSON.stringify(out, null, 1));
  process.exit(out.exact ? 0 : 1);
}
