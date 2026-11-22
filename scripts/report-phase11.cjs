const fs=require('node:fs'),crypto=require('node:crypto');
const dir='audits/phase11',read=p=>JSON.parse(fs.readFileSync(p)),write=(p,d)=>fs.writeFileSync(p,JSON.stringify(d,null,2)+'\n');
const baseline=read(dir+'/baseline.json'),batch=read(dir+'/enrichment.json'),manifest=read('audits/destination-seo-manifest.json'),sitemap=read(dir+'/sitemap-after-validation.json'),production=read(dir+'/production-validation.json'),links=read('audits/seo-internal-links.json');
const audits=['a','b','c'].flatMap(g=>read(dir+'/research-'+g+'.json'));
const rows=baseline.selected.map(r=>{const now=manifest.rows.find(n=>n.id===r.id),e=batch.records[r.id],a=audits.find(a=>a.id===r.id),old=baseline.catalog.find(d=>d.id===r.id);return {id:r.id,name:r.name,url:'https://lakbay.online'+now.path,province:old.province,priorBlockers:r.issues,status:now.status,blockers:now.issues,indexable:now.indexable,indexingHold:e.indexingHold||null,changes:batch.changes.filter(c=>c.id===r.id),checks:a.checks,researchRemainingBlockers:a.remainingBlockers,verificationGaps:e.verificationGaps,sourceStatus:e.status,recommendedAction:now.status==='ready'?'Retain the verified photo, accurate viewpoint caption and existing sourced notes.':a.recommendedAction||'Resolve the exact recorded blocker with primary evidence or documented photo permission.'};});
const pending=rows.filter(r=>r.status!=='ready'),improved=[...new Set(batch.changes.filter(c=>['source-backed-content','verified-licensed-photo'].includes(c.kind)).map(c=>c.id))],holds=rows.filter(r=>r.indexingHold);
const priorApproved=baseline.manifest.rows.filter(r=>r.status==='ready');
const changed=baseline.pages.filter(r=>crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+r.id+'/index.html')).digest('hex')!==r.hash).map(r=>r.id);
const tests=fs.readFileSync(dir+'/test-run.txt','utf8'),passed=Number(tests.match(/(?:# |ℹ )pass (\d+)/)?.[1]),failed=Number(tests.match(/(?:# |ℹ )fail (\d+)/)?.[1]);
if(!passed||failed||links.broken.length||sitemap.failed.length||audits.length!==47||priorApproved.some(r=>changed.includes(r.id)||manifest.rows.find(n=>n.id===r.id).status!=='ready'))throw Error('Phase11 report reconciliation failed');
const liveReviewURLs=production.rows.filter(r=>r.inSitemap&&baseline.selected.some(b=>r.url==='https://lakbay.online/destinations/'+b.id+'/')).map(r=>r.url);
const summary={date:'2026-11-06',scope:'Local changes, read-only production validation; no deployment',totalDestinations:270,blockedDestinationsIndividuallyAudited:47,newlyImprovedPages:improved.length,improvedIDs:improved,newlyReady:manifest.readyForIndexing-baseline.manifest.readyForIndexing,ready:manifest.readyForIndexing,blocked:manifest.editorialReview,previouslyApprovedPreserved:priorApproved.length,changedDestinationHTML:changed.length,changedIDs:changed,explicitCoreIndexingHolds:holds.length,holdIDs:holds.map(r=>r.id),photoPermissionCases:pending.filter(r=>r.blockers.some(i=>i.includes('reuse permission'))).length,missingUsablePhoto:['tarangban-falls'],localSitemap:{total:sitemap.total,categories:sitemap.categories,failures:sitemap.failed.length,location:'dist/sitemap.xml',lastmodPolicy:'Optional lastmod omitted; no build dates or unverified publication dates invented'},tests:{passed,failed,retained:55,added:8},brokenLocalInternalLinksOrAssets:links.broken.length,
 production:{robotsStatus:production.robots.status,sitemapStatus:production.sitemap.status,sitemapURLs:production.sitemap.total,categories:production.sitemap.categories,URLsPassing:production.rows.filter(r=>r.inSitemap&&!r.error&&!r.issues.length).length,URLsFailing:production.sitemapErrors.length,errors:production.sitemapErrors.map(r=>({url:r.url,status:r.status,issues:r.issues})),destinationHTTP200:production.rows.filter(r=>r.category==='destination'&&r.status===200).length,destinationCanonicalOrMetadataErrors:production.destinationErrors.length,duplicateTitles:production.duplicateTitles.length,duplicateDescriptions:production.duplicateDescriptions.length,duplicateCanonicals:production.duplicateCanonicals.length,blockedReviewURLsStillListed:liveReviewURLs.length,sourceCheckedNotesPresent:production.rows.filter(r=>r.category==='destination'&&r.hasCheckedNotes).length,lastmod:production.sitemap.lastmodValues,lastmodProvenance:'Not independently established; existing live values were only read'},
 browser:{hero:'Garin Farm documented view-from-site photo loads with CC BY-SA credit and qualified caption',mobile:'390×844, no horizontal overflow on sampled pages',hold:'Lake Holon browser metadata is noindex,follow and June report is visible',screenshots:['garin-desktop.png','lake-holon-mobile.png']},
 schemaValidation:'All270 local graphs parsed and checked for supported entity types, unique graph IDs, canonical/entity references, PostalAddress, BreadcrumbList positions/URLs and bounded sourced geo; no invented reviews or offers. Live270 graphs parse without recorded JSON errors. Not a Rich Results or indexing guarantee.',
 googleIndexingOrRanking:'Unknown; no actual Search Console performance or URL Inspection data available. HTTP200 and sitemaps do not prove indexing.',
 deployment:'Not authorized; production unchanged. Local release and full catalog require editorial/media review; explicit core holds and corrected sitemap remain pending publication.',
 outstandingActions:['Review the prepared release and explicitly authorize production deployment before any upload or publishing.','Resolve or withhold inherited rights-pending media before a complete catalog release; keep unresolved required-evidence pages out of sitemap.','After authorized deployment, re-run live canonical/robots/sitemap/404 checks, confirm the accommodation-directory canonical and verify all core noindex holds are publicly served.','Verify lakbay.online ownership in Search Console and inspect actual page indexing data. Submit the corrected sitemap only after the live release passes validation; request recrawling as appropriate.']};
write(dir+'/summary.json',summary);write(dir+'/editorial-audit.json',{audited:47,rows});write(dir+'/remaining-blockers.json',{count:pending.length,rows:pending});
const cols=['id','name','url','province','priorBlockers','status','blockers','indexable','indexingHold','changes','checks','verificationGaps','recommendedAction'];
const cell=v=>'"'+(typeof v==='object'?JSON.stringify(v):String(v??'')).replaceAll('"','""')+'"';
const csv=rs=>'\uFEFF'+cols.join(',')+'\r\n'+rs.map(r=>cols.map(c=>cell(r[c])).join(',')).join('\r\n')+'\r\n';fs.writeFileSync(dir+'/editorial-audit.csv',csv(rows));fs.writeFileSync(dir+'/remaining-blockers.csv',csv(pending));
write(dir+'/files-changed.json',{sourceFiles:['lib/destination-seo.cjs','lib/editorial-test-history.cjs','public/editorial-enrichment.js','public/photo-credits.html','public/index.html','public/map.html','public/accommodation-directory.html','public/admin.html','public/sw.js','scripts/phase11-indexing-holds.cjs','scripts/audit-phase11-production.cjs','scripts/integrate-phase11.cjs','scripts/report-phase11.cjs','tests/destination-seo.test.mjs','tests/phase3-editorial.test.mjs','tests/phase4-editorial.test.mjs','tests/completion-editorial.test.mjs','tests/phase11-seo.test.mjs','README.md'],newPhoto:['public/images/phase11/garin-farm-san-joaquin.webp'],destinationHTML:changed.map(id=>'public/destinations/'+id+'/index.html'),generated:['public/sitemap.xml','public/destinations/index.html','public/provinces/**/index.html','dist/**','audits/phase11/**','audits/destination-seo-current-audit.json','audits/destination-seo-manifest.json','audits/destination-editorial-review.csv','audits/seo-internal-links.json','audits/seo-http-tests.json'],preserved:['All223 approved destination HTML outputs byte-identically','All270 destination routes, titles and meta descriptions','Previous research/baselines and completed checkpoint reports','Website design/CSS','Original destination and practical-data catalogs','Maps, coordinates, planner and authentication implementations','Accommodation records and images','Production files, database, DNS and account settings']});
fs.writeFileSync(dir+'/PHASE-11-REPORT.md',`# Lakbay Phase 11 — remaining-blocker and production SEO audit

Date: 2026-11-06. **No production deployment, publishing, sitemap submission or account changes.** The last verified local result was223 ready /47 blocked; it was not the live site's release state.

## Results

| Measure | Actual result |
| --- | ---: |
| Total destination records/routes | 270 |
| Blocked destinations individually audited | 47 |
| Pages newly improved with content or a verified photo | 4 |
| Newly sitemap-ready | 1 |
| Total sitemap-ready | 224 |
| Still blocked | 46 |
| Previously approved pages preserved byte-identically | 223 |
| Explicit required-evidence indexing holds | 6 |
| Local automated tests passed / failed | ${passed} / ${failed} |
| Broken local internal links/assets | 0 |

All47 were checked individually against the actual prior blocker, with source/rights checks and recommended actions in editorial-audit.csv/JSON. No progress was reset. Existing URLs, titles, descriptions, H1s, design, maps, coordinates, accommodation data and planner functionality remain. Nine destination HTML files changed: four substantive improvements plus core-indexing changes, with overlap for Lake Holon. All223 formerly approved destination outputs are byte-identical.

## Improvements and decisions

- **Garin Farm:** source and visual evidence establish an authentic view **from** the farm toward San Joaquin's town center/coast. A.C.T. Alejandre's Commons file is CC BY-SA4.0. Its exact viewpoint caption, author, license and resizing/cropping disclosure are retained; it is not labelled as a photo of farm or pilgrimage facilities. This passes the existing content, usable-photo, rights and canonical gates, adding one sitemap entry.
- **Pinipisakan, Las Navas:** the exact-location2015 article was actually readable and read this time. New notes identify the historical river/falls approach and distinguish San Jorge. Old fares, journey times and water-entry permission are not promoted as current. Core content is improved; photo reuse permission remains unresolved, so it stays outside the sitemap.
- **Bugtong Bato:** VERA Files'2020 field reporting provides substantive Tuno/Tibiao landscape, approach and guiding context. The previous thin-source barrier is resolved with clearly dated attribution. Current access remains qualified; photo permission still blocks sitemap readiness.
- **Lake Holon:** the later June9,2026 GMA report describes a post-earthquake closure until further notice, as reported by the news outlet. The original DENR notice was not independently retrieved, and no subsequent official reopening was verified. Earlier government evidence remains recorded. The page is more accurate but remains blocked.

The research rejected same-name locations, incorrect captions, animal photographs, unverified license snippets, restrictive NC/ND grants, and all-rights-reserved images. No synthetic photographs or fabricated transport/price/schedule/location data were created. Existing accurate content was not replaced merely to produce a new article. Bounded research cannot substitute for an actual owner's missing permission.

## Indexing directives

An inherited rule previously kept legacy pages indexable even when required core evidence failed. Explicit, dated indexing holds now apply to **${holds.map(r=>r.name).join('; ')}**. Their local HTML emits noindex,follow while retaining the URL and visitor information. The readiness gate is unchanged and cannot be bypassed by a photo or longer prose. Robots.txt allows bots to fetch those pages and see the directive.

Missing optional fees, hours, seasons or public timetables do not create a hold. The other40 review pages with sufficient core content retain their existing indexing directives, remain outside the sitemap, and still require media permission/quality review. We do not claim any page has actually been indexed or removed from Google's index: that requires real Search Console/URL Inspection evidence, and production has not received these local directives.

## Exact remaining blockers

There are41 reuse-permission cases, two depiction cases and four remaining factual/access cases; categories overlap for Cresta de Gallo. Tarangban also still lacks a usable photograph. The two newly source-enriched falls still require photographic permission.

| Destination | Blocking reason | Explicit core hold |
| --- | --- | --- |
${pending.map(r=>`| ${r.name} | ${r.blockers.join(' ').replaceAll('|','/')} | ${r.indexingHold?'Yes':'No'} |`).join('\n')}

## Local sitemap and schema

**316 canonical URLs:224 destination pages,87 province/area guides, two directories, two utilities and one homepage.** All315 previous entries remain; only Garin Farm was added. Every entry passed local HTTP200, canonical equality, indexability, robots permission and no-redirect validation. There are no duplicate sitemap URLs. The46 blocked pages are excluded.

The optional lastmod element remains omitted locally. We did not invent publication dates or stamp all pages with a build date. Production's existing275 dates all say2026-11-05; this audit captures those values but does not establish their change provenance or alter them.

All270 local JSON-LD graphs pass parsing, supported entity-type and identity checks, linked WebPage/place/breadcrumb references, PostalAddress country, ordered breadcrumb URLs, and finite bounded sourced geometry. No fabricated ratings, reviews or offers were added. Tests use the existing schema.org TouristAttraction/TouristDestination, PostalAddress, ImageObject and BreadcrumbList architecture. This is an automated structural check, not a promise of Google's rich-result eligibility or indexing.

## Production validation — real observed state

The public production audit fetched robots.txt, sitemap.xml and all275 listed URLs without changing remote state. Evidence: production-validation.json, production-sitemap.xml and production-robots.txt.

- Robots.txt:HTTP200, expected sitemap declared, no blanket destination crawl block.
- Sitemap.xml:HTTP200, **275 unique URLs**:270 destinations, two directories, two other pages and homepage. No individual province guides are listed in this older sitemap.
- All270 destination URLs return200, use their self-canonical URL, carry unique titles/descriptions and oneH1, and have parseable JSON-LD. No destination technical failures were recorded by that public-page check.
- **One live sitemap URL fails:** https://lakbay.online/accommodation-directory returns404 and has no valid canonical. The prepared sitemap instead uses /accommodation-directory.html, which passes local checks. The live issue is still outstanding because no deployment was authorized.
- All47 initially blocked destinations are still listed in production's old sitemap, and all270 live destination pages allow indexing. None contains the local source-checked planning section. These are not the reviewed local release. Publishing the corrected sitemap and explicit core holds requires authorization.
- Therefore production URL results are **274 passed /1 failed** for the275 sitemap entries. This does not contradict the local63-test pass: local regression tests pass while the read-only production audit deliberately records the outstanding live defect.

## Tests, browser checks and limits

All55 existing tests plus eight new tests pass: **63 passed,0 failed**. Coverage includes all223 approved pages' byte hashes, all270 canonical/H1/metadata and JSON-LD structures, exact47 audit coverage, genuine local404s, indexing-hold behavior, optional-field handling, new photo identity/credit consistency, crawlable links, image decoding, sitemap membership and retention of historical batch evidence. The final internal-link/asset scan reports0 broken paths.

Desktop preview confirmed the new Garin photo and credit. Mobile390×844 checks found no horizontal overflow and confirmed the photo loads. Lake Holon's June report is visible and its actual browser metadata is noindex,follow. Screenshots: garin-desktop.png and lake-holon-mobile.png. Prior features remain covered by the retained regression suite; no real account/email submission or database change occurred. Production asset crawling beyond the listed page URLs, real-user Core Web Vitals, external citation availability and live Google indexing are distinct scopes and are not falsely represented as fully passed.

## Files and outstanding actions

See files-changed.json for the exact source inventory and nine changed destination paths. Principal files: lib/destination-seo.cjs (explicit hold), lib/editorial-test-history.cjs (frozen historical HTML assertions), public/editorial-enrichment.js, photo credits/newGarinWebP, service-worker/revision references, Phase11 audit/integration/report scripts and tests. No redesign or route rebuild.

1. Review the local release and explicitly authorize deployment before any production upload or publishing.
2. Resolve permissions or withhold inherited rights-pending media before a complete catalog release; retain all unresolved required-evidence exclusions. Do not force the remaining46 into the sitemap.
3. After authorized publication, repeat live sitemap/robots/canonical/404 checks and confirm the core noindex directives are publicly served. Check production Apache/CDN behavior and real-user performance.
4. Verify the property in Search Console, inspect actual indexing data, and submit the corrected sitemap only when the live release validates. Request recrawls as appropriate; no Search Console action has been taken here.

**Indexing and ranking are unknown.** Public HTTP200, canonical tags, schema and sitemap inclusion establish technical readiness, not actual Google indexing or traffic.
`.replace(/([A-Za-z])(?=(?:0|1|40|41|46|47|55|63|87|223|224|270|274|275|315|316|2020|2025|2026)\b)/g,'$1 ').replace(/([;,:])(?=\d)/g,'$1 ').replaceAll('CC BY-SA4.0','CC BY-SA 4.0').replaceAll('June9','June 9').replaceAll('oneH1','one H1').replaceAll('Mobile390','Mobile 390').replaceAll('newGarinWebP','new Garin WebP'));
let md=fs.readFileSync('README.md','utf8');md=md.replace(/\*\*Current unpublished completion build/,'**Historical unpublished completion build');md=md.replace(/\*\*Current unpublished Phase 11 build[^\n]*\n\n/,'');
const top='**Current unpublished Phase 11 build (2026-11-06):** 270 destinations; all 47 previous blockers re-audited. Four pages improved; one newly ready, giving 224 ready and 46 blocked. All 223 previously approved outputs remain byte-identical. Local sitemap: 316 URLs (224 destinations, 87 guides, five other). All 63 tests pass; zero broken local internal links/assets. Six explicit required-evidence noindex holds are prepared. Read-only production audit: 275 sitemap URLs, one live 404 at `/accommodation-directory`; production is still the older release and has not been changed. Search Console indexing/ranking are unknown. See `audits/phase11/PHASE-11-REPORT.md`, `audits/phase11/remaining-blockers.csv` and `audits/phase11/files-changed.json`.\n\n';
md=md.replace('# Lakbay on Hostinger\n\n','# Lakbay on Hostinger\n\n'+top);md=md.replace('For current results, read `audits/completion/COMPLETION-REPORT.md` and `audits/completion/editorial-report.csv`.','For current results, read `audits/phase11/PHASE-11-REPORT.md` and `audits/phase11/editorial-audit.csv`. Completion reports remain historical.');
md=md.replace(/\n## Phase 11 review and live audit[\s\S]*$/,'');
md+='\n## Phase 11 review and live audit\n\nDo not rerun older merge/report scripts over the current release. `scripts/audit-phase11-production.cjs` performs read-only live checks and records actual failures. `scripts/integrate-phase11.cjs` applies the frozen 47-record research decisions, preserving the approved 223 outputs. After a build, set `LAKBAY_AUDIT_PHASE=phase11` and run `scripts/validate-phase2.mjs`; run the full tests before `scripts/report-phase11.cjs`. No production deployment or Search Console submission is authorized. The optional lastmod remains absent rather than advertising a build date as a substantive content update.\n';
md=md.replace(/^- All 55 local tests pass[^\n]*/m,'- All 63 local tests pass (`npm test`): the prior 55 plus eight Phase 11 checks. All 316 local sitemap URLs pass HTTP/canonical/indexability checks. The 223 previously approved pages remain byte-identical; all 270 routes, unique metadata, redirects, genuine 404 responses, JSON-LD and crawlable links are validated. Local internal link/asset failures: zero. Read-only production validation separately found one live sitemap 404, pending an authorized release.');
fs.writeFileSync('README.md',md);
console.log(JSON.stringify(summary,null,2));
