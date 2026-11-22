const fs=require('node:fs');
let seo=fs.readFileSync('lib/destination-seo.cjs','utf8');
if(!seo.includes('Phase 3 core verification'))seo=seo.replace('function readiness(d,data,baseline,image){const issues=[];',"function readiness(d,data,baseline,image){const issues=[];if(d.editorial?.phase===3&&!hasVerifiedEditorial(d))issues.push('Phase 3 core verification incomplete; editorial approval withheld');for(const reason of d.editorial?.blockingIssues||[])issues.push('Core factual review: '+reason);");
seo=seo.replace("esc(d.name+' — '+p.title)","esc(d.editorial?.heroAlt||d.name+' — '+p.title)");
fs.writeFileSync('lib/destination-seo.cjs',seo);
for(const file of fs.readdirSync('public').filter(f=>f.endsWith('.html')||f==='sw.js')){
 const p='public/'+file,text=fs.readFileSync(p,'utf8');fs.writeFileSync(p,text.replaceAll('editorial-enrichment.js?rev=phase2a','editorial-enrichment.js?rev=phase3a').replace("VERSION='lakbay-hostinger-v6-editorial'","VERSION='lakbay-hostinger-v7-editorial'"));
}
let validator=fs.readFileSync('scripts/validate-phase2.mjs','utf8');
// Preserve the original historical Phase 2 reports while sharing the same validator.
if(!validator.includes('process.env.LAKBAY_AUDIT_PHASE'))validator=validator.replace("dir='audits/phase2'","dir='audits/'+(process.env.LAKBAY_AUDIT_PHASE||'phase2')");
fs.writeFileSync('scripts/validate-phase2.mjs',validator);
console.log('Integrated explicit core-review gate, descriptive photo alt text and new offline content revision.');
