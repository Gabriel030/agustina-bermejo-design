// Valida: todos los .json parsean y ningún archivo versionable supera 50 MB.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
const MAX = 50 * 1024 * 1024;
const files = execSync('git ls-files -co --exclude-standard', { maxBuffer: 1 << 28 }).toString().split('\n').filter(Boolean);
let bad = 0;
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const st = fs.statSync(f);
  if (st.size > MAX) { console.error(`>50 MB: ${f} (${(st.size / 1048576).toFixed(1)} MB)`); bad++; }
  if (f.endsWith('.json')) {
    try { JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error(`JSON inválido: ${f}: ${e.message}`); bad++; }
  }
}
console.log(`${files.length} archivos revisados, ${bad} problemas`);
process.exit(bad ? 1 : 0);
