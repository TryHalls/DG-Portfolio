// Captures the Pausa Café landing page, served locally from a temporary copy of the private project:
//   cp -r <fuente>/Pausa_Cafe /tmp/landing && cd /tmp/landing && npm ci --ignore-scripts
//   npx vite build && npx vite preview --host 127.0.0.1 --port 4173
//   node scripts/capture-landing.mjs
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const url = process.env.LANDING_URL ?? 'http://127.0.0.1:4173/';
const out = fileURLToPath(new URL('../src/assets/trabajos/pausa-cafe/landing.webp', import.meta.url));
const tmp = await mkdtemp(path.join(tmpdir(), 'dg-landing-'));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const external = [];
  page.on('request', request => { if (!request.url().startsWith(new URL(url).origin)) external.push(request.url()); });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.images].map(image => image.decode().catch(() => {}))));
  const shot = path.join(tmp, 'landing.png');
  await page.screenshot({ path: shot });
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', shot, '-frames:v', '1', '-map_metadata', '-1', '-c:v', 'libwebp', '-quality', '82', out]);
  console.log('captura', out, 'peticiones externas:', external.length);
} finally {
  await browser.close();
  await rm(tmp, { recursive: true, force: true });
}
