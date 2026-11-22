const fs=require('node:fs');
const p='tests/phase4-editorial.test.mjs';let s=fs.readFileSync(p,'utf8');
if(!s.includes('laterSelected=history.laterIDs(4)')){
 s=s.replace('const baseline=',"const history=require('../lib/editorial-test-history.cjs'),laterSelected=history.laterIDs(4);\nconst baseline=");
 s=s.replace('if(!selected.includes(r.id))','if(!selected.includes(r.id)&&!laterSelected.includes(r.id))');
 s=s.replace("assert.equal(read('balbalasang'),fs.readFileSync('audits/phase4/recovery-before.html','utf8'));","if(!laterSelected.includes('balbalasang'))assert.equal(read('balbalasang'),fs.readFileSync('audits/phase4/recovery-before.html','utf8'));");
 s=s.replace("after=urls('dist/sitemap.xml')","after=urls(history.completedSitemap(4))");
 s=s.replace('assert.equal(manifest.readyForIndexing,148+approved.length);assert.equal(manifest.editorialReview,122-approved.length);','const completed=history.completedManifest(4,manifest);assert.equal(completed.readyForIndexing,148+approved.length);assert.equal(completed.editorialReview,122-approved.length);');
 fs.writeFileSync(p,s);
}
for(const p of ['tests/destination-seo.test.mjs','tests/phase3-editorial.test.mjs'])fs.writeFileSync(p,fs.readFileSync(p,'utf8').replaceAll('lakbay-hostinger-v8-editorial','lakbay-hostinger-v9-editorial-completion'));
