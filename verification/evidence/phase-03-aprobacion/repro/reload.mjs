import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const base = 'http://127.0.0.1:4322';
const browser = await chromium.launch();
const sizes = [[1440,900],[390,844]];
for (const [width,height] of sizes) {
  for (let run = 0; run < 5; run++) {
    const mobile = width < 640;
    const ctx = await browser.newContext({ viewport:{width,height}, hasTouch:mobile, isMobile:mobile });
    const page = await ctx.newPage();
    await page.goto(base); await page.waitForSelector('.journey-ready'); await page.evaluate(()=>document.fonts.ready);
    await page.locator('#metodo').evaluate(async el => {
      scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * .61);
      for (let i=0;i<3;i++) await new Promise(requestAnimationFrame);
    });
    const read = () => page.evaluate(() => { const el=document.querySelector('#metodo'); return { y: Math.round(scrollY), top: el.offsetTop, h: el.offsetHeight, p: +(-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight)).toFixed(3), docH: document.documentElement.scrollHeight, st: JSON.stringify(history.state), nav: performance.getEntriesByType('navigation')[0].type }; });
    const before = await read();
    await page.reload(); await page.waitForSelector('.journey-ready');
    const t0 = await read(); await page.waitForTimeout(400); const t400 = await read(); await page.waitForTimeout(1600); const t2000 = await read();
    console.log(width, 'run', run, JSON.stringify({ before:[before.y,before.p,before.st], t0:[t0.y,t0.p,t0.st,t0.nav], t400:[t400.y,t400.p], t2000:[t2000.y,t2000.p] }));
    await ctx.close();
  }
}
await browser.close();
