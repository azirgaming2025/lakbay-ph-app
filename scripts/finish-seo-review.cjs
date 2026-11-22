const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const template=path.join(root,'lib/destination-seo.cjs');
let source=fs.readFileSync(template,'utf8');
source=source.replace("if(!d.source)issues.push('Destination-specific information source not recorded');", "if(!d.source)issues.push('Destination-specific information source not recorded');if(data.sourceChecks?.some(r=>r.url===d.source&&r.result==='broken'))issues.push('Recorded destination source returned HTTP 404/410; replacement needs verification');");
source=source.replace('d.highlights.map(h=>','(d.highlights||[]).map(h=>');
fs.writeFileSync(template,source);
for(const file of fs.readdirSync(path.join(root,'public')).filter(f=>f.endsWith('.html')||f==='sw.js')){
 const p=path.join(root,'public',file),original=fs.readFileSync(p,'utf8');
 fs.writeFileSync(p,original.replaceAll('rev=hostinger2','rev=seo1').replace("VERSION='lakbay-hostinger-v4'","VERSION='lakbay-hostinger-v5-seo'"));
}
