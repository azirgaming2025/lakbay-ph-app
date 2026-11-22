const fs=require('node:fs'),sharp=require('sharp'),crypto=require('node:crypto');
const {renderRegistry}=require('../lib/editorial-script.cjs');
const dir='audits/phase11',baseline=JSON.parse(fs.readFileSync(dir+'/baseline.json'));
const research=['a','b','c'].flatMap(g=>JSON.parse(fs.readFileSync(dir+'/research-'+g+'.json')));
const ids=baseline.selected.map(r=>r.id);if(research.length!==47||new Set(research.map(r=>r.id)).size!==47||ids.some(id=>!research.some(r=>r.id===id)))throw Error('All47 individual audits must be complete');
const records=Object.fromEntries(baseline.catalog.filter(d=>d.editorial).map(d=>[d.id,d.editorial]));
const allowedFields=['overview','location','municipality','adminRegion','transport','activities','tips','fees','hours','season','verificationGaps','blockingIssues'];
const merged={},changes=[],photos={};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
(async()=>{for(const id of ids){
 const audit=research.find(r=>r.id===id),original=records[id],e=JSON.parse(JSON.stringify(original));
 if(!audit.checks?.length||!Array.isArray(audit.remainingBlockers))throw Error('Missing individual audit '+id);
 const p=audit.editorialPatch;
 if(p){
  const newSources=p.sourcesToAdd||p.sources||[];
  for(const s of newSources)if(!/^https:\/\//.test(s.url)||!s.title||!s.publisher||!s.checkedDate||!s.verificationMethod||!s.verifiedClaims?.length)throw Error('Incomplete new source proof '+id);
  if(!newSources.length)throw Error('Content update needs new source evidence '+id);
  for(const field of allowedFields)if(Object.hasOwn(p,field))e[field]=p[field];
  e.sources=[...(original.sources||[]),...newSources.filter(s=>!original.sources?.some(old=>old.url===s.url))];
  if(p.verificationGapsToAdd)e.verificationGaps=[...new Set([...(e.verificationGaps||[]),...p.verificationGapsToAdd.map(g=>id==='lake-holon'&&g.includes('April reopening')?'The earlier April notice predates the June report; no later official reopening decision was verified.':g)])];
  e.phase=11;e.approvedForIndexing=!e.blockingIssues?.length;e.status=e.approvedForIndexing?'source-checked':'source-checked-partial';
  if(!e.overview||e.overview.length<80||!e.location||!e.activities?.length||!e.tips?.length||!e.verificationGaps?.length)throw Error('Insufficient new core notes '+id);
  if(!original.sources?.length)e.sourceReplacement={previousURL:baseline.catalog.find(d=>d.id===id).source,reason:'Newly readable identity-safe sources support the updated notes; prior source references remain in the baseline.'};
  e.revisionEvidence={phase:11,checkedDate:'2026-11-06',newSourceURLs:newSources.map(s=>s.url)};
  changes.push({id,kind:'source-backed-content',fields:allowedFields.filter(f=>Object.hasOwn(p,f)),newSources:newSources.map(s=>s.url)});
 }
 if(audit.photoCandidate){
  const c=audit.photoCandidate;
  if(!/^CC BY(?:-SA)? \d|^CC0|^Public domain/.test(c.license||'')||!c.licenseURL||!c.author||!c.source||!c.imageURL||!c.alt||!c.depictionEvidence)throw Error('Incomplete photo provenance '+id);
  // Selection is independently reviewed by the integrator; a candidate alone is not an approval.
  const decisionPath=dir+'/photo-decisions.json',decisions=fs.existsSync(decisionPath)?JSON.parse(fs.readFileSync(decisionPath)):{};
  const decision=decisions[id];if(decision?.approved&&decision.visualReview==='Confirmed relevant'){
   let input=c.localReference||c.localPreview||audit.localReference;if(!input||!fs.existsSync(input)){const r=await fetch(c.imageURL,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('Photo unavailable '+id);input=Buffer.from(await r.arrayBuffer());}
   fs.mkdirSync('public/images/phase11',{recursive:true});const src='images/phase11/'+id+'.webp';await sharp(input).resize({width:1200,withoutEnlargement:true}).webp({quality:84}).toFile('public/'+src);const m=await sharp('public/'+src).metadata();if(m.width<300||m.height<150)throw Error('Unusable photo '+id);
   e.photoOverride={src,title:c.title,source:c.source,author:c.author,license:c.license,licenseURL:c.licenseURL};e.heroAlt=c.alt;e.heroCaption=c.caption||decision.caption;
   delete e.contextualImage;
   photos[id]={...c,photo:e.photoOverride,visualReview:decision.visualReview,decision:decision.reason,sha256:crypto.createHash('sha256').update(fs.readFileSync('public/'+src)).digest('hex')};changes.push({id,kind:'verified-licensed-photo',source:c.source});
  }
 }
 // Required unresolved factual/identity evidence gets an explicit indexing hold.
 // Missing optional fees, hours or transport schedules never creates a hold here.
 if(e.blockingIssues?.length){e.indexingHold={reason:e.blockingIssues.join(' '),checkedDate:'2026-11-06',policy:'Required factual or depiction verification remains unresolved; do not invite indexing until resolved.'};changes.push({id,kind:'explicit-core-indexing-hold',reason:e.indexingHold.reason});}else delete e.indexingHold;
 records[id]=e;merged[id]=e;
}
 fs.writeFileSync('public/editorial-enrichment.js',renderRegistry(records));
 let credits=fs.readFileSync('public/photo-credits.html','utf8');for(const [id,p]of Object.entries(photos)){const e=merged[id],name=baseline.catalog.find(d=>d.id===id).name,c=e.photoOverride;const card='<article class="credit-item" id="'+id+'"><img src="/'+esc(c.src)+'" alt="'+esc(e.heroAlt)+'" loading="lazy"><h2>'+esc(name)+'</h2><p>Photo: <a href="'+esc(c.source)+'">'+esc(c.author)+'</a><br>Rights / license: <a href="'+esc(c.licenseURL)+'">'+esc(c.license)+'</a><br>Resized; may be cropped to fit. '+esc(e.heroCaption||'')+'</p></article>';credits=credits.replace(new RegExp('<article class="credit-item" id="'+id+'">[\\s\\S]*?</article>'),card);}fs.writeFileSync('public/photo-credits.html',credits);
 for(const file of ['index.html','map.html','accommodation-directory.html','admin.html']){const p='public/'+file;fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/editorial-enrichment\.js\?rev=[a-z0-9]+/g,'editorial-enrichment.js?rev=phase11a'));}
 const sw='public/sw.js';fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/lakbay-hostinger-v9-editorial-completion(?:-p11)?/g,'lakbay-hostinger-v9-editorial-completion-p11').replace(/editorial-enrichment\.js\?rev=[a-z0-9]+/g,'editorial-enrichment.js?rev=phase11a'));
 fs.writeFileSync(dir+'/enrichment.json',JSON.stringify({checkedDate:'2026-11-06',batchSize:47,records:merged,changes,photos},null,2));console.log(JSON.stringify({audited:47,contentUpdates:changes.filter(c=>c.kind==='source-backed-content').map(c=>c.id),newPhotos:Object.keys(photos),indexingHolds:Object.values(merged).filter(e=>e.indexingHold).map(e=>e.id)}));
})();
