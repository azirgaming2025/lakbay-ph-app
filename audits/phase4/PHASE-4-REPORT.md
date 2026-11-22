# Lakbay Phase 4 — local editorial and technical validation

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

| Casaroro Falls | Negros Oriental | Ready |
| Cloud 9 | Surigao del Norte | Ready |
| Cuatro Islas | Leyte | Ready |
| Daranak Falls | Rizal | Ready |
| Fort San Pedro | Cebu | Ready |
| Fort Santiago | Metro Manila | Ready |
| Gota Beach | Camarines Sur | Ready |
| Great Santa Cruz Island | Zamboanga City | Ready |
| Homonhon Island Historical Site | Eastern Samar | Ready |
| Jawili Falls | Aklan | Ready |
| Kalanggaman Island | Leyte | Ready |
| Katibawasan Falls | Camiguin | Ready |
| St. Mary Magdalene Church, Kawit | Cavite | Ready |
| Kayangan Lake | Palawan | Ready |
| Lake Danao Natural Park | Leyte | Ready |
| Langun-Gobingob Caves | Samar | Ready |
| MacArthur Landing Memorial National Park | Leyte | Ready |
| Magellan’s Cross | Cebu | Ready |
| Malalison Island | Antique | Ready |
| Malapascua Island | Cebu | Ready |

The batch records 31 distinct primary-source URLs, read on 2026-11-06. Evidence includes local government, DOT, NHCP, legal proclamations, attraction operators, PADI and clearly dated government/community reports. Each record carries publisher, URL, verification method, supported claims, source-read date and unresolved fields. See batch-editorial-report.json/CSV and research-a.json through research-c.json.

Unique overviews, activities, location scope and practical advice are additive; original catalog copy remains labelled as retained editorial guidance. Source-backed new transport notes are supplied for 6 pages; absent current schedules are disclosed. Practical recommendations are labelled editorial advice. No first-hand experiences, coordinates, prices, schedules, reviews or images were fabricated. Existing nearby links and province/planner links remain crawlable.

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

All 87 guides pass title/canonical/indexability/link checks. 9 shared-coverage pairs reflect multi-province records, not duplicate canonical pages; 21 single-destination collections remain candidates for deeper future editorial coverage. No guides were unnecessarily removed or canonicalized together.

## QA and files

Build completed, then node --test tests/*.test.mjs: **46 passed, zero failed** (38 retained tests plus eight Phase 4 checks). Historical tests now compare completed batches with their frozen snapshots while current checks validate later changes independently. Tests cover 270 unique records, metadata/canonical/H1 uniqueness, genuine 404s and direct visits, explicit evidence gating, image identity, sitemap deltas, JSON-LD, internal paths/assets and preservation of all other destination pages. See test-run.txt, sitemap-after-validation.json, province-audit-after.json and ../seo-internal-links.json.

Browser QA confirmed Fort Santiago's notes, rates/hours scope, photo display and 390×844 mobile layout without horizontal overflow. The planner handoff opens the correct destination detail. Screenshots: fort-santiago-preview.png and fort-santiago-mobile.png. No account submission or private-user-data migration occurred. Production Apache behavior, real-user Core Web Vitals, real email delivery and actual Google indexing are not established by local tests.

See files-changed.json for the full logical inventory. Key changes: lib/editorial-script.cjs, lib/editorial-content.cjs, lib/destination-seo.cjs, public/editorial-enrichment.js, the service-worker/editorial revision references, Phase 4 merge/report scripts and tests. Generated destination/province/directory output and dist were refreshed. Original catalog/practical registries, image binaries, stylesheets, accommodation assignments and Supabase features remain intact. Historical baselines are preserved; do not rerun an older content merge that would discard later notes.
