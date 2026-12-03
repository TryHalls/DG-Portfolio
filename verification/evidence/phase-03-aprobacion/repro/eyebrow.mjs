import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const browser = await chromium.launch();
for (const [width,height] of [[1440,900],[390,844]]) {
  const page = await browser.newPage({viewport:{width,height}});
  await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready');
  for (const p of [.12,.5]) console.log(width,p, await page.locator('#metodo').evaluate(async (el,p)=>{scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*p);for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);const e=el.querySelector('.method-title .eyebrow'),t=el.querySelector('.method-title');return {fontSize:getComputedStyle(e).fontSize,renderedLineHeight:+e.getBoundingClientRect().height.toFixed(1),offsetHeight:e.offsetHeight,titleTransform:getComputedStyle(t).transform}},p));
  await page.close();
}
await browser.close();
