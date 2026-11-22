const fs=require('node:fs'),crypto=require('node:crypto'),sharp=require('sharp');
const {renderRegistry}=require('../lib/editorial-script.cjs');
const dir='audits/phase13',baseline=JSON.parse(fs.readFileSync(dir+'/baseline.json'));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const records=Object.fromEntries(baseline.catalog.filter(d=>d.editorial).map(d=>[d.id,structuredClone(d.editorial)]));
const media=['a','b'].flatMap(g=>JSON.parse(fs.readFileSync(dir+'/media-review-'+g+'.json')));
const accepted=['malagos-chocolate-museum','sohoton-cove','masjid-dimaukom','kaparkan-falls','tukuran-falls','balut-island'];
const decisions=[];fs.mkdirSync('public/images/phase13',{recursive:true});
async function main(){
 for(const id of accepted){const row=media.find(r=>r.id===id);if(!row)throw Error('Missing review '+id);const c=row.candidate||row.photoCandidate;if(!c)throw Error('Missing candidate '+id);
  const input=fs.readFileSync(c.localPreview),dest='images/phase13/'+id+'.webp';
  await sharp(input).rotate().resize({width:1200,height:1200,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toFile('public/'+dest);
  const output=fs.readFileSync('public/'+dest),dimensions=await sharp(output).metadata();
  if(dimensions.width<120||dimensions.height<100)throw Error('Unusable photo '+id);
  const photo={src:dest,title:c.title,author:c.author,source:c.source,license:c.license,licenseURL:c.licenseURL,changes:'Resized and WebP optimized; responsive display cropping.',imageURL:c.imageURL,...(c.requiredCreditURL?{attributionURL:c.requiredCreditURL,attributionLabel:'WayPH.com'}:{})};
  const e=records[id];e.photoOverride=photo;e.heroAlt=c.alt;e.heroCaption=c.caption;
  e.verificationGaps=(e.verificationGaps||[]).filter(s=>!/(photograph|image|depiction|reuse permission)/i.test(s));
  if(id==='sohoton-cove'){e.blockingIssues=[];delete e.contextualImage;delete e.indexingHold;e.approvedForIndexing=true;e.status='source-checked';e.phase=13;}
  decisions.push({id,approved:true,parentVisualReview:'Actual downloaded photograph inspected; scene and precise caption are consistent with original-source destination identification. No synthetic or generic substitution.',...c,output:photo,width:dimensions.width,height:dimensions.height,bytes:output.length,originalSHA256:sha(input),outputSHA256:sha(output),optimization:'No enlargement; maximum 1200px; WebP quality 84; no scene alterations.',checkedDate:'2026-11-06'});
 }
 const core=JSON.parse(fs.readFileSync(dir+'/access-core.json')).records.find(r=>r.id==='cresta-de-gallo');
 const patch=structuredClone(core.editorialPatch),additional=patch.sourcesToAdd;delete patch.sourcesToAdd;
 const old=records['cresta-de-gallo'];records['cresta-de-gallo']={...old,...patch,sources:[...additional,...old.sources.filter(s=>!additional.some(n=>n.url===s.url))],sourceReplacement:{previousURL:baseline.catalog.find(d=>d.id==='cresta-de-gallo').source,reason:'Use the fully read January 2026 PIA tourism report for destination description; retain the environmental proposal as proposal context only.'},phase:13,approvedForIndexing:true,status:'source-checked'};delete records['cresta-de-gallo'].indexingHold;
 fs.writeFileSync('public/editorial-enrichment.js',renderRegistry(records));
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 let credits=fs.readFileSync('public/photo-credits.html','utf8');
 for(const d of decisions){const p=d.output;const article='<article class="credit-item" id="'+d.id+'"><img src="/'+esc(p.src)+'" alt="'+esc(d.alt)+'" loading="lazy"><h2>'+esc(baseline.catalog.find(x=>x.id===d.id).name)+'</h2><p>Photo: <a href="'+esc(p.source)+'">'+esc(p.author)+'</a><br>Rights / license: <a href="'+esc(p.licenseURL)+'">'+esc(p.license)+'</a>'+(p.attributionURL?' · <a href="'+esc(p.attributionURL)+'">'+esc(p.attributionLabel)+'</a>':'')+'<br>'+esc(p.changes)+'</p></article>';const re=new RegExp('<article class="credit-item" id="'+d.id+'">[\\s\\S]*?</article>');if(!re.test(credits))throw Error('Credit card missing '+d.id);credits=credits.replace(re,article);}
 fs.writeFileSync('public/photo-credits.html',credits);
 for(const name of ['index.html','map.html','admin.html','accommodation-directory.html','sw.js']){const p='public/'+name;let s=fs.readFileSync(p,'utf8').replaceAll(/editorial-enrichment\.js\?rev=phase\d+[a-z]/g,'editorial-enrichment.js?rev=phase13a');if(name==='sw.js')s=s.replace(/lakbay-hostinger-v9-editorial-completion-p\d+/g,'lakbay-hostinger-v9-editorial-completion-p13');fs.writeFileSync(p,s);}
 fs.writeFileSync(dir+'/photo-decisions.json',JSON.stringify(decisions,null,2));
 fs.writeFileSync(dir+'/enrichment.json',JSON.stringify({checked:new Date().toISOString(),baselineReady:224,reviewed:46,verifiedReplacementPhotos:decisions.length,coreInformationImproved:['cresta-de-gallo'],accessDecisionsResolved:0,changedIDs:[...accepted,'cresta-de-gallo'],productionDeployment:'Not authorized; local only'},null,2));
 console.log(JSON.stringify({replacements:decisions.length,coreImproved:1,bytes:decisions.reduce((n,d)=>n+d.bytes,0)}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
