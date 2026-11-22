const fs=require('node:fs'),crypto=require('node:crypto');
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const dir='audits/phase3';fs.mkdirSync(dir,{recursive:true});
if(!fs.existsSync(dir+'/baseline.json')){
 const manifest=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json')),catalog=loadCatalog(),previous=JSON.parse(fs.readFileSync('audits/phase2/editorial-audit.json'));
 const remaining=previous.rows.filter(r=>manifest.rows.find(p=>p.id===r.id)?.status==='editorial-review');
 if(remaining.length!==141||manifest.readyForIndexing!==129)throw Error('Unexpected Phase 3 starting state');
 const selected=remaining.slice(0,20).map(r=>({id:r.id,name:r.name,province:r.province,priorRank:r.priorityRank,priorityScore:r.priorityScore,reasons:manifest.rows.find(p=>p.id===r.id).issues}));
 const baseline={captured:new Date().toISOString(),manifest,selected,remainingQueue:remaining.map(r=>r.id),searchConsole:'Unknown: no connected Search Console tool or local performance export; previous evidence-based ranking retained.',catalog:catalog.places,pages:catalog.places.map(d=>({id:d.id,htmlHash:crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+d.id+'/index.html')).digest('hex')}))};
 fs.writeFileSync(dir+'/baseline.json',JSON.stringify(baseline,null,2));fs.copyFileSync('public/sitemap.xml',dir+'/sitemap-before.xml');fs.copyFileSync('public/editorial-enrichment.js',dir+'/editorial-enrichment-before.js');
}
const b=JSON.parse(fs.readFileSync(dir+'/baseline.json'));console.log(JSON.stringify(b.selected,null,2));
