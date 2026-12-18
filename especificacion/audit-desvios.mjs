import fs from 'node:fs';
import path from 'node:path';
import { HERE, launch, openProto } from './lib.mjs';
import { rawExtract, enrich } from './extract.mjs';
import { discoverRoutes } from './generate-spec.mjs';

const ROLES = (process.argv[2] || 'alumno,docente,preceptor,administrativo,director').split(',');
const MAX_LIGHT = +(process.argv[3] || 30);
const MAX_DARK = +(process.argv[4] || 10);
const browser = await launch();
const agg = new Map();
const perRole = {};
for (const role of ROLES) {
  const routes = (await discoverRoutes(browser, role)).slice(0, MAX_LIGHT);
  perRole[role] = { routes: routes.length, nodes: 0, offNodes: 0 };
  for (const [ri, h] of routes.entries()) {
    for (const mode of ri < MAX_DARK ? ['light', 'dark'] : ['light']) {
      const { ctx, page } = await openProto(browser, role, h, mode, 1280);
      const e = enrich(await rawExtract(page), mode);
      await ctx.close();
      if (mode === 'light') { perRole[role].nodes += e.nodes.length; perRole[role].offNodes += new Set(e.off.map((o) => o.node)).size; }
      for (const o of e.off) {
        const fam = /^(bg|color|border)$/.test(o.prop) ? o.prop : o.prop.replace(/-(top|right|bottom|left)$/, '').replace(/^(row|column)-gap$/, 'gap');
        const key = `${fam}|${o.value}|${mode}`;
        if (!agg.has(key)) agg.set(key, { prop: fam, value: o.value, mode, count: 0, roles: new Set(), example: `${role}#${h} ${o.path.split(' > ').slice(-2).join(' > ')}` });
        const a = agg.get(key);
        a.count++;
        a.roles.add(role);
      }
    }
  }
  console.log(role, JSON.stringify(perRole[role]));
}
await browser.close();
const rows = [...agg.values()].map((a) => ({ ...a, roles: [...a.roles] })).sort((x, y) => y.count - x.count);
fs.writeFileSync(path.join(HERE, 'desvios-tokens.json'), JSON.stringify({ perRole, rows }, null, 1));
console.log('valores distintos sin token:', rows.length);
