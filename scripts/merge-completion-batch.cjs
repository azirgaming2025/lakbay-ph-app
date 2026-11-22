const fs=require('node:fs');
const {renderRegistry}=require('../lib/editorial-script.cjs');
const phase=Number(process.argv[2]),dir='audits/phase'+phase;
if(phase<5||phase>10)throw Error('Expected completion phase 5–10');
const baseline=JSON.parse(fs.readFileSync(dir+'/baseline.json'));
const research=['a','b','c'].flatMap(g=>fs.existsSync('audits/completion/research-'+g+'.json')?JSON.parse(fs.readFileSync('audits/completion/research-'+g+'.json')):[]);
const supplemental=fs.existsSync('audits/completion/photo-review-b.json')?JSON.parse(fs.readFileSync('audits/completion/photo-review-b.json')).additionalResearch||[]:[];
if(new Set(research.map(r=>r.id)).size!==research.length)throw Error('Duplicate research IDs');
const replacements=fs.existsSync('audits/completion/photo-replacements.json')?JSON.parse(fs.readFileSync('audits/completion/photo-replacements.json')):{};
const brokenReferences=new Set(JSON.parse(fs.readFileSync('audits/destination-source-links.json')).rows.filter(r=>r.result==='broken').map(r=>r.url));
const records=Object.fromEntries(baseline.catalog.filter(d=>d.editorial).map(d=>[d.id,d.editorial]));
const batch={};
for(const selection of baseline.selected){
 const id=selection.id,r=supplemental.find(r=>r.id===id)||research.find(r=>r.id===id);if(!r)throw Error('Research not yet complete: '+id);
 const old=baseline.catalog.find(d=>d.id===id),photo=replacements[id];
 const row={...r,phase,blockingIssues:[...(r.blockingIssues||[])],verificationGaps:[...(r.verificationGaps||[])]};
 // A cached historical source may support a dated fact without being a working primary visitor reference.
 if(brokenReferences.has(row.sources?.[0]?.url)){const good=row.sources.find(s=>!brokenReferences.has(s.url));if(good)row.sources=[good,...row.sources.filter(s=>s!==good)];}
 for(const s of row.sources||[])if(!/^https:\/\//.test(s.url)||!s.title||!s.publisher||!s.checkedDate||!s.verificationMethod||!s.verifiedClaims?.length)throw Error('Missing evidence provenance '+id);
 if(!row.sources?.length)row.blockingIssues.push('No accessible source was fully read to support a new destination overview.');
 if(!row.overview||row.overview.length<80||!row.location||!row.activities?.length||!row.tips?.length)row.blockingIssues.push('Source-backed core planning content is insufficient.');
 for(const k of ['fees','hours','season'])if(row[k]&&(!row[k].sourceURL||!row.sources.some(s=>s.url===row[k].sourceURL)||!row[k].checkedDate))throw Error('Unattributed practical value '+id+' '+k);
 if(row.sources?.length&&(!old.source||brokenReferences.has(old.source)||!row.sources.some(s=>s.url===old.source)))row.sourceReplacement={previousURL:old.source||null,reason:'Use the fully read source supporting these notes. Original references remain in the catalog and frozen baseline; cached historical references are not current operating guarantees.'};
 if(row.hours)row.hoursScope='destination';
 row.heroAlt=row.heroAlt||old.editorial?.heroAlt||old.name+' in '+old.province;
 if(id==='rizal-boulevard-dumaguete')row.heroAlt='Silliman Hall beside Rizal Boulevard in Dumaguete';
 if(id==='sohoton-cove'&&!photo){row.contextualImage=true;row.heroAlt='Middle Bucas Grande island landscape; Sohoton Cove depiction unconfirmed';row.heroCaption='Regional island context photograph; a view inside Sohoton Cove has not been established.';row.blockingIssues.push('The existing credited image identifies Middle Bucas Grande, not a verified view of Sohoton Cove. Confirm depiction or obtain a correctly identified licensed replacement.');}
 if(id==='bugtong-bato-falls')row.blockingIssues.push('The retrieved primary document identifies Bugtong Bato in Tibiao but does not provide sufficient destination-specific trail, waterfall or visitor-route detail. Obtain a substantive local tourism or guide source before treating the page as complete.');
 if(photo?.visualReview==='Confirmed relevant'){
  row.photoOverride=photo.photo;row.heroAlt=photo.heroAlt;if(photo.caption)row.heroCaption=photo.caption;
  row.photoVerification={source:photo.photo.source,checkedDate:photo.checkedDate,depictionEvidence:photo.depictionEvidence,visualReview:photo.visualReview};
 }
 // Preserve established village-context qualifications unless an independently verified village image resolves them.
 if(id==='balbalasang'){
  // No recovered village image: retain the earlier fuller verified content verbatim.
  // The fresh read and its decision are recorded alongside it, not substituted for it.
  if(!row.photoOverride){batch[id]={...old.editorial,implementation:'Existing verified notes retained; village-photo blocker reconfirmed',completionResearch:r};continue;}
 }
 row.approvedForIndexing=row.blockingIssues.length===0;
 row.status=row.sources?.length?'source-checked'+(row.blockingIssues.length?'-partial':''):'draft';
 // A failed research attempt must not replace existing verified content with a draft.
 if(!row.sources?.length&&old.editorial){batch[id]={...row,implementation:'Retained earlier verified notes; new research attempt logged only'};continue;}
 records[id]=row;batch[id]=row;
}
fs.writeFileSync('public/editorial-enrichment.js',renderRegistry(records));
fs.writeFileSync(dir+'/enrichment.json',JSON.stringify({generated:new Date().toISOString(),batchSize:baseline.selected.length,records:batch,combinedNotes:Object.keys(records).length},null,2));
// Keep the existing credits page in sync with every image already integrated, including earlier checkpoints.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let credits=fs.readFileSync('public/photo-credits.html','utf8');
for(const [id,r]of Object.entries(records))if(r.photoOverride){const p=r.photoOverride,name=baseline.catalog.find(d=>d.id===id).name,card='<article class="credit-item" id="'+id+'"><img src="/'+esc(p.src)+'" alt="'+esc(r.heroAlt||p.title)+'" loading="lazy"><h2>'+esc(name)+'</h2><p>Photo: <a href="'+esc(p.source)+'">'+esc(p.author)+'</a><br>Rights / license: <a href="'+esc(p.licenseURL)+'">'+esc(p.license)+'</a><br>Resized; may be cropped to fit.</p></article>';credits=credits.replace(new RegExp('<article class="credit-item" id="'+id+'">[\\s\\S]*?</article>'),card);}
fs.writeFileSync('public/photo-credits.html',credits);
// Advance only the source revision/cache namespace; styles and interaction scripts are untouched.
for(const file of ['index.html','map.html','accommodation-directory.html','admin.html']){const p='public/'+file;let s=fs.readFileSync(p,'utf8');s=s.replace(/editorial-enrichment\.js\?rev=[a-z0-9]+/g,'editorial-enrichment.js?rev=completiona');fs.writeFileSync(p,s);}
let sw=fs.readFileSync('public/sw.js','utf8').replace(/lakbay-hostinger-v8-editorial/g,'lakbay-hostinger-v9-editorial-completion').replace(/editorial-enrichment\.js\?rev=[a-z0-9]+/g,'editorial-enrichment.js?rev=completiona');fs.writeFileSync('public/sw.js',sw);
console.log(JSON.stringify({phase,reviewed:Object.keys(batch).length,coreApproved:Object.values(batch).filter(r=>r.approvedForIndexing).length,newPhotos:Object.values(batch).filter(r=>r.photoOverride).length,blockers:Object.values(batch).filter(r=>r.blockingIssues.length).map(r=>({id:r.id,issues:r.blockingIssues}))}));
