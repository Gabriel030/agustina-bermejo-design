import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const DESIGN = path.resolve(HERE, '..');
export const PROTOS = path.join(DESIGN, 'prototipos');
export const WORKTREE = process.env.DEVELOP_WT || path.join(DESIGN, '.cache', 'develop-wt');
export const NODE_PATH = process.env.PW_NODE_MODULES || path.join(DESIGN, 'node_modules');

const require = createRequire(path.join(NODE_PATH, 'x.js'));
export const { chromium } = require('playwright-core');

export const VIEWPORTS = { 1280: { width: 1280, height: 800 }, 390: { width: 390, height: 844 } };

export async function launch() {
  const candidates = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
  for (const executablePath of candidates) {
    if (fs.existsSync(executablePath)) return chromium.launch({ executablePath, headless: true });
  }
  return chromium.launch({ headless: true });
}

export function protoUrl(role) {
  return 'file://' + path.join(PROTOS, role, 'index.html');
}

export async function openProto(browser, role, hash, mode, vw, dsf = 1) {
  const ctx = await browser.newContext({
    viewport: VIEWPORTS[vw],
    locale: 'es-AR',
    reducedMotion: 'reduce',
    deviceScaleFactor: dsf,
    isMobile: vw === 390,
    hasTouch: vw === 390,
  });
  const page = await ctx.newPage();
  await page.addInitScript((m) => {
    try { localStorage.setItem('theme', m); } catch (e) {}
  }, mode);
  await page.goto(protoUrl(role) + '#' + hash, { waitUntil: 'load' });
  await page.evaluate((m) => { document.documentElement.setAttribute('data-theme', m); }, mode);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(hash.includes('carga') ? 60 : 250);
  return { ctx, page };
}

export function slug(hash) {
  return hash.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'inicio';
}
