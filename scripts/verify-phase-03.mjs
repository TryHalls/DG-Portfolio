import assert from 'node:assert/strict';
import { mkdir, writeFile, readdir, readFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright-core';

const base = process.env.DG_PREVIEW_URL || 'http://127.0.0.1:4322';
const dir = new URL('../verification/evidence/phase-03/', import.meta.url);
await mkdir(dir,{recursive:true});
const wk = process.argv.includes('--webkit');
const browser = wk ? await webkit.launch({executablePath:process.env.DG_WEBKIT_PATH}) : await chromium.launch();
const results = { at:new Date().toISOString(), engine:wk?'WebKit':'Chromium', version:browser.version(), views:[] };
const log = () => writeFile(new URL(wk?'webkit.json':'chromium.json',dir), JSON.stringify(results,null,2));
const ids = ['.scene','#pausa-cafe','#error-404','#metodo','#archivo','#perfil'];
const objects = ['[data-front-plate]','.poster','.film-board','.brief','.record','.orbit'];
const sizes = [[1440,900],[390,844],[1920,1080],[1280,720],[768,1024],[320,720]];
const frames = page => page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
async function go(page,i,p,delta=0) {
  await page.locator(ids[i]).evaluate((el,[p,delta])=>scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*p+delta*innerHeight),[p,delta]);
  await frames(page);
}
async function sample(page,i) {
  return page.locator(ids[i]).evaluate((el,object)=>{
    const art=el.querySelector(object),box=art.getBoundingClientRect(),pin=el.querySelector('.chapter__pin,.scene__pin');
    const heads=[...el.querySelectorAll('[data-step],.scene__phase')];
    return {y:scrollY,progress:-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight),transform:getComputedStyle(art).transform,
      opacity:heads.map(h=>getComputedStyle(h).opacity), x:box.x, top:box.y,w:box.width,h:box.height,
      pin:getComputedStyle(pin).position,mask:getComputedStyle(pin).clipPath,vars:el.style.cssText,
      text:el.querySelector('.brief-body')?.textContent, scrollWidth:document.documentElement.scrollWidth };
  },objects[i]);
}
async function swipe(ctx,page,from,to) {
  const cdp=await ctx.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
  for(let n=1;n<=9;n++) {
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:from.x+(to.x-from.x)*n/9,y:from.y+(to.y-from.y)*n/9}]});
    await page.waitForTimeout(24);
  }
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await cdp.detach();
  await page.waitForTimeout(500);
}
try {
  for(const [width,height] of wk?sizes.slice(0,2):sizes) {
    const mobile=width<640, primary=width===390 || width===1440;
    const ctx=await browser.newContext({viewport:{width,height},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:1});
    const page=await ctx.newPage();
    const result={width,height,errors:[],chapters:[]};
    results.views.push(result);
    page.on('pageerror',e=>result.errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') result.errors.push(m.text())});
    page.on('response',r=>{if(r.status()>=400) result.errors.push(r.status()+' '+r.url())});
    page.on('requestfailed',r=>{if(!/abort|cancel/i.test(r.failure()?.errorText||'')) result.errors.push(r.url())});
    await page.goto(base);
    await page.waitForSelector('.journey-ready');
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.locator('main > section').count(),8);
    assert.equal(await page.locator('.scene--ready, .journey-ready .chapter').count(),6);
    assert.equal(await page.evaluate(()=>document.querySelectorAll('main img').length>0 && Promise.all([...document.images].map(i=>i.decode())).then(()=>[...document.images].every(i=>i.naturalWidth>0))),true);
    for(let i=0;i<6;i++) {
      const heights=[360,380,420,520,480,150];
      assert.ok(Math.abs(await page.locator(ids[i]).evaluate(el=>el.offsetHeight)-heights[i]*height/100)<2);
      await go(page,i,.5);
      const center=await sample(page,i);
      assert.equal(center.scrollWidth,width);
      assert.equal(center.pin,'sticky');
      assert.ok(center.w>10 && center.x+center.w>0 && center.x<width && center.top+center.h>0 && center.top<height);
      for(const p of [.8,.36,1,.5]) await go(page,i,p);
      const reverse=await sample(page,i);
      assert.deepEqual(center,reverse,ids[i]+' inversión');
      if (i!==5) {await go(page,i,1,.5);const cross=await sample(page,i);assert.notEqual(cross.mask,center.mask);}
      result.chapters.push({id:ids[i],center,reverse:true});
    }
    await go(page,0,.29);
    const plates=await page.locator('.plate').evaluateAll(es=>es.map(e=>e.getBoundingClientRect().x));
    assert.ok(Math.abs(plates[0]-plates[1])<12);
    assert.equal(await page.locator('[data-plates] img').count(),1);
    if(primary) {
      // Long movements and reversals through adjacent pins with all DOM nodes retained.
      result.traversal=await page.evaluate(async ()=>{
        const nodes=[...document.querySelectorAll('.scene__pin,.chapter__pin')];
        const s=document.querySelector('#error-404');
        const from=s.offsetTop-innerHeight*.45, to=s.offsetTop+innerHeight*1.75;
        const traces=[];
        for(const [a,b,duration] of [[from,to,1900],[to,from,260],[from,to,360],[to,from,220]]){
          const samples=[];
          await new Promise(done=>{
            let start;
            function tick(t){
              start??=t;
              const p=Math.min(1,(t-start)/duration);
              scrollTo(0,a+(b-a)*p);
              samples.push([t-start,scrollY]);
              if(p<1) requestAnimationFrame(tick);else done();
            }
            requestAnimationFrame(tick);
          });
          traces.push(samples);
        }
        return {traces,retained:nodes.every(n=>n.isConnected)};
      });
      assert.ok(result.traversal.retained && result.traversal.traces.every(t=>t.length>1));
      await go(page,3,.61);
      const before=await sample(page,3);
      await page.reload();await page.waitForSelector('.journey-ready');await page.waitForTimeout(400);
      const restored=await sample(page,3);
      assert.ok(Math.abs(before.progress-restored.progress)<.004,'reload '+restored.progress);
      result.reload=restored.progress;
      await page.setViewportSize({width:width===390?768:1280,height:height-96});
      await page.waitForTimeout(350);
      result.resized=(await sample(page,3)).progress;
      assert.ok(Math.abs(result.resized-before.progress)<.005,'resize');
      await page.setViewportSize({width,height});await page.waitForTimeout(300);
      await go(page,1,.5);
      result.beforeCase=await sample(page,1);
      assert.ok(Math.abs(result.beforeCase.progress-.5)<.005,'campaña tras resize '+result.beforeCase.progress);
      await page.locator('#pausa-cafe a').click();await page.waitForURL('**/trabajos/pausa-cafe/');
      await page.goBack();await page.waitForSelector('.journey-ready');await page.waitForTimeout(450);
      result.returnState=await page.evaluate(()=>history.state);
      result.back=(await sample(page,1)).progress;
      assert.ok(Math.abs(result.back-.5)<.005,'Atrás '+result.back);
      await go(page,2,.5);
      const summary=page.locator('.story-note summary');await summary.focus();await page.keyboard.press('Enter');
      assert.ok(await page.locator('.story-note').evaluate(el=>el.open));
      await page.keyboard.press('Enter');
      await go(page,2,.2);
      if(mobile && !wk) {
        const prior=await page.evaluate(()=>scrollY);
        await swipe(ctx,page,{x:180,y:680},{x:185,y:350});
        result.touchDelta=await page.evaluate(()=>scrollY)-prior;assert.ok(result.touchDelta>180);
        await page.locator('.note-list').scrollIntoViewIfNeeded();
        const box=await page.locator('.note-list').boundingBox(), y=Math.round(box.y+box.height/2);
        await swipe(ctx,page,{x:330,y},{x:68,y});
        result.carousel=await page.locator('.note-list').evaluate(el=>el.scrollLeft);
        assert.ok(result.carousel>100,'carrusel táctil');
      } else if(!mobile) {
        const prior=await page.evaluate(()=>scrollY);
        await page.mouse.move(65,height/2);
        await page.mouse.wheel(0,360);await page.waitForTimeout(1200);
        result.wheelDelta=await page.evaluate(()=>scrollY)-prior;
        assert.ok(Math.abs(result.wheelDelta-360)<4,'rueda '+result.wheelDelta);
      }
      await page.goto(base+'/#proceso');await page.waitForTimeout(250);
      result.anchorDetail=await page.evaluate(()=>({hash:location.hash,st:history.state,y:scrollY,anchor:document.querySelector('#proceso')?.getBoundingClientRect().toJSON(),kind:performance.getEntriesByType('navigation')[0].type}));
      result.anchor=(await sample(page,0)).progress;assert.ok(result.anchor>.28 && result.anchor<.48,'ancla '+result.anchor);
      const menu=page.locator(mobile ? '.masthead__mobile > summary' : '.work-menu > summary');
      await menu.focus();await page.keyboard.press('Enter');await page.keyboard.press('Tab');await page.keyboard.press('Escape');
      assert.ok(await menu.evaluate(el=>el===document.activeElement));
      if(mobile) {
        await page.locator('.note-list').focus();
        await page.keyboard.press('Tab');await page.keyboard.press('Tab');await page.keyboard.press('Tab');
        assert.ok(await page.locator('.note-list li:last-child a').evaluate(el=>el===document.activeElement && el.getBoundingClientRect().x<innerWidth));
      }
      await go(page,4,.62);
      await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(250);
      assert.equal(await page.locator('.journey-ready').count(),0);
      result.reducedChapter=await page.locator('#archivo').evaluate(el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
      assert.ok(result.reducedChapter,'reduce conserva capítulo');
      await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForSelector('.journey-ready');
      await page.goto(base+'/#trabajo');await page.waitForTimeout(300);
      for(const link of await page.locator('.case-list a').all()){
        const href=await link.getAttribute('href');assert.equal((await ctx.request.get(base+href)).status(),200);
      }
    }
    for(const mode of ['reduce','html']) {
      const staticPage=await browser.newPage({viewport:{width,height},javaScriptEnabled:mode!=='html',reducedMotion:mode==='reduce'?'reduce':'no-preference'});
      await staticPage.goto(base);
      assert.equal(await staticPage.locator('.journey-ready').count(),0);
      assert.equal(await staticPage.locator('.chapter__pin').first().evaluate(el=>getComputedStyle(el).position),'relative');
      assert.ok(await staticPage.locator('.brief-review p').textContent());
      assert.equal(await staticPage.evaluate(()=>document.documentElement.scrollWidth),width);
      assert.equal(await staticPage.locator('.narration__step:visible').count(),6);
      assert.deepEqual(await staticPage.locator('.profile-contact a').evaluateAll(es=>es.map(e=>e.getAttribute('href'))),
        ['mailto:contacdylang@gmail.com','https://www.linkedin.com/in/dylan-gil-157029340']);
      for(const link of await staticPage.locator('.case-list a,.record nav a,.profile-copy a[href^="/"]').all()){
        assert.equal((await ctx.request.get(base+await link.getAttribute('href'))).status(),200);
      }
      await staticPage.close();result[mode]=true;
    }
    await ctx.close();assert.deepEqual(result.errors,[]);await log();
    console.log(width+'x'+height+' OK');
  }
  const dist=new URL('../dist/',import.meta.url);
  const files=await readdir(dist,{recursive:true});
  assert.ok(files.every(f=>!/(\.webm|\.mov|\.pdf|\.zip|\.docx|\.pptx|research\/|verification\/)/i.test(f)));
  // Explicit allowlist: only the approved derivatives of phase 04 may be published as audio or video.
  const media=files.filter(f=>/\.mp[34]$/i.test(f)).map(f=>f.replace(/^_astro\/([\w-]+)\.[\w-]+(\.mp[34])$/,'$1$2')).sort();
  assert.deepEqual(media,['anuncio.mp4','calculated-motion.mp3','clip-espresso.mp4','masterclass-1.mp4','masterclass-2.mp4','masterclass-3.mp4']);
  for(const file of files.filter(f=>/\.(html|js|css)$/.test(f))){
    const text=await readFile(new URL(file,dist),'utf8');
    assert.ok(!/drive\.google|canva\.com|symmetry\.club|nutritracks|cursosai|aprendo ia|umbral|mkopyebless|mkobless/i.test(text),file);
  }
  results.publicFiles=files;await log();
} catch(error) { results.failure=String(error);await log();throw error; }
finally {await browser.close();}
