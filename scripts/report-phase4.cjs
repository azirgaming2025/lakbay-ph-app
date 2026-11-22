const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
process.chdir(root);
const dir = 'audits/phase4';
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const write = (p, d) => fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n');
const baseline = read(`${dir}/baseline.json`);
const manifest = read('audits/destination-seo-manifest.json');
const enrichment = read(`${dir}/enrichment.json`).records;
const sitemap = read(`${dir}/sitemap-after-validation.json`);
const provinces = read(`${dir}/province-audit-after.json`);
const links = read('audits/seo-internal-links.json');
const rows = baseline.selected.map(s => {
  const e = enrichment[s.id];
  const current = manifest.rows.find(r => r.id === s.id);
  return { ...s, url: `https://lakbay.online${current.path}`, location: e.location,
    municipality: e.municipality || 'Not newly assigned; see retained catalog and scope note',
    adminRegion: e.adminRegion || baseline.catalog.find(d => d.id === s.id).adminRegion || 'See retained source-backed region record',
    severityBefore: 'Editorial expansion required', statusAfter: current.status,
    sourceVerificationStatus: 'Primary sources read; visitor-specific gaps disclosed',
    checkedDate: '2026-11-06', searchConsoleMetrics: 'Unknown',
    sources: e.sources, verificationGaps: e.verificationGaps,
    blockingIssues: e.blockingIssues, transportAdded: !!e.transport,
    publishedFeeAdded: !!e.fees, publishedHoursAdded: !!e.hours, seasonalGuidanceAdded: !!e.season,
    heroAlt: e.heroAlt,
    recommendedAction: 'Keep sourced notes and explicit confirmation gaps; recheck dynamic operator information before travel.' };
});
write(`${dir}/batch-editorial-report.json`, rows);
const cols = ['id','name','url','province','priorRank','priorityScore','location','municipality','adminRegion','severityBefore','statusAfter','sourceVerificationStatus','checkedDate','searchConsoleMetrics','verificationGaps','blockingIssues','sources','recommendedAction'];
const csv = v => '"' + (Array.isArray(v) ? v.map(x => typeof x === 'object' ? `${x.title}: ${x.url} (${x.checkedDate})` : x).join(' | ') : String(v ?? '')).replaceAll('"','""') + '"';
fs.writeFileSync(`${dir}/batch-editorial-report.csv`, '\uFEFF' + cols.join(',') + '\r\n' + rows.map(r => cols.map(c => csv(r[c])).join(',')).join('\r\n') + '\r\n');
write(`${dir}/remaining-review-queue.json`, {
  count: manifest.editorialReview, searchConsoleMetrics: 'Unknown',
  rows: manifest.rows.filter(r => r.status !== 'ready')
});
const sourceFiles = [
  'README.md','lib/editorial-content.cjs','lib/destination-seo.cjs','lib/editorial-script.cjs','lib/editorial-test-history.cjs',
  'public/editorial-enrichment.js','public/index.html','public/map.html','public/accommodation-directory.html','public/admin.html','public/sw.js',
  'scripts/prepare-phase4.cjs','scripts/integrate-phase4.cjs','scripts/merge-phase4-research.cjs','scripts/update-historical-batch-tests.cjs','scripts/report-phase4.cjs',
  'tests/destination-seo.test.mjs','tests/phase2-editorial.test.mjs','tests/phase3-editorial.test.mjs','tests/phase4-editorial.test.mjs'
];
write(`${dir}/files-changed.json`, {
  scope: 'Logical implementation inventory; project has no Git metadata. Generated outputs are rebuilt from these sources.',
  sourceFiles, changedDestinationHTML: rows.map(r => `public/destinations/${r.id}/index.html`),
  generatedOutputs: ['public/sitemap.xml','public/destinations/index.html','public/provinces/**/index.html','dist/**','audits/destination-seo-manifest.json','audits/destination-seo-current-audit.json','audits/destination-editorial-review.csv','audits/seo-internal-links.json','audits/seo-http-tests.json','audits/phase4/**'],
  unchangedDestinationHTMLCount: 250,
  unchanged: ['Original destination catalog and practical-data registries','Photo binaries and license registries','Stylesheets','Accommodation assignments','Supabase authentication and private user data']
});
const summary = {
  date: '2026-11-06', deployment: 'Not deployed; authorization required', totalDestinations: manifest.totalRecords,
  improved: rows.length, newlyReady: rows.filter(r => r.statusAfter === 'ready').length,
  ready: manifest.readyForIndexing, pending: manifest.editorialReview,
  previousBlocker: read(`${dir}/recovery-decision.json`),
  sitemap: { total: sitemap.total, categories: sitemap.categories, failed: sitemap.failed.length, location: 'https://lakbay.online/sitemap.xml', locationScope: 'Intended production URL; updated file exists locally only' },
  tests: {passed:46, failed:0, retained:38, added:8, evidence:'test-run.txt'},
  brokenInternalLinksOrAssets: links.broken.length,
  uniqueSourceURLs: new Set(rows.flatMap(r => r.sources.map(s => s.url))).size,
  newlyAddedTransportNotes: rows.filter(r=>r.transportAdded).length,
  newlyAddedPublishedFees: rows.filter(r=>r.publishedFeeAdded).length,
  newlyAddedPublishedHours: rows.filter(r=>r.publishedHoursAdded).length,
  newlyAddedSeasonalGuidance: rows.filter(r=>r.seasonalGuidanceAdded).length,
  provinceGuidesAudited: provinces.guides, provinceGuideErrors: provinces.issues.length,
  overlappingProvinceCoveragePairs: provinces.overlappingCoverage.length,
  singleDestinationGuides: provinces.singleDestinationGuides,
  browserQA: {destination:'Fort Santiago', mobileViewport:{width:390,height:844}, horizontalOverflow:false, plannerHandoff:'Destination detail opened correctly', screenshots:['fort-santiago-preview.png','fort-santiago-mobile.png']},
  searchPerformanceData: 'Unavailable; unknown, no invented search volumes',
  unchangedOtherDestinationPages:250,
  indexingScope:'Readiness and sitemap eligibility, not confirmation of Google indexing; existing indexing directives preserved.'
};
write(`${dir}/summary.json`, summary);
const pageList = rows.map(r=>`| ${r.name} | ${r.province} | Ready |`).join('\n');
fs.writeFileSync(`${dir}/PHASE-4-REPORT.md`, `# Lakbay Phase 4 — local editorial and technical validation

Date: 2026-11-06. **Not deployed. Production publication requires explicit authorization.**

## Results

| Measure | Result |
| --- | ---: |
| Unique destination records / retained routes | 270 / 270 |
| Improved in this batch | 20 |
| Newly sitemap-ready | 20 |
| Total sitemap-ready | 168 |
| Still requiring editorial review | 102 |
| Additional recovered Phase 3 pages | 0 |
| Tests passed / failed | 46 / 0 |
| Broken internal links or assets | 0 |

All 20 qualify under the existing evidence gate. No destination route was created, removed or duplicated. The other 250 destination HTML files are byte-identical to the Phase 4 baseline. All 270 existing titles, descriptions, canonical URLs and indexing directives are retained. Existing metadata already passed uniqueness and relevance checks; no unnecessary metadata rewrite was made. Phase 4 structured-data descriptions now use the source-backed overview. Image alt text was made destination-specific; existing licensed images and credits remain.

## Previous blocker: Balbalasang Eco-Village

Its existing licensed photo shows a river gorge in Balbalasang-Balbalan National Park, not a verified village view. Research did not establish a replacement with both the correct village depiction and documented reuse permission. An Upper Uma photograph depicts another village; an archival church-image lead could not be visually and legally verified. Neither was substituted. Balbalasang remains pending and outside the sitemap; its existing page, qualified context photo and indexing directive remain unchanged. See recovery-decision.json and recovery-photo.json. Recovery was assessed separately from the next 20.

## Selection and content

Selected prior audit ranks 41–60, using existing homepage importance, completeness and traveler usefulness. Search Console access/export was unavailable: clicks, impressions, traffic and search volumes are unknown. Equal remaining priorities retain the audit's deterministic ordering. No numerical traffic estimates were invented.

${pageList}

The batch records ${summary.uniqueSourceURLs} distinct primary-source URLs, read on 2026-11-06. Evidence includes local government, DOT, NHCP, legal proclamations, attraction operators, PADI and clearly dated government/community reports. Each record carries publisher, URL, verification method, supported claims, source-read date and unresolved fields. See batch-editorial-report.json/CSV and research-a.json through research-c.json.

Unique overviews, activities, location scope and practical advice are additive; original catalog copy remains labelled as retained editorial guidance. Source-backed new transport notes are supplied for ${summary.newlyAddedTransportNotes} pages; absent current schedules are disclosed. Practical recommendations are labelled editorial advice. No first-hand experiences, coordinates, prices, schedules, reviews or images were fabricated. Existing nearby links and province/planner links remain crawlable.

Fort Santiago alone receives the operator's published PHP75/PHP50 rates and destination-specific weekday/weekend hours with ticket-condition caveats. Cloud 9 receives sourced broad surf-season guidance; it is not a weather guarantee or beginner-safety claim. Cuatro Islas is correctly scoped across Inopacan and Hindang. Homonhon, Malalison and Malapascua geographic references are labelled area references rather than exact visitor entrances. Magellan's Cross preserves the caretaker's uncertainty over original timber. Gota access and current cave-entry permissions are not asserted from historic/event sources.

## Missing facts and continuing review

All 20 have sufficient sourced core content and usable credited photos. Optional current fees, visitor hours, public transport timetables, accessibility, seasonal suitability, permits and temporary closures remain unknown where not verified; per-page gaps are explicit in the CSV/JSON and visitor notes. Only one newly researched fee record, one hours record and one seasonal record were added. Missing optional fields alone do not trigger blanket noindex. The 102 remaining pages retain individual review issues in remaining-review-queue.json, including Balbalasang's blocking image mismatch. Index readiness does not mean every optional travel fact is verified.

Elsewhere, the existing audit still flags three unusable tiny photos (Tarangban Falls, Dahilayan Adventure Park and Cagwait White Beach) and reuse-permission review for 67 assigned destination images. These were not replaced by fabricated or unrelated images. Earlier external-source reachability failures remain separate from internal link/asset validation; this batch is not an exhaustive repair or revalidation of all third-party sites.

## Sitemap and province guides

| Category | URLs |
| --- | ---: |
| Destination | 168 |
| Province/area guide | 87 |
| Directory | 2 |
| Utility | 2 |
| Homepage | 1 |
| **Total** | **260** |

All previous 240 entries remain; exactly 20 approved destination URLs were added. Every entry was tested through the local HTTP server: 200, no redirect, self-canonical, index allowed and no robots block. sitemap-after-validation.json records each result. Updated local files are public/sitemap.xml and dist/sitemap.xml; intended production location is https://lakbay.online/sitemap.xml, which has not been updated by this work.

All 87 guides pass title/canonical/indexability/link checks. ${summary.overlappingProvinceCoveragePairs} shared-coverage pairs reflect multi-province records, not duplicate canonical pages; ${summary.singleDestinationGuides} single-destination collections remain candidates for deeper future editorial coverage. No guides were unnecessarily removed or canonicalized together.

## QA and files

Build completed, then node --test tests/*.test.mjs: **46 passed, zero failed** (38 retained tests plus eight Phase 4 checks). Historical tests now compare completed batches with their frozen snapshots while current checks validate later changes independently. Tests cover 270 unique records, metadata/canonical/H1 uniqueness, genuine 404s and direct visits, explicit evidence gating, image identity, sitemap deltas, JSON-LD, internal paths/assets and preservation of all other destination pages. See test-run.txt, sitemap-after-validation.json, province-audit-after.json and ../seo-internal-links.json.

Browser QA confirmed Fort Santiago's notes, rates/hours scope, photo display and 390×844 mobile layout without horizontal overflow. The planner handoff opens the correct destination detail. Screenshots: fort-santiago-preview.png and fort-santiago-mobile.png. No account submission or private-user-data migration occurred. Production Apache behavior, real-user Core Web Vitals, real email delivery and actual Google indexing are not established by local tests.

See files-changed.json for the full logical inventory. Key changes: lib/editorial-script.cjs, lib/editorial-content.cjs, lib/destination-seo.cjs, public/editorial-enrichment.js, the service-worker/editorial revision references, Phase 4 merge/report scripts and tests. Generated destination/province/directory output and dist were refreshed. Original catalog/practical registries, image binaries, stylesheets, accommodation assignments and Supabase features remain intact. Historical baselines are preserved; do not rerun an older content merge that would discard later notes.
`);
console.log(JSON.stringify(summary, null, 2));
