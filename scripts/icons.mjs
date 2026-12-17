// Rigenera le icone PNG da public/icons/icon.svg (richiede Playwright): node scripts/icons.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
const svg = readFileSync(new URL('../public/icons/icon.svg', import.meta.url), 'utf8');
const b = await chromium.launch(); const p = await b.newPage();
for (const [size, name, pad] of [[192, 'icon-192.png', 0], [512, 'icon-512.png', 0], [512, 'icon-maskable-512.png', 0.12]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(`<body style="margin:0;background:#1d2944"><div style="padding:${size * pad}px">${svg.replace('<svg', `<svg width="${size * (1 - 2 * pad)}" height="${size * (1 - 2 * pad)}"`)}</div></body>`);
  await p.screenshot({ path: new URL('../public/icons/' + name, import.meta.url).pathname });
}
await b.close(); console.log('icone generate');
