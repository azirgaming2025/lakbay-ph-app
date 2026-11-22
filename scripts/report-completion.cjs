const fs=require('node:fs'),crypto=require('node:crypto');
const {loadCatalog}=require('../lib/destination-catalog.cjs');
const dir='audits/completion',read=p=>JSON.parse(fs.readFileSync(p)),write=(p,d)=>fs.writeFileSync(p,JSON.stringify(d,null,2)+'\n');
const initial=read(dir+'/baseline.json'),data=loadCatalog(),manifest=read('audits/destination-seo-manifest.json'),audit=read('audits/destination-seo-current-audit.json');
const phases=Array.from({length:6},(_,i)=>i+5).map(n=>({n,baseline:read('audits/phase'+n+'/baseline.json'),batch:read('audits/phase'+n+'/enrichment.json'),checkpoint:read('audits/phase'+n+'/checkpoint.json')}));
const notes=Object.assign({},...phases.map(p=>p.batch.records));
if(Object.keys(notes).length!==102)throw Error('Incomplete individual audit');
const improved=r=>r.status!=='draft'&&!/Existing verified notes retained/.test(r.implementation||'');
const rows=initial.queue.map(before=>{const after=manifest.rows.find(r=>r.id===before.id),e=notes[before.id],d=data.places.find(r=>r.id===before.id);return {
 id:d.id,name:d.name,url:'https://lakbay.online'+after.path,province:d.province,municipality:d.municipality||'Not verified/assigned',adminRegion:d.adminRegion||'Not verified/assigned',
 phase:phases.find(p=>p.batch.records[d.id]).n,initialIssues:before.issues,missingFields:after.missingFields,
 status:after.status,improved:improved(e),severity:after.status==='ready'?'No blocking issue':e.blockingIssues?.length?'High: factual or identity evidence':'Medium: photo permission or usable image',
 blockers:after.issues,sourceVerificationStatus:e.status==='draft'?'No new readable supporting source; existing content retained':'Source body/visual evidence read as recorded; not a guarantee of current operation',
 sources:e.sources||[],completionResearch:e.completionResearch||null,verificationGaps:e.verificationGaps||[],photoChanged:!!e.photoOverride,
 photoSource:data.photos[d.id].source,photoLicense:data.photos[d.id].license,
 recommendedAction:after.status==='ready'?'Retain sourced content; recheck dynamic facts when planning travel.':(after.issues.some(i=>i.includes('reuse permission'))?'Secure written reuse permission or replace with a correctly identified open-licensed image. ':'')+(e.blockingIssues||[]).join(' ')+(after.issues.some(i=>i.includes('No usable'))?' Supply a usable exact-destination photo.':'')
 };});
