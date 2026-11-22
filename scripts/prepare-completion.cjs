const fs=require('node:fs'),crypto=require('node:crypto');
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const phase=Number(process.argv[2]);if(!Number.isInteger(phase)||phase<5||phase>10)throw Error('Expected phase 5–10');
const dir='audits/phase'+phase;fs.mkdirSync(dir,{recursive:true});
if(fs.existsSync(dir+'/baseline.json')){console.log('Existing frozen baseline retained: '+dir);process.exit(0);}
const base=JSON.parse(fs.readFileSync('audits/completion/baseline.json'));
const prior=JSON.parse(fs.readFileSync('audits/phase3/remaining-review-queue.json')).rows;
const ranks=new Map(prior.map(r=>[r.id,r]));
const used=new Set();for(let n=5;n<phase;n++){const b=JSON.parse(fs.readFileSync('audits/phase'+n+'/baseline.json'));for(const r of b.selected)used.add(r.id);if(!fs.existsSync('audits/phase'+n+'/checkpoint.json'))throw Error('Previous checkpoint not validated');}
const manifest=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json')),data=loadCatalog();
const remaining=base.queue.filter(r=>!used.has(r.id)).sort((a,b)=>{
 if(a.id==='balbalasang')return 1;if(b.id==='balbalasang')return -1;
 return (ranks.get(a.id)?.priorityRank??999)-(ranks.get(b.id)?.priorityRank??999)||a.id.localeCompare(b.id);
});
const selected=remaining.slice(0,20).map(r=>({id:r.id,name:r.name,province:data.places.find(d=>d.id===r.id).province,priorRank:ranks.get(r.id)?.priorityRank,priorityScore:ranks.get(r.id)?.priorityScore,issues:r.issues}));
if(!selected.length)throw Error('No unreviewed destinations remain');
const baseline={captured:new Date().toISOString(),manifest,selected,searchConsole:'Unknown; no connected Search Console data/export. Retained prior editorial-audit ranking.',catalog:data.places,photos:data.photos,pages:data.places.map(d=>({id:d.id,hash:crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+d.id+'/index.html')).digest('hex')}))};
fs.writeFileSync(dir+'/baseline.json',JSON.stringify(baseline,null,2));fs.copyFileSync('public/sitemap.xml',dir+'/sitemap-before.xml');fs.copyFileSync('public/editorial-enrichment.js',dir+'/editorial-enrichment-before.js');
console.log(JSON.stringify({phase,startingReady:manifest.readyForIndexing,selected},null,2));
