const { createRequire } = require('node:module');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const globalRoot = execFileSync('npm', ['root', '-g'], {encoding:'utf8'}).trim();
const reaRequire = createRequire(path.join(globalRoot,'rea-agents/package.json'));
const {chromium} = reaRequire('playwright-core');
const out = path.resolve(__dirname,'../docs/research/evidence');
function save(name, data) {
  fs.writeFileSync(path.join(out,name),JSON.stringify(data,null,2)+'\n');
}
module.exports={chromium,out,save};
