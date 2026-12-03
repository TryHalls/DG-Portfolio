import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const browser = await chromium.launch();
async function run(label,{mobile=true,reload=false,to=[768,748],wait=0,noAnchor=false}={}) {
  const ctx = await browser.newContext({viewport:{width:390,height:844},isMobile:mobile,hasTouch:mobile});
  const page = await ctx.newPage();
  await page.addInitScript(()=>{ window.__t=[]; const log=k=>__t.push([k,Math.round(performance.now()),Math.round(scrollY),innerWidth,innerHeight,document.querySelector('#metodo')?.offsetTop,document.querySelector('#metodo')?.offsetHeight,document.querySelector('main')?.className]);
    addEventListener('scroll',()=>log('scroll'),{capture:true,passive:true}); addEventListener('resize',()=>log('resize')); window.__log=log; });
  await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready'); await page.evaluate(()=>document.fonts.ready);
  if (noAnchor) await page.addStyleTag({content:'*{overflow-anchor:none!important}'});
  const go=()=>page.locator('#metodo').evaluate(async el=>{scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*.61);for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)});
  await go();
  if (reload) { await page.evaluate(()=>history.replaceState({dgPosition:{i:4,exit:false,fraction:.61}},'')); await page.reload(); await page.waitForSelector('.journey-ready'); await page.waitForTimeout(400); }
  await page.waitForTimeout(wait);
  const p=()=>page.evaluate(()=>{const el=document.querySelector('#metodo');return +(-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight)).toFixed(4)});
  const before=await p(); await page.evaluate(()=>{__t.length=0;__log('pre')});
  await page.setViewportSize({width:to[0],height:to[1]}); await page.waitForTimeout(350);
  const after=await p(); await page.evaluate(()=>__log('post'));
  console.log(label,{before,after}); if(Math.abs(after-before)>.005) console.log(JSON.stringify(await page.evaluate(()=>__t)));
  await ctx.close();
}
await run('móvil 390→768, overflow-anchor:none',{noAnchor:true});
await run('móvil rotación, overflow-anchor:none',{noAnchor:true,to:[844,390]});
await run('puntero fino rotación 390→844x390',{mobile:false,to:[844,390]});
await run('puntero fino 1440 alto bajo 540',{mobile:false,to:[1280,500]});
await browser.close();
