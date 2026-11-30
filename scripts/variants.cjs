const {chromium,save,out}=require('./browser.cjs');
const path=require('node:path');
const fs=require('node:fs');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function inspect(page){
 return page.evaluate(()=>{
  const cs=e=>getComputedStyle(e);
  const box=e=>{const r=e.getBoundingClientRect(),s=cs(e);return {bounds:[r.x,r.y,r.width,r.height].map(Math.round),size:s.fontSize,line:s.lineHeight,color:s.color,bg:s.backgroundColor,radius:s.borderRadius,border:s.borderColor,shadow:s.boxShadow,gap:s.gap,padding:s.padding,display:s.display,backdrop:s.backdropFilter}};
  const head=document.querySelector('header.fixed'),main=document.querySelector('main');
  const pinned=[...main.children].map(e=>[e.id,e.offsetHeight,cs(e.firstElementChild).position]);
  return {viewport:[innerWidth,innerHeight],reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,docWidth:document.documentElement.scrollWidth,docHeight:document.documentElement.scrollHeight,body:box(document.body),hero:box(main.querySelector('h1')),headerInner:box(head.firstElementChild),nav:box(head.querySelector('nav')),hamburger:!!head.querySelector('[aria-controls="site-menu"]')?.getBoundingClientRect().width,pinned,lenis:document.documentElement.classList.contains('lenis'),media:[...document.querySelectorAll('video,canvas')].map(e=>e.tagName)};
 });
}
async function metrics(browser,w,h) {
 const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<600,hasTouch:w<600,deviceScaleFactor:1,locale:'es-ES'});
 const p=await ctx.newPage();
 await p.addInitScript(()=>{
   window.probes={};
   for(const type of ['paint','largest-contentful-paint','longtask','layout-shift']){
    window.probes[type]=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.probes[type].push({t:e.startTime,d:e.duration,n:e.name,v:e.value,input:e.hadRecentInput,element:e.element?.tagName})}).observe({type,buffered:true});
   }
 });
 await p.goto('https://symmetry.club/es',{waitUntil:'load',timeout:90000});await p.waitForTimeout(2200);
 const initial=await p.evaluate(()=>({nav:performance.getEntriesByType('navigation')[0].toJSON(),probes:window.probes,resources:performance.getEntriesByType('resource').map(r=>[r.initiatorType,r.transferSize,r.encodedBodySize]),ua:navigator.userAgent}));
 const essential=p.getByRole('button',{name:'Solo esenciales'});if(await essential.isVisible())await essential.click();
 await p.waitForTimeout(500);
 const intervals=await p.evaluate(()=>new Promise(resolve=>{
    const frames=[];let start,last;
    function tick(now){if(!start){start=last=now}else{frames.push(now-last);last=now}window.scrollTo(0,Math.min(2200,(now-start)*.8));if(now-start<3000)requestAnimationFrame(tick);else resolve(frames)}
    requestAnimationFrame(tick);
 }));
 const end=await p.evaluate(()=>window.probes);await ctx.close();return {date:new Date().toISOString(),viewport:[w,h],initial,intervals,end};
}
(async()=>{
 const browser=await chromium.launch();
 try{
  if(process.argv.includes('perf')){
    const data=[];for(const [w,h] of [[1440,900],[390,844]])for(let i=0;i<3;i++){data.push(await metrics(browser,w,h));save('performance.json',data)}return;
  }
  const rows=[];const dir=path.join(out,'variants');fs.mkdirSync(dir,{recursive:true});
  for(const [w,h,reduced] of [[1920,1080],[1280,720],[768,1024],[320,720],[390,844,true],[1440,900,true]]){
    const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600,reducedMotion:reduced?'reduce':'no-preference',locale:'es-ES'});
    const p=await ctx.newPage();
    await p.goto('https://symmetry.club/es',{waitUntil:'load',timeout:90000});
    const pref=p.getByRole('button',{name:'Solo esenciales'});if(await pref.isVisible())await pref.click();
    await p.evaluate(()=>document.fonts.ready);await sleep(1600);
    rows.push(await inspect(p));save('variants.json',rows);
    await p.screenshot({path:path.join(dir,w+(reduced?'-reduce':'')+'.jpg'),type:'jpeg',quality:80});
    if(w===1280){
      const transitions={};const link=p.locator('header.fixed a[href*="about"],header.fixed a[href*="quienes-somos"]').filter({visible:true}).first();
      transitions.links=await p.locator('header.fixed a:visible').evaluateAll(es=>es.map(e=>[e.innerText,e.pathname]));
      if(await link.count()){const old=await p.evaluate(()=>performance.timeOrigin);await link.click();await sleep(650);transitions.forward=[p.url(),await p.title(),old===await p.evaluate(()=>performance.timeOrigin)];await p.goBack();await sleep(450);transitions.back=p.url()}
      save('navigation.json',transitions);
    }
    await ctx.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
