import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '../especificacion/lib.mjs';

const [proj, outDir, ...names] = process.argv.slice(2);
const maxH = +(process.env.MAXH || 2600);
const scale = +(process.env.SCALE || 1);
fs.mkdirSync(outDir, { recursive: true });
const ABS = path.resolve(outDir);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
for (const f of names) {
  const src = fs.readFileSync(path.join(proj, `${f}.dc.html`), 'utf8');
  const m = src.match(/"width":(\d+),"height":(\d+)/);
  const w = +m[1], h = Math.min(+m[2], maxH);
  const inner = src.split('<x-dc>')[1].split('</x-dc>')[0].replace('<helmet>', '<div>').replace('</helmet>', '</div>');
  const head = inner.match(/<link[^>]*>|<style>[\s\S]*?<\/style>/g).join('');
  const body = inner.replace(/<link[^>]*>|<style>[\s\S]*?<\/style>/g, '').replace(/^<div>\s*<\/div>/, '');
  const html = path.join(ABS, `${f}.preview.html`);
  fs.writeFileSync(html, `<!doctype html><html><head><meta charset=utf-8>${head}</head><body style="margin:0">${body}</body></html>`);
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const p = await ctx.newPage();
  await p.goto('file://' + encodeURI(html));
  await p.waitForTimeout(900);
  await p.screenshot({ path: path.join(outDir, `${f}.png`), clip: { x: 0, y: 0, width: w, height: h } });
  console.log(f, w, h);
  await ctx.close();
}
await b.close();
