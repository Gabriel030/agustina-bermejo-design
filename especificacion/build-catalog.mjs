import fs from 'node:fs';
import path from 'node:path';
import { HERE } from './lib.mjs';

const data = JSON.parse(fs.readFileSync(path.join(HERE, 'componentes.json'), 'utf8'));
const L = [];
const kv = (obj) => Object.entries(obj || {}).map(([k, v]) => `- **${k}**: ${v}`);
const exist = data.components.filter((c) => c.exists);
const missing = data.components.filter((c) => !c.exists);
L.push('# Catálogo de componentes: prototipo → app real', '');
L.push(`Fuente de verdad: \`${data.source.repo}\` commit \`${data.source.commit}\` (rutas relativas a la raíz del repo de la app; código en \`${data.source.frontendRoot}\`). Método: ${data.source.method}.`, '');
L.push('Generado desde `componentes.json` con `node build-catalog.mjs`. No editar este .md a mano.', '');
L.push('Convenciones: las medidas en Tailwind usan 1 unidad = 4px (`h-8` = 32px, `px-2.5` = 10px). Donde la medida es "derivada" no se midió en navegador: la app real no se levantó en este relevamiento (no verificado en ejecución).', '');
L.push(`## Resumen`, '', `- Entradas: ${data.components.length}. Existen: ${exist.filter((c) => c.status === 'EXISTE').length}. Parciales: ${exist.filter((c) => c.status === 'PARCIAL').length}. NO EXISTE (hay que crearlos): ${missing.length}.`, '');
L.push('| componente | estado | archivo | clases del prototipo |', '|---|---|---|---|');
for (const c of data.components) L.push(`| ${c.name} | ${c.status} | ${c.file ? '`' + c.file + '`' : 'crear'} | ${(c.protoSelectors || []).map((s) => '`' + s + '`').join(' ')} |`);
L.push('', '## NO EXISTE: hay que crearlos', '');
for (const c of missing) L.push(`- **${c.name}** — ${c.notes.replace(/^NO EXISTE: hay que crearlo\. /, '')}`);
L.push('', '## Desvíos prototipo ↔ componente real (lo que más se nota)', '');
for (const c of data.components) for (const d of c.deviationsPrototype || []) L.push(`- **${c.name}**: ${d}`);
L.push('', '## Fichas', '');
for (const c of data.components) {
  L.push(`### ${c.name} — ${c.status}`, '');
  if (c.file) L.push(`- **Archivo**: \`${c.file}\``);
  if ((c.protoSelectors || []).length) L.push(`- **Clase(s) equivalente(s) en el prototipo**: ${c.protoSelectors.map((s) => '`' + s + '`').join(', ')}`);
  if (c.notes) L.push(`- **Notas**: ${c.notes}`);
  if (Object.keys(c.props || {}).length) L.push('', '**Props relevantes**', '', ...kv(c.props));
  if (Object.keys(c.variants || {}).length) L.push('', '**Variantes**', '', ...kv(c.variants));
  if (Object.keys(c.sizes || {}).length) L.push('', '**Tamaños**', '', ...kv(c.sizes));
  if ((c.tokens || []).length) L.push('', '**Tokens usados**', '', ...c.tokens.map((t) => `- \`${t}\``));
  if (Object.keys(c.measures || {}).length) L.push('', '**Medidas**', '', ...kv(c.measures));
  if (Object.keys(c.behavior || {}).length) L.push('', '**Comportamiento**', '', ...kv(c.behavior));
  if (c.example) L.push('', '**Uso mínimo**', '', '```jsx', c.example, '```');
  if ((c.deviationsPrototype || []).length) L.push('', '**Desvíos del prototipo respecto del componente real**', '', ...c.deviationsPrototype.map((d) => `- ${d}`));
  L.push('');
}
fs.writeFileSync(path.join(HERE, 'catalogo-componentes.md'), L.join('\n'));
console.log('catalogo-componentes.md', L.length, 'lineas');
