const fs=require('node:fs'),path=require('node:path');
const {chromium,out,save}=require('./browser.cjs');
(async()=>{
const b=await chromium.launch();
try{
  const records=[];
  for(const reduced of [true,false]){
    const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:reduced?'reduce':'no-preference',locale:'es-ES'});
    const p=await ctx.newPage();await p.goto('https://symmetry.club/es',{waitUntil:'load'});
    const essential=p.getByRole('button',{name:'Solo esenciales'});await essential.click();await p.waitForTimeout(3200);
    const res={reduced,layout:await p.evaluate(()=>({lenis:window.lenisVersion||null,match:matchMedia('(prefers-reduced-motion: reduce)').matches,scenes:[...document.querySelectorAll('main>section')].map(e=>[e.id,e.offsetHeight]),root:document.documentElement.className,live:!!document.querySelector('#root')._reactRootContainer||Object.keys(document.querySelector('#root')).some(k=>k.startsWith('__reactContainer')),heroStyles:document.querySelector('main h1').getAttribute('style')}))};
    if(!reduced){
      const prev=await p.evaluate(()=>performance.timeOrigin);
      const en=p.getByRole('button',{name:'View this page in English'});await en.click();await p.waitForFunction(()=>location.pathname==='/en');res.language=[p.url(),await p.locator('main h1').innerText(),prev===await p.evaluate(()=>performance.timeOrigin)];
      await p.goBack();await p.waitForSelector('#social');
      await p.evaluate(()=>{const s=document.querySelector('#social');scrollTo({top:s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*.55,behavior:'instant'})});await p.waitForTimeout(1250);
      const overlay=p.locator('#social div[style*="cursor"]').first();const box=await overlay.boundingBox();res.overlay=box;
      if(box){const loc=p.locator('#social');const counts=async()=>((await loc.innerText()).match(/\d[\d.,]*\s+respetos/gi)||[]);res.before=await counts();await p.mouse.click(box.x+box.width*.55,box.y+box.height*.55);await p.waitForTimeout(110);res.after=await counts();res.particles=await overlay.locator(':scope > *').count();await p.screenshot({path:path.join(out,'variants','social-click.jpg'),quality:82});}
    }
    records.push(res);save('probe.json',records);await ctx.close();
  }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
