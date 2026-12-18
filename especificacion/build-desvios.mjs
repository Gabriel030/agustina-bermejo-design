import fs from 'node:fs';
import path from 'node:path';
import { HERE } from './lib.mjs';

const data = JSON.parse(fs.readFileSync(path.join(HERE, 'desvios-tokens.json'), 'utf8'));
const L = [];
L.push('# Valores de los prototipos que no corresponden a ningún token', '');
L.push('Generado por `audit-desvios.mjs` (medición en navegador de los 5 prototipos, 1280px) y `build-desvios.mjs`. Un valor es "sin token" si ningún token de `tokens-claro-oscuro.json` lo produce: colores (±1 por canal), radios (`--r-*`), tamaños de fuente (`text-size-*`) y padding/gap fuera de la escala de 2px de Tailwind (1 unidad = 4px, admite medios).', '');
L.push('| prototipo | rutas | nodos (claro) | nodos con algún valor sin token |', '|---|---|---|---|');
for (const [r, v] of Object.entries(data.perRole)) L.push(`| ${r} | ${v.routes} | ${v.nodes} | ${v.offNodes} |`);
L.push('', '## Lectura de la lista', '');
L.push('- Verificado: las declaraciones de variables CSS de los 5 prototipos son idénticas a `frontend/src/theme/tokens.css` de develop (comparación declaración por declaración, 0 diferencias). Por eso los colores casi no tienen desvíos: lo que se desvía del sistema real no son los tokens sino las medidas, los patrones y los componentes (ver `catalogo-componentes.md`, sección "Desvíos prototipo ↔ componente real").');
L.push('- Solo dos colores no salen de un token: el contador del segmentado activo (`color-mix(on-accent 22%, transparent)`, `.seg button.active .cnt`) y los controles nativos sin estilo (`input` por defecto del navegador: texto negro y borde gris 118).');
L.push('- Radios: `50px` es `border-radius:50%` de la perilla del `.theme-toggle` (el real usa `rounded-full`); `11px` (docente, `th`) y `3px` (administrativo, `.ev.hol`) no existen en `--r-*`.');
L.push('- Padding: `3px` es el relleno de `.seg` (la app real usa `p-1` = 4px); `1px` es el padding por defecto de `<button>` sin reset (`.icon-btn`), `5px` es de `span.n` del director.');
L.push('- Alturas listadas en la familia `height` son alturas automáticas por contenido (por ejemplo 42.8px de `.tab` = 13px×1.45 + 24px): se listan porque no caen en la escala de 4px, pero la app real fija `min-h-11` (44px) en pestañas y chips.');
L.push('- Tamaño de fuente `13.3333px` es el default del navegador de `input[type=file]`.', '');
const byFam = {};
for (const r of data.rows) (byFam[r.prop] ||= []).push(r);
const order = ['bg', 'color', 'border', 'radius', 'fontSize', 'padding', 'gap', 'height'];
for (const fam of order) {
  const rows = byFam[fam];
  if (!rows) continue;
  L.push('', `## ${fam}`, '', '| valor | modo | apariciones | prototipos | ejemplo |', '|---|---|---|---|---|');
  for (const r of rows.slice(0, 25)) L.push(`| \`${r.value}\` | ${r.mode} | ${r.count} | ${r.roles.join(', ')} | ${r.example.replace(/\|/g, '\\|')} |`);
  if (rows.length > 25) L.push(`| ... | | | | (${rows.length - 25} valores más en desvios-tokens.json) |`);
}
fs.writeFileSync(path.join(HERE, 'desvios-tokens.md'), L.join('\n') + '\n');
console.log('ok', data.rows.length);
