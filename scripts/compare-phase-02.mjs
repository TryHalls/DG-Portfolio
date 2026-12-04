import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = new URL('../', import.meta.url).pathname;
const reference = path.join(root, 'docs/research/evidence');
const review = path.join(root, 'docs/verification/evidence');
const captures = [
  ['Arranque', '02-hero.jpg', 'hero-0.jpg'],
  ['Mitad del recorrido', 'training-0.5.jpg', 'hero-0.5.jpg'],
  ['Último estado fijado', 'training-1.jpg', 'hero-1.jpg'],
];

async function figure(dir, name, label) {
  const image = await readFile(path.join(dir, name));
  return `<figure><figcaption>${label}</figcaption><img src="data:image/jpeg;base64,${image.toString('base64')}" alt=""></figure>`;
}

const browser = await chromium.launch();
try {
  for (const size of ['1440x900', '390x844']) {
    const target = path.join(review, size);
    const grids = await Promise.all(captures.map(async ([label, referenceName, dgName]) => {
      const pair = await Promise.all([
        figure(path.join(reference, size), referenceName, 'Symmetry'),
        figure(target, dgName, 'DG'),
      ]);
      return `<section><h2>${label}</h2><div>${pair.join('')}</div></section>`;
    }));
    const page = await browser.newPage({ viewport: { width: size.startsWith('1440') ? 1280 : 820, height: 900 } });
    await page.setContent(`<html lang="es"><style>
      body{margin:24px;background:#0c1115;color:#f1f0ea;font:16px system-ui}
      h1{font-size:26px;margin-block:0 20px}
      h2{font-size:18px;margin-block:24px 8px}
      section div{display:grid;grid-template-columns:1fr 1fr;gap:12px}
      figure{margin:0}figcaption{margin-bottom:.4rem;color:#b3babe}
      img{display:block;width:100%;height:auto;outline:1px solid #38444b}
    </style><h1>Symmetry y DG · ${size.replace('x', ' × ')}</h1>${grids.join('')}`);
    await page.locator('img').evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
    await page.screenshot({ path: path.join(target, 'comparacion.jpg'), type: 'jpeg', quality: 86, fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
