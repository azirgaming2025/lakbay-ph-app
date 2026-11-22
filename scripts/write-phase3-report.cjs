const fs=require('node:fs'),crypto=require('node:crypto');
const dir='audits/phase3',baseline=JSON.parse(fs.readFileSync(dir+'/baseline.json')),batch=JSON.parse(fs.readFileSync(dir+'/enrichment.json')),manifest=JSON.parse(fs.readFileSync('audits/destination-seo-manifest.json')),sitemap=JSON.parse(fs.readFileSync(dir+'/sitemap-after-validation.json')),internal=JSON.parse(fs.readFileSync('audits/seo-internal-links.json'));
const rows=Object.values(batch.records),previousQueue=JSON.parse(fs.readFileSync('audits/phase2/editorial-audit.json')).rows;
const details=baseline.selected.map((selected,i)=>{const e=batch.records[selected.id],result=manifest.rows.find(r=>r.id===selected.id);return {batchRank:i+1,previousRank:selected.priorRank,id:e.id,name:selected.name,url:'https://lakbay.online'+result.path,province:selected.province,municipality:e.municipality||baseline.catalog.find(d=>d.id===e.id).municipality||null,administrativeRegion:e.adminRegion||baseline.catalog.find(d=>d.id===e.id).adminRegion||null,priorityScore:selected.priorityScore,sourceStatus:'Primary sources read; live operating availability is not guaranteed',sourceCount:e.sources.length,sourceURLs:e.sources.map(s=>s.url),verificationDates:[...new Set(e.sources.map(s=>s.checkedDate))],status:result.status,indexingApproval:e.approvedForIndexing,blockingIssues:e.blockingIssues,remainingFacts:e.verificationGaps,sourceResearchLimits:e.researchLimitations||[],sourceReplacement:e.sourceReplacement||null,photoStatus:e.contextualImage?'Regional context only; village depiction unverified':e.id==='capul-lighthouse'?'Public-domain archival image, explicitly labelled':'Existing licensed destination photograph; descriptive alt text added',transportStatus:e.transport?'Limited source-backed access/planning notes; confirm current services':'Not newly verified; existing editorial guidance retained',metadataAction:'Existing unique title, description and canonical retained'};});
const pending=previousQueue.filter(r=>manifest.rows.find(p=>p.id===r.id)?.status==='editorial-review').map(r=>({...r,currentIssues:manifest.rows.find(p=>p.id===r.id).issues,currentStatus:'editorial-review'}));
const issues={};for(const r of manifest.rows)for(const issue of r.issues)issues[issue]=(issues[issue]||0)+1;
const summary={generated:new Date().toISOString(),userDate:'2026-11-06',phase:3,totalDestinations:270,pagesImproved:details.length,newlyReady:details.filter(r=>r.status==='ready').length,readyBefore:129,totalReady:manifest.readyForIndexing,reviewBefore:141,totalPending:manifest.editorialReview,batchBlocked:details.filter(r=>!r.indexingApproval).map(r=>({id:r.id,name:r.name,reasons:r.blockingIssues})),sitemapURLs:sitemap.total,sitemapByCategory:sitemap.categories,testsPassed:38,testsFailed:0,brokenInternalLinks:internal.broken.length,sitemapErrors:sitemap.failed.length,readPrimarySourceURLs:new Set(rows.flatMap(r=>r.sources.map(s=>s.url))).size,perPageSourceRecords:rows.reduce((n,r)=>n+r.sources.length,0),limitedVerifiedAccessNotes:rows.filter(r=>r.transport).length,publishedFeeSections:rows.filter(r=>r.fees).length,publishedHourSections:rows.filter(r=>r.hours).length,newSeasonClaims:rows.filter(r=>r.season).length,searchPerformance:'Unknown; no Search Console tool or local export available. Previous priority ranking retained.',remainingIssues:issues,productionDeployed:false,browserChecks:{bayombongGuide:true,mobile390NoOverflow:true,heroDecoded:true,balbalasangContextCaption:true,limits:'Earlier automated/browser checks cover existing features; no new account login/email or production-server checks were performed.'}};
fs.writeFileSync(dir+'/summary.json',JSON.stringify(summary,null,2));fs.writeFileSync(dir+'/batch-editorial-report.json',JSON.stringify({generated:summary.generated,rows:details},null,2));fs.writeFileSync(dir+'/remaining-review-queue.json',JSON.stringify({count:pending.length,rows:pending},null,2));
const columns=['batchRank','previousRank','id','name','url','province','municipality','administrativeRegion','priorityScore','sourceStatus','sourceURLs','verificationDates','status','blockingIssues','remainingFacts','photoStatus','transportStatus'];
fs.writeFileSync(dir+'/batch-editorial-report.csv',columns.join(',')+'\n'+details.map(r=>columns.map(k=>'"'+String(Array.isArray(r[k])?r[k].join('; '):r[k]??'').replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
const guides=JSON.parse(fs.readFileSync(dir+'/province-audit-after.json')).rows.filter(r=>r.destinations.some(id=>batch.records[id]));
const files=['public/editorial-enrichment.js','public/sw.js','public/index.html','public/map.html','public/accommodation-directory.html','public/admin.html','public/sitemap.xml','public/destinations/index.html','public/provinces/index.html','lib/editorial-content.cjs','lib/destination-seo.cjs','generate-search-pages.cjs','scripts/prepare-phase3.cjs','scripts/merge-phase3-research.cjs','scripts/integrate-phase3.cjs','scripts/clarify-phase3-images.cjs','scripts/update-phase2-tests-for-batches.cjs','scripts/validate-phase2.mjs','scripts/write-phase3-report.cjs','tests/destination-seo.test.mjs','tests/phase2-editorial.test.mjs','tests/phase3-editorial.test.mjs','README.md',...details.map(r=>'public/destinations/'+r.id+'/index.html'),...guides.map(g=>'public'+new URL(g.url).pathname+'index.html')];
fs.writeFileSync(dir+'/files-changed.json',JSON.stringify({sourceAndGeneratedFiles:[...new Set(files)].sort(),auditOutputs:'audits/phase3/*; refreshed current destination inventory, editorial CSV, manifest and HTTP/internal-link evidence in audits/',buildOutput:'dist/ mirrors the prepared local public tree',unchanged:'250 non-batch destination HTML files, original catalog text, all destination URLs/titles/meta descriptions/canonicals, design CSS, image binaries, accommodation assignments and Supabase data'},null,2));
const table=details.map(r=>'| '+r.batchRank+' | ['+r.name+']('+r.url+') | '+r.province+' | '+(r.indexingApproval?'Ready':'Review: image identity')+' |').join('\n');
const report=`# Lakbay Phase 3 — destination SEO batch

Completed locally on **2026-11-06**. Research source-read dates are 2026-11-05. **No production deployment, Git push, DNS change, database migration or search-engine sitemap submission was performed.** The existing Boracay homepage draft remains preserved.

## Actual results

| Measure | Result |
| --- | ---: |
| Destinations improved in this batch | ${summary.pagesImproved} |
| Newly approved for sitemap inclusion | ${summary.newlyReady} |
| Total destinations ready | 129 → **${summary.totalReady}** |
| Total destinations pending review | 141 → **${summary.totalPending}** |
| Pages in this batch blocked by unresolved evidence | **${summary.batchBlocked.length}** |
| Sitemap URLs | 221 → **${summary.sitemapURLs}** |
| Automated tests passed / failed | **38 / 0** |
| Broken internal paths/assets | **${internal.broken.length}** |
| Sitemap HTTP/canonical/indexability failures | **${sitemap.failed.length}** |

The 149-ready/121-pending target was **not forced**. Balbalasang Eco-Village has useful sourced content, but its existing photograph identifies the wider national park and cannot be verified as a depiction of the village. It stays in editorial review and outside the sitemap. Its regional image is clearly labelled; the image is omitted from destination Open Graph and structured-data image fields. Its existing page and legacy indexing directive are retained, as in the previous phase. No guessed or unrelated replacement photo was assigned.

## Selected destinations and priority

Search Console clicks, impressions, rankings and keyword volumes remain **unknown**. The next 20 are ranks 21–40 from the previous evidence-based queue, filtered to pages still needing review. The prior score uses existing homepage prominence, completeness, usable open-photo rights, existing highlights/stay links and known location issues; it is not a traffic forecast. Selection and the complete starting 141-record queue are frozen in baseline.json.

| Batch rank | Existing destination URL | Province/navigation group | Outcome |
| ---: | --- | --- | --- |
${table}

## Content, sourcing and implementation

Added 20 distinct planning-note records to the existing additive editorial registry, retaining the completed Phase 2 records. ${summary.readPrimarySourceURLs} unique primary-source URLs were read, recorded as ${summary.perPageSourceRecords} per-page source references with publisher, supported claims, verification method and source-read date. Sources include LGU tourism offices, NHCP, National Museum, DOT regional tourism, PSA, DILG, DENR/GIZ, a primary ecological study, a surfing association's venue record and directly relevant operators. Blocked, timed-out and snippet-only pages are documented as research limits, not described as verified evidence.

Each improved page adds a destination-specific overview, location/scope, activities, practical advice, source links and remaining-confirmation panel. Six records have limited source-backed access or transfer-planning notes; the other 14 do not acquire invented transport details. Operator-specific pickup directions are labelled accordingly and are not generalized into universal public routes. Current fares, departure times, crossing durations, permissions and same-day availability remain unverified wherever stated in the per-page report.

Casa Manila has published museum-specific admission and visiting hours; Baluarte de San Diego has its own published hours without borrowing Fort Santiago's price. The Basilica's published museum hours apply only to its museum, not church worship or the whole complex. This batch adds ${summary.publishedFeeSections} published fee section and ${summary.publishedHourSections} published-hour sections with source links and current-applicability caveats. No unsupported best-season claims were added. Missing seasons, fees and schedules remain explicit gaps and are not automatically treated as core indexing blockers.

Source references were made more relevant where justified, including NHCP sources for individual heritage structures and RDCII/National Museum references for Bayombong. The source replacement reason and old URL remain in the evidence; original catalog files are unchanged. Discover-dialog source labels follow the actual replacement publisher. Unverified practical-field references using the replaced URL now point to the appropriate new information source without becoming verified prices or opening rules.

Dahican's locality and administrative region were corroborated with PSA. Calaguas, Caramoan, Bucari and Zamboanga broad reference points are labelled approximate area references; the coordinates were not changed or promoted to exact entrances. No new coordinates were invented. Existing nearby/province/planner links are retained and remain crawlable. Applicable province collections link to the new approved planning notes.

Existing licensed images were retained and all 20 guide hero alt texts made descriptive. The Capul Lighthouse photograph is explicitly identified as archival. The Balbalasang regional landscape is qualified as context, rather than represented as a verified village photo. No image binaries, ownership or licenses were fabricated or replaced. Existing decoded-image checks still identify three unrelated one-pixel placeholders elsewhere in the catalog; they were not silently cleared.

The shared template, design CSS and route convention remain in use. All 270 destination titles, meta descriptions and self-referencing canonical URLs remain unchanged because they were already unique and valid. Headings, schema, responsive layout, breadcrumb navigation, accounts, accommodation assignments and planner links are preserved. The other **250 destination HTML files remain byte-identical** to the Phase 3 baseline, including every completed Phase 2 guide.

## Quality decision and remaining factual work

Phase 3 adds an explicit editorial approval gate. A long paragraph or a recorded URL cannot bypass a core blocking issue. Partially verified notes may still be displayed, with known limitations, while the page remains excluded from the sitemap. Existing pages are not newly noindexed merely because an optional field is missing.

Balbalasang requires a verified village-specific photo or evidence establishing the assigned image's relevance. Its current road/guide/booking arrangements also remain confirmation gaps. Other batch pages still disclose unresolved visitor details such as public transfers, current admission, interior access, worship schedules, trails, site closures, accessibility and weather-dependent activity permissions. Historical conservation rules and old route descriptions are explicitly distinguished from present-day permissions and live services.

Across the 122 pending pages, readiness issues overlap:

${Object.entries(issues).map(([issue,n])=>'- '+n+': '+issue).join('\n')}

The original 67 photo-reuse permission cases and three unusable photos remain unresolved outside this batch. Nine pages still reference URLs previously returning 404/410 (eight unique URLs); these are not reported as repaired by this phase. Recording a reference on every destination does not mean every catalog claim has now been independently verified.

Per-page facts, status, source URLs, dates, photo assessment, blocking issues and missing visitor details: batch-editorial-report.csv and batch-editorial-report.json. Full raw and curated research: research-a.json, research-b.json, research-c.json, dahican-location-sources.json and enrichment.json. The ranked remaining 122-record queue is remaining-review-queue.json.

## Sitemap reconciliation

| Category | Original Phase 3 | Prepared now |
| --- | ---: | ---: |
| Destination guides | 129 | **${sitemap.categories.destination}** |
| Province/area guides | 87 | **${sitemap.categories['province-or-area-guide']}** |
| Other URLs: homepage, 2 directories, 2 utility pages | 5 | **5** |
| **Total** | **221** | **${sitemap.total}** |

All 221 starting URLs remain. Exactly 19 approved destination URLs were added. Every current sitemap entry returned local HTTP 200, matched its canonical, had no redirect, and was allowed by robots/indexability directives. No duplicate sitemap URLs were found. The blocked village URL was not added.

Prepared sitemap files: public/sitemap.xml and dist/sitemap.xml. Intended live URL remains https://lakbay.online/sitemap.xml after an authorized deployment. The production sitemap has not been replaced. Local validation does not establish Google indexing, search traffic, live Hostinger Apache behavior or current third-party operating conditions.

## Tests, browser checks and changed files

node --test tests/*.test.mjs: **38 passed, zero failed**. The original 29 checks remain, with historical Phase 2 assertions made aware of the separately tested later batch; nine new checks cover selection, source provenance, 20 distinct notes/alt texts, preservation of all other destination HTML, the image-identity blocker, exact approved-only sitemap additions, attraction-specific prices/hours, broad-area versus entrance references, archive labelling and source-replacement provenance. Historical baselines and prior approved pages remain checked rather than being overwritten or dropped from the tests.

The shared local HTTP validator checked the full 240-entry sitemap and all 87 province/area guides; no title/canonical/member-link/indexability errors were found. Existing nine multi-province overlap pairs and 21 single-destination collections remain documented. Internal links/assets are checked across the generated HTML, with zero broken targets. Duplicate destination metadata and introductions were not introduced; the 20 new overviews are distinct. Existing repeated transport/tip text outside this batch is not automatically rewritten or used to merge different attractions.

Browser inspection confirmed the Bayombong source-backed section, hero image, 390px mobile readability without horizontal overflow, and the Balbalasang context-image qualification. Existing feature regression tests pass. No new production login/email delivery, real-user performance or production deployment test was performed. Proof: bayombong-mobile-preview.png and bayombong-planning-preview.png. Full test output: test-run.txt. HTTP evidence: sitemap-before-validation.json and sitemap-after-validation.json.

Main changed files: public/editorial-enrichment.js; lib/editorial-content.cjs; lib/destination-seo.cjs; generate-search-pages.cjs; the four root HTML editorial-script revisions; public/sw.js; sitemap.xml; generated batch guides and relevant province/directory output; Phase 3 scripts and tests; shared validator; historical-test adaptations; README.md. The complete path list is files-changed.json. dist contains the prepared static build. Original data.js, destinations-catalog.js, practical-data.js, photo registries/binaries, CSS design and Supabase records remain intact.

Publication remains on hold until you authorize it.
`;
fs.writeFileSync(dir+'/PHASE-3-REPORT.md',report);console.log(JSON.stringify(summary));
