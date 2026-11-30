const fs=require('node:fs'),path=require('node:path');
const {chromium,out}=require('./browser.cjs');
(async()=>{const browser=await chromium.launch();try{
 for(const label of process.argv.slice(2)){
  const dir=path.join(out,label),mobile=label.startsWith('390');
  const list=['00-load','01-consent','02-hero','03-menu','training-0.5','ranks-0.5','social-0.5','flow-3-0','intelligence-0.5','library-0.5','flow-6-0','download-0.5','footer'];
  const p=await browser.newPage({viewport:{width:mobile?910:1200,height:720}});
  const html=list.map(name=>'<figure><img src="data:image/jpeg;base64,'+fs.readFileSync(path.join(dir,name+'.jpg')).toString('base64')+'"><figcaption>'+name+'</figcaption></figure>').join('');
  await p.setContent('<style>*{box-sizing:border-box}body{margin:8px;background:#272727;color:white;font:14px sans-serif;display:grid;grid-template-columns:repeat('+(mobile?6:4)+',1fr);gap:6px}figure{margin:0}img{display:block;width:100%}figcaption{padding:4px}</style>'+html);
  await p.screenshot({path:path.join(dir,'contact.jpg'),fullPage:true,type:'jpeg',quality:85});await p.close();
 }
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
