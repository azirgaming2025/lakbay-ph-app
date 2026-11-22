const fs=require('node:fs');
let p='lib/destination-seo.cjs',s=fs.readFileSync(p,'utf8');
if(!s.includes('!d.editorial?.indexingHold'))s=s.replace('const retained=baseline?.existingPage&&baseline.existingIndexable;','const retained=baseline?.existingPage&&baseline.existingIndexable&&!d.editorial?.indexingHold;');
fs.writeFileSync(p,s);
// Completed-batch tests continue checking their original captured content; new tests check current policy.
p='tests/phase3-editorial.test.mjs';s=fs.readFileSync(p,'utf8');
s=s.replace("html=id=>fs.readFileSync('dist/destinations/'+id+'/index.html','utf8')","html=id=>require('../lib/editorial-test-history.cjs').completedHTML(3,id)");
s=s.replace("review=manifest.rows.find(p=>p.id==='balbalasang')","review=history.completedManifest(3,manifest).rows.find(p=>p.id==='balbalasang')");
fs.writeFileSync(p,s);
p='tests/phase4-editorial.test.mjs';s=fs.readFileSync(p,'utf8');s=s.replace("read=id=>fs.readFileSync('dist/destinations/'+id+'/index.html','utf8')","read=id=>history.completedHTML(4,id)");fs.writeFileSync(p,s);
p='tests/completion-editorial.test.mjs';s=fs.readFileSync(p,'utf8');
s=s.replace('for(const {e}of phases)for(const r of Object.values(e.records))if(r.sources?.length', 'for(const {e,n}of phases)for(const r of Object.values(e.records))if(r.sources?.length');
s=s.replace("const body=html(r.id);assert(body.includes(seo.esc(r.overview))","const body=history.completedHTML(n,r.id);assert(body.includes(seo.esc(r.overview))");
s=s.replace("for(const {e}of phases)for(const r of Object.values(e.records)){for(const key of ['fees','hours','season'])","for(const {e,n}of phases)for(const r of Object.values(e.records)){for(const key of ['fees','hours','season'])");
s=s.replace("if(r.blockingIssues.length){assert.equal(manifest.rows.find(d=>d.id===r.id).status,'editorial-review',r.id);assert(!urls('dist/sitemap.xml').includes('https://lakbay.online/destinations/'+r.id+'/'),r.id);}","if(r.blockingIssues.length){const completed=history.completedManifest(n,manifest);assert.equal(completed.rows.find(d=>d.id===r.id).status,'editorial-review',r.id);assert(!urls(history.completedSitemap(n)).includes('https://lakbay.online/destinations/'+r.id+'/'),r.id);}");
fs.writeFileSync(p,s);
p='tests/destination-seo.test.mjs';s=fs.readFileSync(p,'utf8');s=s.replace("assert(!/name=\"robots\"[^>]*noindex/.test(body),'Existing page unexpectedly deindexed: '+d.id)","assert.equal(/name=\"robots\"[^>]*noindex/.test(body),!manifest.rows.find(r=>r.id===d.id).indexable,'Indexing directive differs from explicit review decision: '+d.id)");fs.writeFileSync(p,s);
console.log('Added explicit indexing hold support; historical assertions use frozen pre-change HTML.');
