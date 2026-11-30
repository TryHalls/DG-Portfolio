const fs = require('node:fs');
const path = require('node:path');
const {chromium,out,save} = require('./browser.cjs');
const url = 'https://symmetry.club/es';
function layout() {
  const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y+scrollY,r.width,r.height].map(Math.round)};
  const style=e=>{const s=getComputedStyle(e);return {box:rect(e),font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,leading:s.lineHeight,tracking:s.letterSpacing,color:s.color,background:s.backgroundColor,border:s.borderRadius,shadow:s.boxShadow,filter:s.backdropFilter}};
  const main=document.querySelector('main');
  return {url:location.href, viewport:[innerWidth,innerHeight],pageWidth:document.documentElement.scrollWidth,lenis:window.lenisVersion||null, root:document.documentElement.className, sections:[...main.children].map((e,i)=>({id:e.id||'flow-'+i,box:rect(e),pin:e.firstElementChild&&getComputedStyle(e.firstElementChild).position,headings:[...e.querySelectorAll('h1,h2')].map(h=>({text:h.textContent,...style(h)}))})),header:style(document.querySelector('body header.fixed')||document.querySelector('header')), media:[...document.querySelectorAll('canvas,video,picture,svg')].reduce((a,e)=>(a[e.tagName]=(a[e.tagName]||0)+1,a),{}),fonts:[...document.fonts].map(f=>({family:f.family,weight:f.weight,status:f.status})),palette:[...getComputedStyle(document.documentElement)].filter(p=>p.startsWith('--')&&/ink|canvas|surface|line|accent|font|display/.test(p)).map(p=>[p,getComputedStyle(document.documentElement).getPropertyValue(p)])};
}
function state(id) {
  const root=document.querySelectorAll('main > section')[id];
  const attrs=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {tag:e.tagName,cls:e.getAttribute('class')?.slice(0,72),transform:s.transform,rotate:s.rotate,translate:s.translate,opacity:s.opacity,filter:s.filter,rect:[r.x,r.y,r.width,r.height].map(Math.round),vars:[...e.style].filter(p=>p.startsWith('--')).map(p=>[p,e.style.getPropertyValue(p)])}};
  const seen=e=>{let a=e,o=1;while(a&&a!==root){o*=+getComputedStyle(a).opacity;a=a.parentElement}return +o.toFixed(2)};
  return {y:scrollY,sticky:attrs(root.firstElementChild),heads:[...root.querySelectorAll('h1,h2')].map(h=>[h.textContent.slice(0,60),seen(h),attrs(h).rect]),layers:[...root.querySelectorAll('[style]')].filter(e=>e.style.transform||e.style.opacity||e.style.filter||[...e.style].some(p=>p.startsWith('--'))).filter(e=>!(e.matches('path,span.inline-block')||e.parentElement.matches('svg'))).slice(0,50).map(attrs)};
}
async function run(w,h) {
  const label=w+'x'+h,dir=path.join(out,label);
  fs.mkdirSync(dir,{recursive:true});
  const browser=await chromium.launch();
  try {
    const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:w<600,isMobile:w<600,locale:'es-ES',recordVideo:{dir,size:{width:w,height:h}}});
    const page=await ctx.newPage(),video=page.video(),cdp=await ctx.newCDPSession(page);
    const network=new Map(),failed=[],errors=[];
    await cdp.send('Network.enable');
    cdp.on('Network.responseReceived',e=>network.set(e.requestId,{url:e.response.url,status:e.response.status,type:e.type,mime:e.response.mimeType,encoding:e.response.headers['content-encoding']||null,protocol:e.response.protocol}));
    cdp.on('Network.loadingFinished',e=>{if(network.has(e.requestId))network.get(e.requestId).wireBytes=e.encodedDataLength});
    page.on('requestfailed',r=>failed.push([r.url(),r.failure().errorText]));
    page.on('pageerror',e=>errors.push(e.message));
    const shot=async n=>{const frame=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:83,captureBeyondViewport:false});fs.writeFileSync(path.join(dir,n+'.jpg'),Buffer.from(frame.data,'base64'))};
    const delay=n=>page.waitForTimeout(n);
    const log={started:new Date().toISOString(),browser:browser.version(),steps:[]};
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await shot('00-load');await delay(500);await shot('01-consent');
    const essential=page.getByRole('button',{name:'Solo esenciales'});
    if(await essential.isVisible())await essential.click();
    await page.evaluate(()=>document.fonts.ready);await delay(800);await shot('02-hero');
    const metrics=await page.evaluate(layout);save(label+'/layout.json',metrics);
    const menu=w<600?page.locator('button[aria-controls="site-menu"]'):page.locator('header.fixed button[aria-label="Artículos"]').first();
    if(await menu.isVisible()){
      if(w>=600){await menu.hover();await delay(270);log.hover=await menu.getAttribute('aria-expanded')}
      if(await menu.getAttribute('aria-expanded')!=='true')await menu.click();
      await delay(420);await shot('03-menu');log.menuExpanded=await menu.getAttribute('aria-expanded');
      if(w<600){const sub=page.locator('#site-menu button').first();if(await sub.isVisible()){await sub.click();await delay(320);await shot('04-submenu');log.subExpanded=await sub.getAttribute('aria-expanded')}}
      await page.keyboard.press('Escape');await page.mouse.move(2,h-2);await delay(300);
      const close=page.locator('header.fixed button[aria-expanded=true]:visible').first();
      log.expandedAfterEsc=await close.count();if(await close.count())await close.click();
    }
    await page.keyboard.press('Tab'); log.focus=await page.evaluate(()=>[document.activeElement.tagName,document.activeElement.textContent.slice(0,45)]);
    await page.mouse.move(w*.72,h*.5);
    // Record a continuous passage between each sampled position, including boundaries.
    async function travel(y,ms=450){
      await page.evaluate(({y,ms})=>new Promise(resolve=>{const t=performance.now(),from=scrollY;function frame(now){const p=Math.min(1,(now-t)/ms);window.scrollTo({top:from+(y-from)*p,behavior:"instant"});if(p<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)}),{y,ms});
    }
    for(const [i,s] of metrics.sections.entries()){
      for(const fraction of (s.id.startsWith('flow')?[0]:[0,.25,.5,.75,1])){
        const box=await page.locator('main > section').nth(i).evaluate(e=>[scrollY+e.getBoundingClientRect().top,e.offsetHeight]);
        const y=Math.round(box[0]+Math.max(0,box[1]-h)*fraction);
        await travel(y);await delay(900);
        log.steps.push({id:s.id,fraction,targetY:y,...await page.evaluate(state,i)});
        if([0,.5,1].includes(fraction))await shot(s.id+'-'+fraction);
      }
      save(label+'/journey.json',log);
    }
    await travel(await page.evaluate(()=>document.body.scrollHeight));await shot('footer');
    await travel(metrics.sections[2].box[1],140);await delay(550);log.rapidReverse=await page.evaluate(state,2);
    if(w<600){
      const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
      const y=await page.evaluate(()=>scrollY);await touch('touchStart',[{x:160,y:600}]);for(let n=0;n<8;n++){await touch('touchMove',[{x:160,y:570-n*42}]);await delay(25)}await touch('touchEnd',[]);await delay(400);log.touchY=[y,await page.evaluate(()=>scrollY)];
    }else{const y=await page.evaluate(()=>scrollY);await page.mouse.wheel(0,520);await delay(80);const early=await page.evaluate(()=>scrollY);await delay(850);log.wheelY=[y,early,await page.evaluate(()=>scrollY)]}
    await page.setViewportSize({width:w<600?768:1280,height:w<600?1024:720});await delay(400);log.resized=await page.evaluate(layout);
    save(label+'/images.json',await page.evaluate(()=>[...document.images].map(e=>({src:e.currentSrc||e.src,w:e.naturalWidth,h:e.naturalHeight,loading:e.loading,decoding:e.decoding}))));
    save(label+'/network.json',{responses:[...network.values()],failed,errors});
    log.finished=new Date().toISOString();save(label+'/journey.json',log);
    await ctx.close();await video.saveAs(path.join(dir,'journey.webm'));const temp=await video.path();if(temp!==path.join(dir,'journey.webm'))fs.unlinkSync(temp);
  } finally {await browser.close()}
}
(async()=>{for(const arg of process.argv.slice(2)){await run(...arg.split('x').map(Number))}})().catch(e=>{console.error(e);process.exitCode=1});
