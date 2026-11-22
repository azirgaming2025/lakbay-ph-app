# Lakbay five-guide search improvement — 19 November 2026

## Published scope

The user explicitly approved the seven-file production update after automated approval review initially blocked the upload. Published `lakbay_search_priority_20261119.zip` to the existing Hostinger `public_html`. The archive contains only:

- Five existing destination HTML pages: kapurpurawan, tukuran-falls, pasonanca-natural-park, cantabon-cave and jawili-falls.
- editorial-enrichment.js, merging only those five records into the live registry and preserving 158 unrelated records.
- .htaccess, retaining the live rules and adding a path-preserving permanent www-to-apex redirect.

Rollback HTML, editorial data and hosting rules are in `rollback/` and `lakbay_search_priority_rollback_20261119.zip`. No new routes were added. Sitemap contents were not changed or given artificial lastmod dates. The homepage, design assets, authentication, maps, filters and trip-planner scripts were not replaced.

## Guide improvements

| Guide | Material improvement |
| --- | --- |
| Kapurpurawan Rock Formation | Replaced unrelated beach reference with the destination-specific Department of Tourism entry; recorded Burgos municipality; added sourced coastal overview and land/foot approach guidance, walking suitability questions, itinerary and lighthouse links. |
| Tukuran Falls | Re-read the destination listing, added scoped Batangas–Puerto Galera gateway guidance, clarified the separate final approach and transport charges, linked a relevant Oriental Mindoro itinerary. |
| Pasonanca Natural Park | Added the biodiversity/watershed context and distinction from the city eco-park; clarified route-specific access enquiries; changed existing reference coordinates to approximate area precision so schema does not imply an entrance pin. |
| Cantabon Cave | Re-read provincial destination information, added scoped Dumaguete–Siquijor gateway guidance, equipment/route/quote questions and itinerary links. Preserved approved no-photo policy rather than substituting a false cave image. |
| Jawili Falls | Added transfer and return-planning advice, distinguished the falls from the beach and current water-access permission, linked a mainland Aklan itinerary. Retained the earlier fully read regional source with its original verification date. |

All five received unique descriptive titles and meta descriptions, useful question sections and crawlable planning links. Original catalog introductions, guidance and URL paths remain present. Source claims, dates and limitations are recorded individually in `content-review.json`. No new fees, schedules, transport availability, permits, photographs or first-hand experiences were invented.

Current fees/hours and activity permissions still need local confirmation. The Ilocos provincial HTML required CAPTCHA and Aklan provincial pages returned 403; neither was presented as fully read. An accessible Department of Tourism page was used for Kapurpurawan. No newly authorized photograph was obtained for Cantabon.

## Canonical and indexing evidence

Search Console URL Inspection before publication:

| Apex URL slug | Actual Google report |
| --- | --- |
| kapurpurawan | URL is on Google; indexed; user-declared and Google-selected canonical are the inspected apex URL. Last crawl shown November 17, 2026, 07:20:40 AM; smartphone; successful fetch; crawl/indexing allowed. |
| tukuran-falls | URL unknown to Google; not indexed at the time of inspection. |
| pasonanca-natural-park | URL unknown to Google; not indexed at the time of inspection. |
| cantabon-cave | URL unknown to Google; not indexed at the time of inspection. |
| jawili-falls | URL unknown to Google; not indexed at the time of inspection. |

Saved raw reports are `inspection-*.txt`. Search exposure previously associated with www variants does not prove these apex URLs are all indexed. The new permanent redirect reinforces existing apex canonicals. HTTP www first redirects to HTTPS www at Hostinger's edge, then to apex; HTTPS www redirects directly to apex. Query parameters and deep paths were verified.

The separate Request indexing action was blocked by automatic approval review. The user subsequently selected **Leave Google recrawling automatic**. No manual recrawl request was submitted; this is the user's chosen final outcome. Technical eligibility does not establish Google indexing, ranking improvement or new impressions.

## Validation

- 96 automated tests passed, 0 failed, including four new tests covering the five-guide content/metadata/link changes, source correction, uncertainty and host redirect behavior.
- Initial restricted execution had six network-fetch failures; rerunning with authorized localhost access resolved them. Historical audit tracking was extended with a Phase 36 snapshot for the two newly enriched records. A new HTTP-host test was corrected to send an actual Host header through node:http, then the entire suite passed. No assertions were removed to hide failures.
- Five guides checked at 390px viewport: no document overflow or loaded-image errors detected. Cantabon intentionally has no destination photograph.
- Local generated-link audit: 376 files, 987 unique internal paths, zero broken links/assets.
- Live changed-page checks: all five HTTP 200, correct canonicals and metadata, indexable HTML, parseable JSON-LD, existing styles/AdSense, and linked internal resources returning HTTP 200.
- Live full-sitemap audit: all 524 URLs return HTTP 200, self-canonical HTML, unique titles/descriptions, and no meta/header noindex. No errors found.
- Production robots.txt returns HTTP 200, allows eligible routes and references the correct sitemap.
- Google and Cloudflare DNS independently resolve www to the apex. A first live check encountered a transient local ENOTFOUND; independent DNS checks and a repeated complete live verification passed.

| Sitemap category | URLs |
| --- | ---: |
| Destination pages | 281 |
| Province/area guides | 87 |
| Articles | 47 |
| Travel guides | 103 |
| Other | 6 |
| Total | 524 |

Catalog remains 284 destinations, 281 sitemap-ready and 3 excluded for their existing official-access restrictions. No readiness standards were lowered.

## Weekly measurement

Created active thread automation **Lakbay weekly search performance**, Mondays at 09:00 local time (Asia/Shanghai). It is read-only and must report missing access rather than invent results. It checks brand/non-brand queries and the five priority pages, sitemap, canonicals, DNS and access, and saves a dated report in `audits/weekly-search/`.

Baseline captured from Search Console with 28 days selected; actual visible chart coverage November 4–17, 2026:

| Segment | Impressions | Clicks | CTR | Average position |
| --- | ---: | ---: | ---: | ---: |
| All queries, unfiltered | 163 | 2 | 1.2% | 27.3 |
| Queries containing lakbay | 33 | 1 | 3% | 8.3 |
| Queries not containing lakbay | 60 | 0 | 0% | 51.1 |

Filtered query totals can be partial and exclude anonymized queries; they must not be added up or subtracted to infer an exact missing-query segment. Non-brand is not synonymous with verified destination intent for every query. A comparison of two complete 28-day periods is not supported by the currently visible 14-day history. The automation will compare equal complete periods once enough data exists.

## Source and implementation files

Edited: `lib/destination-search-copy.cjs`, `generate-search-pages.cjs`, `public/editorial-enrichment.js`, `public/.htaccess`, `lib/static-site-server.mjs`.

Added: `lib/search-priority-guides.cjs`, `scripts/improve-search-priority.cjs`, `tests/search-priority.test.mjs`, `audits/phase36/` historical snapshots, and this audit directory (release scripts, source review, raw Search Console captures, test output, mobile evidence, live verification and rollback files).

Generated static pages and audit manifests were rebuilt through the existing generator. Only the seven explicitly approved production files were uploaded. See `release-manifest.json`, `live-verification.json`, `sitemap-production-check.json` and `test-run.txt` for evidence.
