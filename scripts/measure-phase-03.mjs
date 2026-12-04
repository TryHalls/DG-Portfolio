import { chromium } from 'playwright-core';
import { writeFile } from 'node:fs/promises';

const browser = await chromium.launch();
const results = [];
try {
  for (const width of [1440, 390]) {
    for (let pass = 1; pass <= 3; pass++) {
      const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, hasTouch: width === 390, isMobile: width === 390 });
      await page.addInitScript(() => {
        window.samples = {};
        for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
          window.samples[type] = [];
          new PerformanceObserver(list => list.getEntries().forEach(e => {
            window.samples[type].push({ time: e.startTime, ms: e.duration, value: e.value, input: e.hadRecentInput });
          })).observe({ type, buffered: true });
        }
      });
      await page.goto(process.env.DG_PREVIEW_URL || 'http://127.0.0.1:4322/');
      await page.waitForTimeout(2200);
      const metrics = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const bytes = performance.getEntriesByType('resource').reduce((n, e) => n + e.transferSize, nav.transferSize);
        return { bytes, ttfb: nav.responseStart, loaded: nav.loadEventEnd, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, ...window.samples };
      });
      const frames = await page.evaluate(() => new Promise(resolve => {
        const intervals = [];
        let start, prev;
        function frame(t) {
          start ??= t;
          if (prev) intervals.push(t - prev);
          prev = t;
          scrollTo(0, Math.min(2200, (t - start) * .8));
          if (t - start < 3000) requestAnimationFrame(frame);
          else resolve(intervals);
        }
        requestAnimationFrame(frame);
      }));
      results.push({ width, pass, browser: browser.version(), at: new Date().toISOString(), metrics, frames });
      await page.close();
    }
  }
  await writeFile(process.argv[2], JSON.stringify(results, null, 2));
} finally { await browser.close(); }