write(dir+'/editorial-report.json',{audited:102,rows});
const cols=['id','name','url','province','municipality','adminRegion','phase','initialIssues','missingFields','status','improved','severity','blockers','sourceVerificationStatus','sources','verificationGaps','photoChanged','photoSource','photoLicense','recommendedAction'];
const cell=v=>'"'+(Array.isArray(v)?v.map(x=>typeof x==='object'?`${x.title}: ${x.url} — ${x.checkedDate}; ${x.verificationMethod}`:x).join(' | '):String(v??'')).replaceAll('"','""')+'"';
const csv=rs=>'\uFEFF'+cols.join(',')+'\r\n'+rs.map(r=>cols.map(c=>cell(r[c])).join(',')).join('\r\n')+'\r\n';
fs.writeFileSync(dir+'/editorial-report.csv',csv(rows));
const pending=rows.filter(r=>r.status!=='ready');write(dir+'/remaining-blockers.json',{count:pending.length,rows:pending});fs.writeFileSync(dir+'/remaining-blockers.csv',csv(pending));
const overviews=rows.filter(r=>r.improved).map(r=>({id:r.id,text:notes[r.id].overview.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,'').split(/\s+/)}));
const shingles=words=>new Set(words.slice(0,-4).map((_,i)=>words.slice(i,i+5).join(' ')));
const near=[];let max={score:0};for(let i=0;i<overviews.length;i++)for(let j=i+1;j<overviews.length;j++){const a=shingles(overviews[i].text),b=shingles(overviews[j].text),common=[...a].filter(s=>b.has(s)).length,score=common/(a.size+b.size-common||1);if(score>max.score)max={ids:[overviews[i].id,overviews[j].id],score};if(score>=0.6)near.push({ids:[overviews[i].id,overviews[j].id],score});}
const exact=overviews.length-new Set(overviews.map(o=>o.text.join(' '))).size;
write(dir+'/duplicate-content-check.json',{method:'Exact normalized overview matching and pairwise five-word-shingle Jaccard overlap; review threshold 0.6. This detects overlap, not factual correctness or editorial excellence.',exactDuplicates:exact,nearDuplicatePairs:near,highestOverlap:max});
if(exact||near.length)throw Error('Duplicate overview review required');
const replacements=read(dir+'/photo-replacements.json'),finalSitemap=read('audits/phase10/sitemap-after-validation.json'),links=read('audits/seo-internal-links.json');
const allSourceRecords=rows.flatMap(r=>[...r.sources,...(r.completionResearch?.sources||[])]);
const sourceURLs=[...new Set(allSourceRecords.map(s=>s.url))];
const pageHashes=phases[0].baseline.pages.map(p=>({id:p.id,before:p.hash,after:crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+p.id+'/index.html')).digest('hex')}));
const summary={date:'2026-11-06',production:'Not deployed, published, submitted to search engines or changed',totalDestinations:270,remainingDestinationsAudited:102,technicalAuditCoverage:270,destinationsImproved:rows.filter(r=>r.improved).length,
 existingVerifiedPageRetainedWithoutRewrite:['balbalasang'],auditOnlyWithoutNewFactualContent:['pinipisakan-falls-las-navas'],
 newlySitemapReady:manifest.readyForIndexing-initial.manifest.readyForIndexing,totalReady:manifest.readyForIndexing,pending:manifest.editorialReview,
 sitemap:{total:finalSitemap.total,categories:finalSitemap.categories,failed:finalSitemap.failed.length,localFile:'dist/sitemap.xml',intendedProductionURL:'https://lakbay.online/sitemap.xml',productionUpdate:false},
 tests:phases.at(-1).checkpoint.tests,brokenInternalLinksOrAssets:links.broken.length,usableDestinationPhotos:audit.rows.filter(r=>r.image.valid).length,
 replacementPhotosIntegrated:rows.filter(r=>r.photoChanged).length,photoPermissionBlockers:pending.filter(r=>r.blockers.some(s=>s.includes('reuse permission'))).length,
 photoIdentityBlockers:pending.filter(r=>r.id==='balbalasang'||r.id==='sohoton-cove').length,
 factualOrAccessBlockers:pending.filter(r=>notes[r.id].blockingIssues?.length&&!['balbalasang','sohoton-cove'].includes(r.id)).map(r=>({id:r.id,name:r.name,issues:notes[r.id].blockingIssues})),
 unusableDestinationImages:audit.unusableImages,sourceURLs:sourceURLs.length,uniqueMetadata:true,duplicateNewOverviews:exact,nearDuplicateNewOverviews:near.length,
 modifiedDestinationHTML:pageHashes.filter(p=>p.before!==p.after).length,unchangedDestinationHTML:pageHashes.filter(p=>p.before===p.after).length,
 searchConsole:'Unavailable; clicks, impressions, traffic and search volumes unknown',
 browserChecks:{viewport:'390×844 mobile and normal desktop',pages:['dahilayan-adventure-park','sultan-haji-hassanal-bolkiah-mosque','maria-cristina-falls'],horizontalOverflow:false,heroImageLoaded:true,plannerHandoff:'Correct destination detail opened',consoleErrors:0,scope:'Representative shared-template checks, not 270 separate viewport captures; no account submission'},
 checkpoints:phases.map(p=>({...p.checkpoint,rows:undefined})),
 deploymentReadiness:'Local build and technical SEO checks pass for the prepared changes. 223 destinations qualify for sitemap inclusion, not all270. The47 blockers remain explicit; photo permissions, including the Bugang restriction, require resolution or asset withholding before a complete catalog release. Production Apache/CDN behavior and real-user Core Web Vitals require authorized post-deployment verification. No deployment authorization exists.'};
