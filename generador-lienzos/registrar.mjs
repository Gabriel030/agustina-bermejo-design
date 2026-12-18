import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const HERE = path.dirname(fileURLToPath(import.meta.url));
const DESIGN = path.resolve(HERE, '..');
const REGISTRY = path.resolve(opt('registry', `${DESIGN}/indice-lienzos.json`));
const reg = fs.existsSync(REGISTRY) ? JSON.parse(fs.readFileSync(REGISTRY, 'utf8')) : { indiceGeneral: null, lienzos: [] };
const fecha = new Date().toISOString();

if (args.includes('--indice')) {
  reg.indiceGeneral = { slug: opt('slug'), url: opt('url'), version: opt('version'), fecha };
} else {
  const out = path.resolve(opt('out', `${HERE}/build-${opt('role', 'alumno')}`));
  const canvas = opt('canvas');
  const mf = JSON.parse(fs.readFileSync(`${out}/${canvas}/manifest.json`, 'utf8'));
  const entry = { rol: mf.rol, caso: mf.caso, titulo: mf.casoTitulo, descripcion: mf.descripcion, slug: opt('slug'), url: opt('url'), version: opt('version'), pantallas: mf.pantallas, componentes: mf.componentes || 0, archivos: mf.archivos, bytes: mf.bytesTotal, pendientes: mf.pendientes, estado: mf.estado, fecha };
  const i = reg.lienzos.findIndex((x) => x.rol === entry.rol && x.caso === entry.caso);
  if (i >= 0) reg.lienzos[i] = entry; else reg.lienzos.push(entry);
}
fs.writeFileSync(REGISTRY, JSON.stringify(reg, null, 1));
console.log(`registro actualizado: ${REGISTRY} (${reg.lienzos.length} lienzos)`);
