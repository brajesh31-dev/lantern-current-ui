import {copyFile,mkdir,readFile,rm,writeFile} from "node:fs/promises";
const files=['index.html','gallery.css','lantern-current-ui.js','llms.txt','llm.txt','LICENSE','docs/API.md','docs/ARCHITECTURE.md','docs/MOTION.md','docs/DISTRIBUTION.md','docs/VERIFICATION.md','docs/visuals/hero.svg','docs/visuals/motion.svg','ACCESSIBILITY.md','CHANGELOG.md','CODE_OF_CONDUCT.md','CONTRIBUTING.md','NOTICE.md','SECURITY.md','SUPPORT.md','PHASES.md','examples/lantern-desk/index.html','examples/lantern-desk/desk.css','examples/lantern-desk/desk.js',...["beacon","wick","berth","level","hoist","crossing","signal","drift"].flatMap(k=>[k+'/index.html',k+'/'+k+'.js'])];
const pkg=JSON.parse(await readFile('package.json','utf8'));
const sha=process.env.GITHUB_SHA||null;
if(sha!==null&&!/^[a-f0-9]{40}$/.test(sha))throw Error("Invalid hosted source SHA");
await rm('site',{recursive:true,force:true});
for(const p of files){await mkdir('site/'+(p.includes('/')?p.slice(0,p.lastIndexOf('/')):''),{recursive:true});await copyFile(p,'site/'+p)}
await writeFile('site/version.json',JSON.stringify({sha,version:pkg.version})+'\n');