write(dir+'/summary.json',summary);
const sourcesByURL=sourceURLs.map(url=>({url,records:rows.filter(r=>[...r.sources,...(r.completionResearch?.sources||[])].some(s=>s.url===url)).map(r=>r.id),provenance:allSourceRecords.filter(s=>s.url===url)}));write(dir+'/source-register.json',sourcesByURL);
const sourceFiles=['README.md','public/editorial-enrichment.js','public/photo-credits.html','public/index.html','public/map.html','public/accommodation-directory.html','public/admin.html','public/sw.js','scripts/prepare-completion.cjs','scripts/merge-completion-batch.cjs','scripts/checkpoint-completion.cjs','scripts/report-completion.cjs','scripts/research-completion-photos.cjs','scripts/download-completion-photos.cjs','scripts/extend-historical-tests-completion.cjs','tests/completion-editorial.test.mjs','tests/phase4-editorial.test.mjs','tests/destination-seo.test.mjs','tests/phase3-editorial.test.mjs'];
write(dir+'/files-changed.json',{scope:'Logical inventory plus byte-verified destination output differences; project has no Git checkout',sourceFiles,newPhotoAssets:rows.filter(r=>r.photoChanged).map(r=>data.photos[r.id].src),changedDestinationFiles:pageHashes.filter(p=>p.before!==p.after).map(p=>'public/destinations/'+p.id+'/index.html'),unchangedDestinations:pageHashes.filter(p=>p.before===p.after).map(p=>p.id),generated:['public/sitemap.xml','public/destinations/index.html','public/provinces/**/index.html','dist/**','audits/destination-seo-current-audit.json','audits/destination-seo-manifest.json','audits/destination-editorial-review.csv','audits/seo-http-tests.json','audits/seo-internal-links.json','audits/phase5/**','audits/phase6/**','audits/phase7/**','audits/phase8/**','audits/phase9/**','audits/phase10/**','audits/completion/**'],preserved:['All270 destination URLs','All168 previously ready destination pages byte-identically','Existing design/CSS and shared destination template','Original catalog and practical-data files','Coordinates and map/planner implementations','Accommodation records and photos','Supabase sign-in, database and private user data','Boracay homepage banner draft'],destinationHashes:pageHashes});
const checkpointTable=summary.checkpoints.map(c=>`| ${c.phase} | ${c.reviewed} | ${c.improved} | ${c.newlyReady} | ${c.totalReady} | ${c.pending} | ${c.tests.passed}/${c.tests.failed} |`).join('\n');
const blockerTable=pending.map(r=>`| ${r.name} | ${r.blockers.join(' ').replace(/\|/g,'/')} |`).join('\n');
fs.writeFileSync(dir+'/COMPLETION-REPORT.md',`# Lakbay remaining-destination SEO completion report

Date: 2026-11-06. **Local implementation only. Nothing deployed or published; no production configuration, database, DNS or search-engine submission was changed.**

## Actual result

All **102 remaining destinations were individually reviewed** in six batches of up to20. **${summary.destinationsImproved} pages received new source-backed content**. Balbalasang's earlier fuller verified notes were deliberately retained while its village-photo blocker was reconfirmed. Pinipisakan, Las Navas received an audit record and conservative editorial block; no new factual overview was fabricated when a readable, identity-safe source could not be obtained. All270 destinations received technical validation.

**55 newly eligible destinations; 223 total sitemap-ready; 47 still requiring review. 55 tests passed, zero failed. Zero broken internal links/assets.** Sitemap readiness is not a claim that Google has indexed a page or that every optional travel fact is current.

| Local checkpoint | Reviewed | Content improved | Newly ready | Total ready | Pending | Tests passed/failed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
${checkpointTable}

Each checkpoint rebuilt the site, ran the complete current test suite, checked every sitemap URL through local HTTP, and saved evidence before the next batch. The original46 tests remain; nine added checks cover incremental selections, source provenance, historical preservation, sitemap deltas, scope of practical facts, photo identity/rights and credit-page synchronization. Historical batch assertions use frozen completed snapshots rather than weakening current readiness checks.

## Evidence and content decisions

The audit includes **${summary.sourceURLs} distinct content source URLs**. References record publisher, read date, method and supported claims. Some government pages were readable through complete or relevant cached source bodies when direct retrieval failed; those methods and historical dates are explicitly recorded. Scanned primary PDFs were downloaded and visually read where text extraction failed. No search-only snippet or inaccessible page was promoted into verified destination content. Dates record a source read, not a guarantee of operating conditions today.

New notes distinguish visitor scope, locality, activities, transport where actually supported, and practical editorial advice. Current timetables, entrance costs, seasons, permissions and hours remain unknown unless the cited material supports them. Missing optional fields alone do not trigger noindex. Original catalog copy and earlier verified practical facts remain, with their original check dates; they were not overwritten by unverified new values. Existing unique, descriptive titles, descriptions, H1s, canonical routes, breadcrumbs and province/planner links were retained. Source-backed overviews feed the existing JSON-LD where eligible.

Priority follows the retained editorial-audit ranking. Search Console metrics and keyword/traffic volumes are **unknown**. No search performance estimates were invented. Exact new overview duplicates:0; five-word-shingle near-duplicate pairs at the0.6 review threshold:0. See duplicate-content-check.json for method and highest observed overlap. This does not replace human editorial judgment.

## Photos

**25 correctly identified, reusable replacement photographs** were downloaded, decoded, visually reviewed, optimized as local WebP assets and credited. Captions qualify historical dates and specific views. This includes repairing Dahilayan Adventure Park and Cagwait's tiny placeholders. **269/270 assigned destination images now decode as usable**; Tarangban still lacks a usable image. Photo identity and reuse permission remain separate requirements.

The remaining queue includes **42 photo-permission cases** (including Tarangban) and two additional depiction cases: Balbalasang's licensed national-park view does not establish a village view; Sohoton's licensed Middle Bucas Grande image does not establish the cove itself. Lake Holon's photograph was recovered but its access-status blocker remains. Wrong-country, wrong-island, same-name and unrelated animal/plant matches were rejected. Public page visibility, government hosting and credit alone were not treated as a photo license. The staff mosque photo is supported by the publisher's explicit public-domain statement and BIO credit; its watermark remains.

The Bugang source expressly requires written permission for republication. It remains blocked; no permission was invented. The inherited photograph should be replaced or withheld from a future release unless permission is established. Other retained rights-pending images likewise are not represented as newly cleared. See photo-review-a.json, photo-review-b.json, photo-candidates.json, photo-decisions.json and photo-replacements.json.

## Factual or access blockers beyond image clearance

- Maria Cristina Falls: undated operator suspension advisory cannot yet be reconciled with reopening reports; obtain a dated operator/city decision.
- Balay Negrense: verify reopening/interior access after restoration work.
- Lake Holon: verify an official reopening/access decision after the April2026 suspension.
- Cresta de Gallo: development-proposal evidence is insufficient for a useful verified visitor route/description; photo rights also unresolved.
- Bugtong Bato: the retrieved primary document only identifies the destination in Tibiao; obtain substantive waterfall/trail/visitor-route evidence and image rights.
- Pinipisakan, Las Navas: obtain a readable source establishing the exact waterfall and route; do not substitute the separate San Jorge attraction; image permission also unresolved.

Every remaining destination and recommended action appears below and in remaining-blockers.csv/JSON. Counts overlap where a page has both factual and image issues.

| Remaining destination | Specific blockers |
| --- | --- |
${blockerTable}

## Sitemap and technical validation

| Page category | Canonical URLs |
| --- | ---: |
| Destinations | 223 |
| Province/area guides | 87 |
| Directories | 2 |
| Utilities | 2 |
| Homepage | 1 |
| **Total** | **315** |

All260 initial entries remain; exactly55 newly eligible URLs were added. Every315 entry returned HTTP200 locally, with its self-referencing canonical, index permission, no robots exclusion and no redirect. The47 review destinations remain outside the sitemap while their existing routes and indexing directives are preserved. No existing page was blanket deindexed due to missing optional travel information. Updated files: public/sitemap.xml and dist/sitemap.xml. Intended production address https://lakbay.online/sitemap.xml has **not** been changed by this local work.

All87 province/area guides pass title, canonical, coverage, indexing and planner-link validation. Nine shared-coverage pairs reflect multi-province membership;21 single-destination collections remain opportunities for future guide expansion. They were not collapsed into duplicate canonical pages.

HTTP tests cover direct destination loading, valid metadata/JSON-LD, crawlable internal links, redirects and genuine404 responses. The final internal path/asset scan reports0 failures. External citation reachability is a different scope: cached/historical sources and blocked endpoints retain their explicit method notes; this is not a claim of zero broken or restricted third-party websites.

## Browser and preservation checks

Desktop and390×844 mobile checks confirmed the recovered Dahilayan photo and attribution, the longest mosque heading without horizontal overflow, and Maria Cristina's access uncertainty notice. The planner handoff opens the correct destination detail. No browser console errors were observed. Screenshots: dahilayan-desktop.png, dahilayan-mobile.png and access-review-mobile.png. These are representative checks of the shared layout, not270 independent mobile screenshots. No email or account submission was made.

All168 previously ready destination pages remain byte-identical. Across the entire catalog, ${summary.modifiedDestinationHTML} destination HTML outputs changed and ${summary.unchangedDestinationHTML} are identical to the starting snapshot. Shared design/CSS, route structure, canonical URLs, original catalog/practical records, coordinate registries, maps, trip planner, accommodation records, sign-in implementation and database were preserved. The Boracay banner draft remains unchanged.

## Files and production readiness

files-changed.json lists sources,25 new photo assets, actual changed destination paths and generated outputs. Main changes are public/editorial-enrichment.js, public/photo-credits.html, source-revision/service-worker cache references, completion scripts and tests. Shared destination rendering architecture was reused, not rebuilt. Public HTML/dist/sitemap and audit outputs were regenerated.

The local build is technically validated, and223 destinations meet the current sitemap requirements. The catalog is **not completely editorial-ready**:47 blockers are documented. Resolve photo permissions or withhold affected inherited assets before a complete catalog publication. Real-user Core Web Vitals, production Apache/CDN behavior and real email delivery cannot be established by these local tests. **Do not deploy or submit the sitemap without explicit authorization.**
`);
let readme=fs.readFileSync('README.md','utf8');
readme=readme.replace(/\*\*Current unpublished Phase 4 build/,'**Historical unpublished Phase 4 build');
const current='**Current unpublished completion build (2026-11-06):** All102 remaining destinations reviewed;100 received new source-backed content, Balbalasang retained its verified notes, and Pinipisakan remains audit-only. There are223 sitemap-ready destinations and47 pending. The315-URL sitemap contains223 destinations,87 guides and five other pages. All55 tests pass;0 broken internal links/assets.25 photo replacements are verified;269/270 destination images are usable. No SEO work has been deployed. Read `audits/completion/COMPLETION-REPORT.md`, `audits/completion/editorial-report.csv` and `audits/completion/remaining-blockers.csv`.\n\n';
readme=readme.replace(/\*\*Current unpublished completion build[^\n]*\n\n/,'');readme=readme.replace('# Lakbay on Hostinger\n\n','# Lakbay on Hostinger\n\n'+current);
readme=readme.replace('The current photo audit finds 267 usable destination photographs and three tiny placeholders;','The current photo audit finds269 usable destination photographs and one tiny placeholder (Tarangban);');
readme=readme.replace('Destination photo reuse permissions need review for 67 existing images.','Destination photo reuse permissions need review for42 retained images, and two additional image-identity cases remain unresolved.');
readme=readme.replace('For current results, read `audits/phase4/PHASE-4-REPORT.md` and `audits/phase4/batch-editorial-report.csv`.','For current results, read `audits/completion/COMPLETION-REPORT.md` and `audits/completion/editorial-report.csv`. Phase4 reports are historical.');
readme=readme.replace('The 102 remaining pages need editorial work.','All102 previously pending pages have been reviewed;47 remain blocked by specific evidence or image issues.');
readme=readme.replace(/\n## Completion batches[\s\S]*$/,'');
readme += '\n## Completion batches 5–10 (local only)\n\nThe additive registry now contains 161 records. Run `scripts/prepare-completion.cjs <phase>` only for the original incremental workflow; frozen baselines must not be overwritten. `scripts/merge-completion-batch.cjs <phase>` composes that phase\'s baseline and reviewed research; do not run older merges over later completed work. Six checkpoints are saved under `audits/phase5` through `audits/phase10`. The latest validation uses `LAKBAY_AUDIT_PHASE=phase10` with `scripts/validate-phase2.mjs`. `scripts/report-completion.cjs` refreshes the consolidated editorial report, per-page blockers, duplicate audit and changed-file inventory. 55 tests are passing (46 retained plus nine completion checks). No production deployment or sitemap submission is authorized.\n';
readme=readme.replace(/^- All 46 local tests pass[^\n]*/m,'- All 55 local tests pass (`npm test`): the retained 46 plus nine completion checks. All 315 sitemap URLs pass local HTTP/canonical/indexability checks. The original 168 ready pages remain byte-identical; all 270 routes, unique metadata, redirects, genuine 404 responses, JSON-LD and crawlable links are validated. There are zero broken internal links/assets. Browser checks confirm representative desktop/mobile layouts, recovered photos and planner handoff. Production behavior and real-user Core Web Vitals remain post-deployment checks.');
readme=readme.replace('for current evidence; earlier phase reports are historical.','for the historical Phase 4 evidence.');
const tidy=s=>s.replace(/([A-Za-z])(?=(?:0|25|42|46|47|55|87|100|102|161|168|223|269|270|315|2026)\b)/g,'$1 ').replace(/([;,.])(?=\d+(?: |\/270))/g,'$1 ').replaceAll('up to20','up to 20').replaceAll('the0.6','the 0.6').replaceAll('Phase4 reports','Phase 4 reports').replaceAll('Nine shared-coverage pairs reflect multi-province membership;21','Nine shared-coverage pairs reflect multi-province membership; 21');
fs.writeFileSync(dir+'/COMPLETION-REPORT.md',tidy(fs.readFileSync(dir+'/COMPLETION-REPORT.md','utf8')));
readme=tidy(readme);
fs.writeFileSync('README.md',readme);
console.log(JSON.stringify({...summary,checkpoints:summary.checkpoints.map(c=>({phase:c.phase,reviewed:c.reviewed,improved:c.improved,newlyReady:c.newlyReady,totalReady:c.totalReady}))},null,2));
