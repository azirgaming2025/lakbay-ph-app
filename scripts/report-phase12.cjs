const fs=require('node:fs'),crypto=require('node:crypto');const dir='audits/phase12',read=p=>JSON.parse(fs.readFileSync(p)),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const a=read(dir+'/detailed-audit.json'),b=read(dir+'/baseline.json'),m=read('audits/destination-seo-manifest.json'),p=read(dir+'/production-validation.json'),refs=read(dir+'/production-references.json'),s=read(dir+'/sitemap-after-validation.json'),links=read('audits/seo-internal-links.json'),rendered=read(dir+'/production-rendered.json');
const testText=fs.readFileSync(dir+'/test-run.txt','utf8'),passed=Number(testText.match(/(?:# |ℹ )pass (\d+)/)?.[1]),failed=Number(testText.match(/(?:# |ℹ )fail (\d+)/)?.[1]);
const changed=b.pages.filter(r=>crypto.createHash('sha256').update(fs.readFileSync('public/destinations/'+r.id+'/index.html')).digest('hex')!==r.hash);
if(a.rows.length!==46||a.groups.reduce((n,g)=>n+g.count,0)!==46||changed.length||failed||!passed||s.failed.length||links.broken.length)throw Error('Phase12 results do not reconcile');
const liveBlocked=a.rows.filter(r=>p.rows.some(l=>l.url===r.url&&l.inSitemap)).length;
const summary={date:'2026-11-06',timezone:'America/Los_Angeles',timestampNote:'Evidence uses UTC timestamps; production reads on 2026-11-07 UTC occurred on 2026-11-06 Pacific time.',scope:'Detailed blocker audit, automated validations, read-only production checks; no website deployment',totalDestinations:270,blockedDestinationsAudited:46,ready:m.readyForIndexing,blocked:m.editorialReview,newlyReady:0,newDestinationContentChanges:0,verifiedAutomaticClearances:0,manualEvidenceRequired:46,approvedPagesPreserved:224,allDestinationHTMLUnchanged:270,primaryCategoryCounts:Object.fromEntries(a.groups.map(g=>[g.category,g.count])),overlappingBlockerCounts:a.overlappingBlockerCounts,
 priority:{method:a.priorityMethod,measuredSearchPerformance:'Unknown',topTen:a.rows.slice(0,10).map(r=>({rank:r.priorityRank,id:r.id,name:r.name,province:r.province,inboundPages:r.inboundPageCount,workflowPriorityScore:r.workflowPriorityScore,action:r.manualAction}))},
 local:{sitemapURLs:s.total,categories:s.categories,sitemapFailures:s.failed.length,brokenInternalLinksOrAssets:links.broken.length,privateAndBlockedExcluded:true},
 tests:{passed,failed,previous:63,newAuditChecks:5},
 production:{robotsHTTP:p.robots.status,sitemapHTTP:p.sitemap.status,sitemapURLs:p.sitemap.total,categories:p.sitemap.categories,sitemapFailures:p.sitemapErrors.map(r=>({url:r.url,status:r.status,issues:r.issues})),approvedURLTechnicalEligibility:p.approvedDestinationCheck,allDestinationPages200:p.rows.filter(r=>r.category==='destination'&&r.status===200).length,duplicateTitles:p.duplicateTitles.length,duplicateDescriptions:p.duplicateDescriptions.length,duplicateCanonicals:p.duplicateCanonicals.length,liveBlockedDestinationsStillListed:liveBlocked,firstPartyReferencesChecked:refs.uniqueTargets,failedFirstPartyReferences:refs.failed.length,referenceScope:refs.scope,renderedHTMLSamples:rendered.pages.map(r=>({url:r.url,title:r.title,h1:r.h1,canonical:r.canonical,robots:r.robots,bodyTextLength:r.bodyTextLength,imagesLoaded:r.images.every(i=>i.complete&&i.width>100)})),editorialReleaseParity:'Older live content: the reviewed local source notes and replacement images are not deployed.'},
 automaticallyResolvableWork:'Validation, reference checks, metadata/robots/sitemap reconciliation and evidence-based prioritization were automated. No remaining destination blocker has a verified new resolution. The production sitemap404 already has a tested canonical/redirect correction in the prepared local release; publication still requires authorization.',
 deployment:'No upload, publishing, remote configuration, database, DNS or Search Console changes made.',googleIndexingAndRanking:'Unverified; no actual Search Console metrics or URL Inspection evidence is available.',
 nextActions:['Review the prepared release and explicitly authorize deployment before production publishing. The live sitemap404 and editorial-release mismatch remain outstanding.','Resolve current official visitor-access decisions for Lake Holon, Maria Cristina Falls and Balay Negrense; retain their core indexing holds until evidence is verified.','For40 media-only cases (39 rights-only plus Tarangban), obtain admissible rights/usable photographs, starting with high internal-link reach. Validate the image and rights before approval.','Obtain exact site-specific depiction evidence or a correctly identified licensed image for Sohoton Cove and Balbalasang; do not substitute wider regional scenes.','For Cresta de Gallo, obtain both substantive verified visitor information and an admissible authentic photo.','After an authorized release, rerun live checks, confirm noindex holds and sitemap exclusions, then inspect actual Search Console data and submit the corrected sitemap when ready.']};
write(dir+'/summary.json',summary);
write(dir+'/files-changed.json',{sourceAndAuditTooling:['scripts/audit-phase11-production.cjs','scripts/audit-production-references.cjs','scripts/prepare-phase12-priorities.cjs','scripts/write-phase12-audit.cjs','scripts/report-phase12.cjs','tests/phase12-audit.test.mjs','README.md'],artifacts:['audits/phase12/**','audits/seo-http-tests.json','audits/seo-internal-links.json'],websiteSourceChanges:[],destinationHTMLChanges:[],sitemapChanges:[],preserved:['All224 approved pages and canonicals','All270 destination HTML outputs','Existing catalogs, photo assets, source-verified content and metadata','Current316-entry local sitemap and robots.txt','Design/CSS, maps, planner, sign-in and accommodation features','Production files, DNS, accounts and database','All prior audit baselines/research/checkpoint reports']});
const categoryTable=a.groups.map(g=>`| ${g.label} | ${g.count} | ${g.ease} |`).join('\n');
const rowTable=a.rows.map(r=>`| ${r.priorityRank} | ${r.name} | ${r.slug} | ${r.province} | ${r.rootCause} | ${r.evidenceNeeded.join(' ').replaceAll('|','/')} | No; external evidence required |`).join('\n');
fs.writeFileSync(dir+'/PHASE-12-REPORT.md',`# Lakbay Phase12 — detailed blocker and production-readiness audit

Date:2026-11-06, America/Los_Angeles. UTC evidence timestamps dated November7 are still November6 in the user's timezone. **No production deployment, publishing, account changes or Search Console submission.**

## Results

| Measure | Actual result |
| --- | ---: |
| Total destinations | 270 |
| Remaining blockers individually audited | 46 |
| Sitemap-ready / blocked | 224 /46 |
| Newly ready / new destination-content changes | 0 /0 |
| Verified automatic destination clearances | 0 |
| Cases requiring external/manual evidence now | 46 |
| Previously approved pages preserved byte-identically | 224 |
| All destination HTML files unchanged | 270 |
| Regression tests passed / failed | ${passed} /${failed} |
| Broken local internal links/assets | 0 |

This pass does not reset previous progress or force the remaining pages into the sitemap. The blockers are missing evidence, not a routine metadata or routing defect. No admissible new photo grant or current authority decision was found to clear them safely. Automatically generating more prose, inferring permission, relabelling another location or reusing old access conditions would not satisfy the gates. Website source, design and features were therefore preserved.

## Detailed audit and automation decisions

The46 rows in detailed-audit.csv/JSON include slug, province, canonical URL, exact gate failure, required evidence, current indexing status, conditional automation path, manual action and source-check provenance. Every page has an individual record. Prior verified reads are labelled as retained evidence; they are not falsely represented as fresh source reads. Bounded fresh checks are recorded separately, and a failed search is not proof that an image or reopening decision does not exist.

**Automatic clearance available now:0.** The image-processing and SEO pipeline can automatically validate and integrate a correct admissible asset after its identity and grant are established. It cannot manufacture a photographer's consent, an authority's visitor decision or a verified missing fact. The manual path is to obtain that evidence; once provided, agent-assisted verification and technical integration can resume without lowering quality standards. No rights-holder outreach was sent.

## Exact category counts

These primary groups are mutually exclusive and sum to46:

| Primary root cause | Destinations | Resolution/ease assessment |
| --- | ---: | --- |
${categoryTable}

The overlapping underlying gate counts are **41 photo-permission cases,1 unusable-photo case,2 depiction cases,3 current-access decisions and1 insufficient-core-description case**:48 blocker instances across46 pages. Tarangban overlaps unusable photo and rights; Cresta de Gallo overlaps core information and rights. Do not add the overlapping counts as though they represent distinct pages.

## Priority and potential SEO value

Search Console clicks/impressions, search volume, rankings and actual traffic opportunity are **unknown**. The priority list is a transparent workflow heuristic, not a traffic forecast. A public-HTML link graph scans362 source pages, counts distinct pages linking directly to each destination through crawlable anchors, removes self-links and duplicate links, and ignores canonical tags, scripts and query-only planner handoffs.

Score = actual distinct inbound pages + declared ease weight + traveler-decision weight. A single media-evidence gap gets more ease weight than two independent gaps; current-access decisions get more traveler-decision weight because they affect whether a visitor should plan a trip. The exact weights and source-page URLs are in priorities.json. This makes the ranking reproducible without invented SEO metrics.

Top10:

| Rank | Destination | Actual linking source pages | Root cause |
| --- | --- | ---: | --- |
${a.rows.slice(0,10).map(r=>`| ${r.priorityRank} | ${r.name} | ${r.inboundPageCount} | ${r.rootCause} |`).join('\n')}

Read prioritized-actions.md for all46 ranked actions. Work on the highest-impact evidence requests in parallel rather than interpreting rank as proof that a blocked page can immediately be published.

## Every blocked destination

The CSV/JSON also preserves exact source URLs, author/license records, original gate messages, check methods and specific manual actions.

| Rank | Destination | Slug | Province | Primary cause | Evidence needed | Automatic now? |
| --- | --- | --- | --- | --- | --- | --- |
${rowTable}

## Local technical readiness

All224 approved canonical destination URLs remain ready and unchanged. The local sitemap still contains **316 unique canonical URLs:224 destinations,87 province/area guides, two directories, two utilities and one homepage**. All entries pass local HTTP200, canonical/indexability and robots checks. All46 blocked destinations and private/admin/auth/API routes remain outside it. Six required-core cases retain explicit noindex,follow holds; missing optional fees, hours or seasons alone do not trigger holds. The optional lastmod remains absent rather than advertising build timestamps as content changes.

All63 existing tests and five additional audit/regression checks pass: **68 passed,0 failed**. New checks verify complete46-row coverage, reconciled root causes, traceable priorities, all270 output hashes, private/incomplete exclusions, approved production eligibility, actual browser evidence, and the already prepared accommodation-directory redirect/canonical. Local internal link/asset errors:0. No broader repeated testing or redesign was needed after the checks passed.

## Production verification — not the local release

Read-only public HTTP checks confirmed:

- robots.txt:HTTP200, sitemap declaration present, no blanket destination disallow.
- sitemap.xml:HTTP200,275 unique URLs, still from the older release:270 destinations, two directories, two other pages and homepage.
- **224/224 approved URLs are technically crawl/index eligible in production:** HTTP200, self-canonical, no noindex and no robots block. This verifies technical eligibility, not that the live content equals the reviewed local editorial release.
- All270 live destination URLs return200, with unique titles, descriptions and canonicals, oneH1 and parseable JSON-LD. The local full regression suite also validates semantic graph identity/references and sourced geometry.
- **One live sitemap entry still fails:** https://lakbay.online/accommodation-directory returns404. The prepared local route redirects301 to /accommodation-directory.html, whose canonical returns200. That correction is tested but is not published.
- All46 currently blocked local destinations are still listed by the old live sitemap. The prior editorial updates, licensed replacements and explicit core holds have not been deployed. Private routes were not found in either sitemap.
- **843 unique first-party href/src targets found in the public HTML resolved successfully.** This includes links, assets and metadata references, with page GET results reused and other targets checked by HEAD/GET fallback. No broken reference was found in that scope. The bad sitemap entry is not linked from those pages, so0 failed HTML references does not erase the separate sitemap404.
- This is not a full CSS/srcset/external-map crawl, a whole-internet citation check or a real-user performance measurement. Scope and each target's method are recorded in production-references.json.

Actual production browser rendering was inspected for Garin Farm and Paoay Church. Both show one visibleH1, substantial visible text, loaded destination/accommodation images, matching canonical and index-allowed metadata. An initial automatic browser check cleared normally without intervention. The browser confirms older Garin content/photo attribution remains live, rather than the reviewed local replacement. See production-rendered.json and production-garin.png. These are representative browser checks; all224 technical URL checks were HTTP-based, not224 independent screenshots.

**Actual Google indexing and ranking are unverified.** No Search Console metrics or URL Inspection results were available. HTTP200, robots permission, schema and sitemap inclusion do not prove indexing.

## Prioritized next actions

1. **Production release readiness:** review and explicitly authorize the prepared release before upload/publishing. The current live sitemap404, old editorial content and blocked-page inclusions cannot be repaired remotely under the existing no-deployment constraint. Resolve or withhold inherited rights-pending assets before a complete catalog release.
2. **Official access decisions:** start with Lake Holon and Maria Cristina Falls, then Balay Negrense. Obtain readable dated decisions from the responsible authority/custodian, reconcile chronology, and retain holds until confirmed.
3. **Single media-evidence cases:** the39 rights-only pages plus Tarangban's usable-photo/rights case have fewer independent evidence categories. Start with high-link-reach Alubihod Beach, Bugang River, Lang Dulay Weaving Center, Laswitan Lagoon and Lulugayan Falls. Obtain actual permission or an authentic admissible replacement; a public page or attribution alone is insufficient.
4. **Image depiction:** obtain specific village/cove evidence for Balbalasang and Sohoton. Wider national-park/island images are not replacements for missing identity proof.
5. **Cresta de Gallo:** obtain both meaningful verified visitor information and photo rights. A development proposal does not establish an operating visitor service.
6. After authorized publication, rerun live checks, verify the intended noindex/exclusions are publicly served, confirm Search Console property access, inspect actual indexing, and submit the corrected sitemap when the live release passes.

## Files and preservation

Only audit tooling, new tests, README and reports changed. No destination HTML, sitemap entries, robots.txt, photos, design, catalog data, maps, planner, sign-in or production files changed. files-changed.json lists all tooling/artifact paths. All prior baselines and research are retained. DriveF review backup is saved separately; no previous backup was deleted or mirrored destructively.
`);
const reportPath=dir+'/PHASE-12-REPORT.md';fs.writeFileSync(reportPath,fs.readFileSync(reportPath,'utf8').replace(/\b(All|all|the|The|with|of|in|from|on|and|remaining|these|approved|actual|earlier|existing|prior|Local|local|Live|live)(?=\d)/g,'$1 ').replace(/([;,:])(?=\d)/g,'$1 ').replaceAll('Phase12','Phase 12').replaceAll('oneH1','one H1').replaceAll('DriveF','Drive F'));
let md=fs.readFileSync('README.md','utf8');md=md.replace('**Current unpublished Phase 11 build','**Historical unpublished Phase 11 build');md=md.replace(/\*\*Current Phase 12 audit[^\n]*\n\n/,'');
const top='**Current Phase 12 audit (2026-11-06 Pacific):** All 46 blockers have detailed evidence/manual-action records and ranked priorities. No verified automatic clearance was found; totals remain 224 ready / 46 blocked. All 270 destination HTML files are unchanged, including all 224 approved pages. All 68 tests pass; zero broken local links/assets. Production checks: all 224 approved URLs technically eligible; 843 first-party references resolved; one separate live sitemap entry still returns 404. Production remains the older release; no deployment or Search Console submission was made. See `audits/phase12/PHASE-12-REPORT.md`, `audits/phase12/detailed-audit.csv` and `audits/phase12/prioritized-actions.md`.\n\n';md=md.replace('# Lakbay on Hostinger\n\n','# Lakbay on Hostinger\n\n'+top);md=md.replace('For current results, read `audits/phase11/PHASE-11-REPORT.md` and `audits/phase11/editorial-audit.csv`.','For current results, read `audits/phase12/PHASE-12-REPORT.md` and `audits/phase12/detailed-audit.csv`. Phase 11 reports are historical.');md=md.replace(/^- All 63 local tests pass[^\n]*/m,'- All 68 local tests pass (`npm test`): the prior 63 plus five Phase 12 checks. All 316 local sitemap URLs validate; all 224 approved pages and all 270 destination HTML outputs remain unchanged. Private/incomplete sitemap exclusions and the prepared legacy accommodation redirect are tested. Actual production results remain separate: 224 approved URLs eligible, 843 first-party references resolved, one outstanding sitemap 404.');
md=md.replace(/\n## Phase 12 blocker-priority audit[\s\S]*$/,'');md+='\n## Phase 12 blocker-priority audit\n\nDo not rerun old content merges or report generators over newer verified work. `scripts/prepare-phase12-priorities.cjs` derives a reproducible internal-link/ease heuristic; `scripts/write-phase12-audit.cjs` creates the complete 46-row evidence/manual-action audit. Set `LAKBAY_AUDIT_PHASE=phase12` before running the shared production or local validator. `scripts/audit-production-references.cjs` checks public first-party targets read-only. Run tests, then `scripts/report-phase12.cjs`. Nothing in this audit authorizes production publishing, rights-holder outreach or Search Console submission.\n';fs.writeFileSync('README.md',md);
console.log(JSON.stringify({...summary,priority:{method:summary.priority.method,topFive:summary.priority.topTen.slice(0,5)}},null,2));
