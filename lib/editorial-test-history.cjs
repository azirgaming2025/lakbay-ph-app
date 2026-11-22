const fs=require('node:fs');
const laterPhases=phase=>fs.readdirSync('audits').filter(n=>/^phase\d+$/.test(n)&&Number(n.slice(5))>phase&&fs.existsSync('audits/'+n+'/baseline.json')).sort((a,b)=>Number(a.slice(5))-Number(b.slice(5)));
function laterIDs(phase){return [...new Set(laterPhases(phase).flatMap(name=>JSON.parse(fs.readFileSync('audits/'+name+'/baseline.json')).selected.map(r=>r.id)))];}
function completedManifest(phase,fallback){const next=laterPhases(phase)[0];return next?JSON.parse(fs.readFileSync('audits/'+next+'/baseline.json')).manifest:fallback;}
function completedSitemap(phase){const next=laterPhases(phase)[0];return next?'audits/'+next+'/sitemap-before.xml':'dist/sitemap.xml';}
const archivedPages=new Map();
function completedHTML(phase,id){
 for(const name of laterPhases(phase)){
  const folder='audits/'+name;
  const page=folder+'/before-pages/'+id+'.html';
  if(fs.existsSync(page))return fs.readFileSync(page,'utf8');
  const archive=folder+'/before-pages.json.gz';
  if(!fs.existsSync(archive))continue;
  if(!archivedPages.has(archive))archivedPages.set(archive,JSON.parse(require('node:zlib').gunzipSync(fs.readFileSync(archive))));
  const html=archivedPages.get(archive)[id];
  if(html)return html;
 }
 return fs.readFileSync('dist/destinations/'+id+'/index.html','utf8');
}
module.exports={laterIDs,completedManifest,completedSitemap,completedHTML};
