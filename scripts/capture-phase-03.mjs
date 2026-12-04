import { chromium } from 'playwright-core';
import { mkdir, rename, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'docs/verification/evidence/phase-03');
const ref = path.join(root, 'docs/research/evidence');
const scenes = [
  ['.scene', 'training', [0,.14,.29,.5,.66,1]],
  ['#pausa-cafe','ranks',[0,.12,.24,.5,.84,1]],
  ['#error-404','social',[0,.12,.24,.42,.5,.68,.92,1]],
  ['#notas','flow-3',[0]],
  ['#metodo','intelligence',[0,.12,.3,.46,.5,.62,.8,1]],
  ['#archivo','library',[0,.28,.35,.42,.5,.7,1]],
  ['#trabajo','flow-6',[0]],
  ['#perfil','download',[0,.5,1]]
];
const browser = await chromium.launch();
try {
  for (const [width,height] of [[1440,900],[390,844]]) {
    const size = width+'x'+height;
    const dir = path.join(output,size);
    await mkdir(dir,{recursive:true});
    const video = process.argv.includes('--video');
    const ctx = await browser.newContext({viewport:{width,height},hasTouch:width<400,isMobile:width<400,deviceScaleFactor:1,
      recordVideo:video ? {dir,size:{width,height}} : undefined});
    const page = await ctx.newPage();
    await page.goto(process.env.DG_PREVIEW_URL || 'http://127.0.0.1:4322/');
    await page.waitForSelector('.journey-ready');
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(450);
    if (video) {
      const trace = await page.evaluate(async () => {
        const sections = [...document.querySelectorAll('main > section')];
        const stops = sections.flatMap(el => [
          el.offsetTop,
          el.offsetTop + Math.max(0, el.offsetHeight - innerHeight) * .5,
        ]).concat(document.documentElement.scrollHeight - innerHeight);
        const trace = [];
        for (const stop of [...new Set(stops)]) {
          const from=scrollY;
          const to=Math.min(stop,document.documentElement.scrollHeight-innerHeight);
          const duration=Math.max(500,Math.abs(to-from)/innerHeight*1650);
          const intervals=[];
          await new Promise(done=>{
            let start,last;
            function tick(now) {
              start ??= now;
              if (last) intervals.push(now-last);
              last=now;
              const p=Math.min(1,(now-start)/duration);
              scrollTo(0,from+(to-from)*p);
              if(p===1) done(); else requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
          trace.push({from,to,intervals});
          await new Promise(r=>setTimeout(r,620));
        }
        return trace;
      });
      await page.waitForTimeout(900);
      const recording=page.video();
      await ctx.close();
      const file=path.join(dir,'recorrido.webm');
      await rename(await recording.path(),file);
      const player=await browser.newPage();
      await player.goto(pathToFileURL(file).href);
      const metadata=await player.locator('video').evaluate(async v=>{
        if(v.readyState<2) await new Promise(r=>v.addEventListener('loadeddata',r,{once:true}));
        const seeks=[];
        for(const p of [.05,.5,.95]){
          await new Promise(r=>{v.onseeked=r;v.currentTime=v.duration*p});
          seeks.push([v.currentTime,v.getVideoPlaybackQuality().totalVideoFrames]);
        }
        return {width:v.videoWidth,height:v.videoHeight,duration:v.duration,seeks};
      });
      if(metadata.width!==width || metadata.height!==height || !metadata.seeks.at(-1)[1]) throw new Error('Grabación sin validar');
      await player.close();
      await writeFile(path.join(dir,'video.json'),JSON.stringify({metadata,trace},null,2));
      continue;
    }
    const samples=[];
    for (const [selector, name, points] of scenes) {
      const rect=await page.locator(selector).evaluate(el=>({start:scrollY+el.getBoundingClientRect().top,height:el.offsetHeight}));
      const distance=Math.max(0,rect.height-height);
      for(const p of points.concat(points.length>1 && name!=='download' ? ['salida'] : [])){
        const y=rect.start+(p==='salida'?distance+height*.5:p*distance);
        await page.evaluate(async y=>{scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},y);
        const file=path.join(dir,name+'-'+p+'.jpg');
        await page.screenshot({path:file,type:'jpeg',quality:85});
        if ([0,.5,1].includes(p)) samples.push([name,p,file]);
      }
    }
    const thumb=width>400?340:145;
    const h=Math.round(height*thumb/width);
    for(const progress of [0,.5,1]){
      const pairs=[];
      for(const [name,p,file] of samples.filter(s=>s[1]===progress)){
        const original=name==='training' && p===0 ? '02-hero.jpg' : name+'-'+p+'.jpg';
        for(const src of [path.join(ref,size,original),file]) pairs.push(await sharp(src).resize(thumb,h).jpeg().toBuffer());
      }
      await sharp({create:{width:thumb*2,height:h*pairs.length/2,channels:3,background:'#121619'}})
        .composite(pairs.map((input,i)=>({input,left:i%2*thumb,top:Math.floor(i/2)*h}))).jpeg({quality:87}).toFile(path.join(dir,'comparacion-'+progress+'.jpg'));
    }
    await ctx.close();
  }
} finally { await browser.close(); }
