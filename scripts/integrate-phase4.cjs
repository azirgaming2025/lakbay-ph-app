const fs=require('node:fs');
let content=fs.readFileSync('lib/editorial-content.cjs','utf8');
content=content.replace("d.editorial.phase!==3||d.editorial.approvedForIndexing===true","!(d.editorial.phase>=3)||d.editorial.approvedForIndexing===true");
fs.writeFileSync('lib/editorial-content.cjs',content);
let seo=fs.readFileSync('lib/destination-seo.cjs','utf8');
seo=seo.replace("d.editorial?.phase===3&&!hasVerifiedEditorial(d))issues.push('Phase 3 core verification incomplete; editorial approval withheld')","d.editorial?.phase>=3&&!hasVerifiedEditorial(d))issues.push('Phase '+d.editorial.phase+' core verification incomplete; editorial approval withheld')");
seo=seo.replace('description:d.description,url,address:',"description:d.editorial?.phase>=4&&hasVerifiedEditorial(d)?d.editorial.overview:d.description,url,address:");
fs.writeFileSync('lib/destination-seo.cjs',seo);
for(const file of fs.readdirSync('public').filter(f=>f.endsWith('.html')||f==='sw.js')){const p='public/'+file,text=fs.readFileSync(p,'utf8');fs.writeFileSync(p,text.replaceAll('editorial-enrichment.js?rev=phase3a','editorial-enrichment.js?rev=phase4a').replace("VERSION='lakbay-hostinger-v7-editorial'","VERSION='lakbay-hostinger-v8-editorial'"));}
if(!fs.existsSync('audits/phase4/recovery-before.html'))fs.copyFileSync('public/destinations/balbalasang/index.html','audits/phase4/recovery-before.html');
console.log('Extended the existing evidence approval gate and offline revision for Phase 4.');
