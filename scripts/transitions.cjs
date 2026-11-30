const {chromium,save}=require('./browser.cjs');
(async()=>{
 const browser=await chromium.launch();
 try{const runs=[];
 for(const [w,h] of [[1440,900],[390,844]]){
   const context=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<600,isMobile:w<600,locale:'es-ES'});
   await context.addInitScript(()=>{
     window.observedAnimations=[];const known=new Set();
     function collect(){
       for(const a of document.getAnimations()){
         const effect=a.effect,el=effect?.target;if(!el||!effect.getKeyframes)continue;
         const timing=effect.getTiming(),frames=effect.getKeyframes().map(f=>Object.fromEntries(Object.entries(f).filter(([k])=>['offset','easing','opacity','transform','filter','height','clipPath','translate','backgroundColor','maxHeight'].includes(k))));
         const zone=el.closest('main > section')?.id||el.closest('header.fixed')?.tagName||'page';
         const row={zone,tag:el.tagName,cls:el.getAttribute('class')?.slice(0,75),duration:timing.duration,delay:timing.delay,ease:timing.easing,frames};
         const id=JSON.stringify(row);if(!known.has(id)&&known.size<250){known.add(id);window.observedAnimations.push({ms:Math.round(performance.now()),...row})}
       }
     }
     const handle=setInterval(collect,45);setTimeout(()=>clearInterval(handle),14000);
   });
   const page=await context.newPage();await page.goto('https://symmetry.club/es',{waitUntil:'load'});await page.getByRole('button',{name:'Solo esenciales'}).click();
   await page.waitForTimeout(800);
   const menu=page.locator(w<600?'button[aria-controls="site-menu"]':'header.fixed button[aria-label="Artículos"]').first();
   if(w<600)await menu.click();else await menu.hover();
   await page.waitForTimeout(550);
   const panel=await page.evaluate(()=>[...document.querySelectorAll('header.fixed [aria-expanded],#site-menu')].filter(e=>e.getBoundingClientRect().width>0).map(e=>{const s=getComputedStyle(e);return {label:e.getAttribute('aria-label')||e.id,open:e.getAttribute('aria-expanded'),property:s.transitionProperty,duration:s.transitionDuration,curve:s.transitionTimingFunction,opacity:s.opacity,position:s.position}}));
   runs.push({viewport:[w,h],panel,animations:await page.evaluate(()=>window.observedAnimations)});save('animations.json',runs);
   await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
