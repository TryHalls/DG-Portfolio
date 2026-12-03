import { createRequire } from 'node:module';
import http from 'node:http';
const { chromium } = createRequire('/home/dylandev2402/Proyectos/DG-Portfolio/package.json')('playwright-core');
const page_ = `<!doctype html><title>m</title><body style="height:5000px"><script>
const log=(k,v)=>sessionStorage.setItem(k,JSON.stringify(v));
addEventListener('pagehide',()=>{ if(location.search.includes('pagehide')){history.replaceState({saved:scrollY},''); log('inPagehide',history.state);} });
</script>`;
const server = http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(page_)}).listen(0);
const mini = 'http://127.0.0.1:'+server.address().port;
const browser = await chromium.launch();
console.log('Chromium', browser.version());
// 1. Minimal page, no framework
for (const mode of ['pagehide','eager']) {
  const page = await browser.newPage(); await page.goto(mini+'/?'+mode);
  await page.evaluate(()=>{scrollTo(0,1200)});
  if (mode==='eager') await page.evaluate(()=>history.replaceState({saved:scrollY},''));
  await page.reload();
  console.log('minimal', mode, await page.evaluate(()=>({after:history.state, wrote:sessionStorage.getItem('inPagehide')})));
  await page.close();
}
// 2. Real site: does pagehide fire and what is written
const page = await browser.newPage({viewport:{width:1440,height:900}});
await page.addInitScript(()=>{
  const orig = history.replaceState.bind(history);
  history.replaceState = (s,...a)=>{ const l=JSON.parse(sessionStorage.getItem('calls')||'[]'); l.push({s,url:location.pathname}); sessionStorage.setItem('calls',JSON.stringify(l)); return orig(s,...a); };
});
await page.goto('http://127.0.0.1:4322/'); await page.waitForSelector('.journey-ready');
await page.locator('#metodo').evaluate(async el=>{scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*.61);for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)});
await page.reload(); await page.waitForSelector('.journey-ready'); await page.waitForTimeout(400);
console.log('site reload', await page.evaluate(()=>({calls:sessionStorage.getItem('calls'),state:history.state,y:scrollY})));
// 3. Real site: Back from a case page
await page.evaluate(()=>sessionStorage.clear());
await page.locator('#pausa-cafe').evaluate(async el=>{scrollTo(0,el.offsetTop+(el.offsetHeight-innerHeight)*.5);for(let i=0;i<3;i++)await new Promise(requestAnimationFrame)});
await page.waitForTimeout(300);
await page.locator('#pausa-cafe a').click(); await page.waitForURL('**/trabajos/pausa-cafe/');
await page.goBack(); await page.waitForSelector('.journey-ready'); await page.waitForTimeout(600);
console.log('site back', await page.evaluate(()=>{const el=document.querySelector('#pausa-cafe');return {calls:sessionStorage.getItem('calls'),state:history.state,y:scrollY,p:-el.getBoundingClientRect().top/(el.offsetHeight-innerHeight),nav:performance.getEntriesByType('navigation')[0].type}}));
await browser.close(); server.close();
