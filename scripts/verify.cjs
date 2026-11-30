const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium,out,save}=require('./browser.cjs');
(async()=>{const b=await chromium.launch();const records=[];
try{for(const label of ['1440x900','390x844']){
 const dir=path.join(out,label),movie=path.join(dir,'journey.webm');
 const journey=JSON.parse(fs.readFileSync(path.join(dir,'journey.json')));
 if(journey.steps.length!==32||!journey.finished)throw new Error('Viaje incompleto '+label);
 if(journey.steps.some(s=>Math.abs(s.y-s.targetY)>2))throw new Error('Desalineación '+label);
 const p=await b.newPage();
 await p.goto(pathToFileURL(movie).href,{waitUntil:'domcontentloaded'});
 const v=p.locator('video');await v.waitFor();await p.waitForFunction(()=>document.querySelector('video')?.readyState>=2);
 const decoded=await v.evaluate(async v=>{v.muted=true;await v.play();if(v.currentTime<.5)await new Promise(r=>v.addEventListener('timeupdate',r,{once:true}));v.pause();return {width:v.videoWidth,height:v.videoHeight,duration:Number.isFinite(v.duration)?v.duration:null,decoded:v.getVideoPlaybackQuality().totalVideoFrames}});
 if(decoded.width+'x'+decoded.height!==label||decoded.decoded<1)throw new Error('Vídeo inválido '+label);
 records.push({label,...decoded,bytes:fs.statSync(movie).size,samples:journey.steps.length,shots:fs.readdirSync(dir).filter(f=>f.endsWith('.jpg')&&f!=='contact.jpg').length});await p.close();
}save('verified.json',records);console.log(records)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
