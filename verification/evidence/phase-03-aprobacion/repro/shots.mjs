import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const out = '/home/dylandev2402/Proyectos/DG-Portfolio/verification/evidence/phase-03-aprobacion';
const stops = [['.scene',[0,.29,.66]],['#pausa-cafe',[.12,.5,.84]],['#error-404',[.24,.5,.92]],['#notas',[0]],['#metodo',[.12,.5,.8]],['#archivo',[.28,.5,.85]],['#trabajo',[0]],['#perfil',[.5,1]]];
const browser = await chromium.launch();
for (const [width,height] of [[1440,900],[390,844]]) {
  const dir = `${out}/${width}x${height}`; await mkdir(dir,{recursive:true});
  const mobile = width < 640;
  const ctx = await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready'); await page.evaluate(()=>document.fonts.ready);
  let n = 0;
  for (const [sel,ps] of stops) for (const p of ps) {
    const y = await page.locator(sel).evaluate(async (el,p)=>{ scrollTo(0, el.offsetTop + Math.max(0, el.offsetHeight-innerHeight)*p); for(let i=0;i<4;i++) await new Promise(requestAnimationFrame); return Math.round(scrollY); },p);
    await page.waitForTimeout(250);
    const name = String(++n).padStart(2,'0');
    await page.screenshot({path:`${dir}/${name}.png`});
    console.log(width, name, sel, p, 'y='+y);
  }
  await ctx.close();
  const cols = mobile ? 5 : 3, per = mobile ? 10 : 9, scale = mobile ? 390 : 720;
  for (let s=0; s*per<n; s++) execFileSync('ffmpeg',['-loglevel','error','-y','-start_number',String(s*per+1),'-i',`${dir}/%02d.png`,'-frames:v','1','-vf',`scale=${scale}:-1,tile=${cols}x${Math.ceil(per/cols)}:padding=8:color=0xff00ff`,`${out}/hoja-${width}-${s+1}.png`]);
}
await browser.close();
