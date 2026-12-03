import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const browser = await chromium.launch();
async function run(label, width, height, pre) {
  const page = await browser.newPage({viewport:{width,height}});
  await page.addInitScript(()=>{ window.__mq=[]; matchMedia('(prefers-reduced-motion: no-preference)').addEventListener('change',e=>__mq.push([Math.round(performance.now()),e.matches])); });
  await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready'); await pre(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  const out=[];
  for (const ms of [250,750,2000]) { await page.waitForTimeout(ms); out.push(await page.evaluate(()=>({ready:document.querySelectorAll('.journey-ready').length, m:matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 540px) and (min-width: 300px)').matches, events:__mq.length}))); }
  console.log(label, width, JSON.stringify(out));
  await page.close();
}
for (let i=0;i<3;i++) await run('carga limpia',1440,900,async()=>{});
await run('tras scroll a archivo',1440,900,async p=>{await p.locator('#archivo').evaluate(el=>scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*.62));await p.waitForTimeout(300)});
await run('tras alternar reduce antes',1440,900,async p=>{await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(300);await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForTimeout(300)});
await run('tras recarga',1440,900,async p=>{await p.reload();await p.waitForSelector('.journey-ready')});
await run('tras goBack',1440,900,async p=>{await p.locator('#pausa-cafe').evaluate(el=>scrollTo(0,el.offsetTop+el.offsetHeight/3));await p.waitForTimeout(300);await p.locator('#pausa-cafe a').click();await p.waitForURL('**/pausa-cafe/');await p.goBack();await p.waitForSelector('.journey-ready');await p.waitForTimeout(300)});
await run('tras navegar a #proceso',1440,900,async p=>{await p.goto('http://127.0.0.1:4322/#proceso');await p.waitForTimeout(300)});
await browser.close();
