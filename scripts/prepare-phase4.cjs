const fs=require('node:fs'),crypto=require('node:crypto');
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const dir='audits/phase4';fs.mkdirSync(dir,{recursive:true});
if(!fs.existsSync(dir+'/baseline.json')){
 const manifest=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json')),data=loadCatalog(),queue=JSON.parse(fs.readFileSync('audits/phase3/remaining-review-queue.json')).rows;
 if(manifest.readyForIndexing!==148||manifest.editorialReview!==122)throw Error('Unexpected Phase 4 starting state');
 const selected=queue.filter(r=>r.id!=='balbalasang'&&manifest.rows.find(p=>p.id===r.id)?.status==='editorial-review').slice(0,20).map(r=>({id:r.id,name:r.name,province:r.province,priorRank:r.priorityRank,priorityScore:r.priorityScore,issues:manifest.rows.find(p=>p.id===r.id).issues}));
 const baseline={captured:new Date().toISOString(),manifest,selected,recoveryID:'balbalasang',recoveryIssue:manifest.rows.find(p=>p.id==='balbalasang').issues,searchConsole:'Unknown; no connected Search Console tool or local performance export. Prior evidence-based audit ranking retained.',catalog:data.places,pages:data.places.map(d=>({id:d.id,hash:crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+d.id+'/index.html')).digest('hex')})),photos:data.photos};
 fs.writeFileSync(dir+'/baseline.json',JSON.stringify(baseline,null,2));fs.copyFileSync('public/sitemap.xml',dir+'/sitemap-before.xml');fs.copyFileSync('public/editorial-enrichment.js',dir+'/editorial-enrichment-before.js');
}
console.log(JSON.stringify(JSON.parse(fs.readFileSync(dir+'/baseline.json')).selected,null,2));
