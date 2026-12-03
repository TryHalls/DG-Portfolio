import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const browser = await chromium.launch();
for (const [width,height] of [[1440,900],[390,844]]) {
  const page = await browser.newPage({viewport:{width,height}});
  await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready');
  for (const sel of ['.scene','#pausa-cafe','#error-404','#metodo','#archivo']) {
    const r = await page.locator(sel).evaluate(async el=>{
      const dist = el.offsetHeight-innerHeight; const hits=[];
      for (let k=0;k<=200;k++) { scrollTo(0, el.offsetTop+dist*k/200); await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame);
        // overlap: two sibling text states both visibly painted
        const groups = [...el.querySelectorAll('[data-step],.scene__phase,.chapter__phase, .phase-name, [data-phase-name]')];
        const vis = groups.filter(g=>{const s=getComputedStyle(g); return s.visibility!=='hidden' && +s.opacity>.2;});
        const byClass = {}; for (const g of vis) { const key=g.parentElement.className+'|'+g.tagName; (byClass[key]??=[]).push(g); }
        if (Object.values(byClass).some(a=>a.length>1 && a.some((x,i)=>a.slice(i+1).some(y=>{const p=x.getBoundingClientRect(),q=y.getBoundingClientRect();return p.left<q.right&&q.left<p.right&&p.top<q.bottom&&q.top<p.bottom})))) hits.push(k/200);
      }
      return {dist, hits};
    });
    if (r.hits.length) console.log(width, sel, 'progreso con textos superpuestos (opacidad>0.2):', r.hits[0], '…', r.hits.at(-1), 'muestras', r.hits.length, '≈', Math.round(r.hits.length/200*r.dist),'px');
    else console.log(width, sel, 'sin solape detectado');
  }
  await page.close();
}
await browser.close();
