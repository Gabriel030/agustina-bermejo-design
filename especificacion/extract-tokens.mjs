import fs from 'node:fs';
import path from 'node:path';
import { WORKTREE, HERE, launch } from './lib.mjs';

const fe = path.join(WORKTREE, 'frontend/src');
const tokensCss = fs.readFileSync(path.join(fe, 'theme/tokens.css'), 'utf8');
const indexCss = fs.readFileSync(path.join(fe, 'index.css'), 'utf8');

function blockOf(css, selectorRe) {
  const m = selectorRe.exec(css);
  if (!m) return '';
  let i = css.indexOf('{', m.index) + 1;
  let depth = 1;
  const start = i;
  while (depth && i < css.length) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') depth--;
    i++;
  }
  return css.slice(start, i - 1);
}
function decls(block) {
  const out = {};
  for (const m of block.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) out[m[1]] = m[2].trim();
  return out;
}
const lightDecl = decls(blockOf(tokensCss, /^:root\s*\{/m));
const darkDecl = decls(blockOf(tokensCss, /^:root\[data-theme='dark'\]\s*\{/m));
const mdDecl = decls(blockOf(tokensCss, /@media \(min-width: 768px\)/));
const themeInline = decls(blockOf(indexCss, /@theme inline/));

const names = Object.keys(lightDecl);
const browser = await launch();
const page = await browser.newPage();
await page.setContent('<!doctype html><html><head><style id="t"></style></head><body><div id="p"></div></body></html>');
await page.addStyleTag({ content: tokensCss });

const resolved = await page.evaluate((names) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const probe = document.getElementById('p');
  const toRgba = (css) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], +(d[3] / 255).toFixed(3)];
  };
  const out = {};
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    out[theme] = {};
    const cs = getComputedStyle(document.documentElement);
    for (const n of names) {
      const raw = cs.getPropertyValue(n).trim();
      probe.style.cssText = '';
      probe.style.setProperty('background-color', `var(${n})`);
      probe.style.setProperty('width', `var(${n})`);
      probe.style.setProperty('font-size', `var(${n})`);
      const bg = getComputedStyle(probe).backgroundColor;
      const w = getComputedStyle(probe).width;
      let kind = 'other';
      let value = raw;
      if (/^(oklch|color-mix|rgb|#)/i.test(raw) && bg !== 'rgba(0, 0, 0, 0)') {
        kind = 'color';
        const rgba = toRgba(bg);
        value = rgba;
      } else if (/^-?[\d.]+(px|rem)$/.test(raw) || /^var\(--(r|fs)-/.test(raw)) {
        kind = 'length';
        value = w.endsWith('px') ? parseFloat(w) : raw;
      } else if (/^var\(/.test(raw) && bg !== 'rgba(0, 0, 0, 0)' && !/shadow|sh-/.test(n)) {
        kind = 'color';
        value = toRgba(bg);
      } else if (/ms$/.test(raw)) kind = 'duration';
      else if (/shadow|^--sh-/.test(n)) kind = 'shadow';
      out[theme][n] = { raw, kind, value };
    }
  }
  return out;
}, names);

const md = {};
for (const [k, v] of Object.entries(mdDecl)) md[k] = v;

const tokens = {};
for (const n of names) {
  const l = resolved.light[n];
  const d = resolved.dark[n];
  if (md[n] && l.kind === 'length' && /px$/.test(lightDecl[n])) l.value = parseFloat(lightDecl[n]);
  if (md[n] && d.kind === 'length' && /px$/.test(lightDecl[n])) d.value = parseFloat(lightDecl[n]);
  tokens[n] = {
    kind: l.kind,
    light: { declared: lightDecl[n], value: l.value },
    dark: { declared: darkDecl[n] ?? `(hereda claro) ${lightDecl[n]}`, value: d.value },
    overriddenInDark: n in darkDecl,
    mdAndUp: md[n] ?? null,
  };
}

const utilities = {};
for (const [k, v] of Object.entries(themeInline)) {
  const m = /^var\((--[a-z0-9-]+)\)$/.exec(v);
  if (!m) continue;
  const group = k.startsWith('--color-') ? 'color' : k.startsWith('--radius-') ? 'radius' : k.startsWith('--shadow-') ? 'shadow' : null;
  if (!group) continue;
  const suffix = k.replace(/^--(color|radius|shadow)-/, '');
  utilities[k] = { token: m[1], group, suffix };
}
const textSizes = {};
for (const [k, v] of Object.entries(themeInline)) {
  if (!k.startsWith('--text-size-')) continue;
  const m = /^var\((--[a-z0-9-]+)\)$/.exec(v);
  textSizes[k.replace('--text-size-', 'text-size-')] = m ? { token: m[1], px: m[1] && lightDecl[m[1]] ? parseFloat(lightDecl[m[1]]) : null } : { px: parseFloat(v) };
}
textSizes['text-size-page-title'] = { token: '--fs-page-title', px: 24, mdAndUp: 28 };
textSizes['text-size-greeting'] = { token: '--fs-greeting', px: 36 };

const result = {
  source: { repo: 'origin/develop', files: ['frontend/src/theme/tokens.css', 'frontend/src/index.css'] },
  tailwind: { spacingUnitPx: 4, note: 'spacing 1 = 0.25rem = 4px (Tailwind v4 por defecto; no hay override en @theme)' },
  fonts: { sans: 'Manrope Variable', heading: 'Sora Variable' },
  tokens,
  utilities,
  textSizes,
};
fs.writeFileSync(path.join(HERE, 'tokens-claro-oscuro.json'), JSON.stringify(result, null, 1));
console.log('tokens', names.length, 'utilidades', Object.keys(utilities).length, 'textSizes', Object.keys(textSizes).length);
await browser.close();
