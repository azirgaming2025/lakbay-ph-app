# Lakbay Phase 3 — destination SEO batch

Completed locally on **2026-11-06**. Research source-read dates are 2026-11-05. **No production deployment, Git push, DNS change, database migration or search-engine sitemap submission was performed.** The existing Boracay homepage draft remains preserved.

## Actual results

| Measure | Result |
| --- | ---: |
| Destinations improved in this batch | 20 |
| Newly approved for sitemap inclusion | 19 |
| Total destinations ready | 129 → **148** |
| Total destinations pending review | 141 → **122** |
| Pages in this batch blocked by unresolved evidence | **1** |
| Sitemap URLs | 221 → **240** |
| Automated tests passed / failed | **38 / 0** |
| Broken internal paths/assets | **0** |
| Sitemap HTTP/canonical/indexability failures | **0** |

The 149-ready/121-pending target was **not forced**. Balbalasang Eco-Village has useful sourced content, but its existing photograph identifies the wider national park and cannot be verified as a depiction of the village. It stays in editorial review and outside the sitemap. Its regional image is clearly labelled; the image is omitted from destination Open Graph and structured-data image fields. Its existing page and legacy indexing directive are retained, as in the previous phase. No guessed or unrelated replacement photo was assigned.

## Selected destinations and priority

Search Console clicks, impressions, rankings and keyword volumes remain **unknown**. The next 20 are ranks 21–40 from the previous evidence-based queue, filtered to pages still needing review. The prior score uses existing homepage prominence, completeness, usable open-photo rights, existing highlights/stay links and known location issues; it is not a traffic forecast. Selection and the complete starting 141-record queue are frozen in baseline.json.

| Batch rank | Existing destination URL | Province/navigation group | Outcome |
| ---: | --- | --- | --- |
| 1 | [Lake Sebu](https://lakbay.online/destinations/lake-sebu/) | South Cotabato | Ready |
| 2 | [Hinatuan Enchanted River](https://lakbay.online/destinations/enchanted-river/) | Surigao del Sur | Ready |
| 3 | [Zamboanga City](https://lakbay.online/destinations/zamboanga/) | Zamboanga City | Ready |
| 4 | [Dahican Beach](https://lakbay.online/destinations/dahican/) | Davao Oriental | Ready |
| 5 | [Aguinaldo Shrine](https://lakbay.online/destinations/aguinaldo-shrine/) | Cavite | Ready |
| 6 | [Anawangin Cove](https://lakbay.online/destinations/anawangin-cove/) | Zambales | Ready |
| 7 | [Bagasbas Beach](https://lakbay.online/destinations/bagasbas-beach/) | Camarines Norte | Ready |
| 8 | [Bakhawan Ecopark](https://lakbay.online/destinations/bakhawan-ecopark/) | Aklan | Ready |
| 9 | [Balbalasang Eco-Village](https://lakbay.online/destinations/balbalasang/) | Kalinga | Review: image identity |
| 10 | [Baluarte de San Diego](https://lakbay.online/destinations/baluarte-san-diego/) | Metro Manila | Ready |
| 11 | [Basilica Minore del Santo Niño](https://lakbay.online/destinations/basilica-santo-nino-cebu/) | Cebu | Ready |
| 12 | [Bayombong Cathedral](https://lakbay.online/destinations/bayombong-cathedral/) | Nueva Vizcaya | Ready |
| 13 | [Bonifacio Trial House](https://lakbay.online/destinations/bonifacio-trial-house/) | Cavite | Ready |
| 14 | [Bucari](https://lakbay.online/destinations/bucari-leon/) | Iloilo | Ready |
| 15 | [Cagsawa Ruins](https://lakbay.online/destinations/cagsawa-ruins/) | Albay | Ready |
| 16 | [Calaguas Islands](https://lakbay.online/destinations/calaguas-islands/) | Camarines Norte | Ready |
| 17 | [Capul Church and Fortress](https://lakbay.online/destinations/capul-church-fortress/) | Northern Samar | Ready |
| 18 | [Capul Lighthouse](https://lakbay.online/destinations/capul-lighthouse/) | Northern Samar | Ready |
| 19 | [Caramoan Islands](https://lakbay.online/destinations/caramoan-islands/) | Camarines Sur | Ready |
| 20 | [Casa Manila Museum](https://lakbay.online/destinations/casa-manila/) | Metro Manila | Ready |

## Content, sourcing and implementation

Added 20 distinct planning-note records to the existing additive editorial registry, retaining the completed Phase 2 records. 37 unique primary-source URLs were read, recorded as 39 per-page source references with publisher, supported claims, verification method and source-read date. Sources include LGU tourism offices, NHCP, National Museum, DOT regional tourism, PSA, DILG, DENR/GIZ, a primary ecological study, a surfing association's venue record and directly relevant operators. Blocked, timed-out and snippet-only pages are documented as research limits, not described as verified evidence.

Each improved page adds a destination-specific overview, location/scope, activities, practical advice, source links and remaining-confirmation panel. Six records have limited source-backed access or transfer-planning notes; the other 14 do not acquire invented transport details. Operator-specific pickup directions are labelled accordingly and are not generalized into universal public routes. Current fares, departure times, crossing durations, permissions and same-day availability remain unverified wherever stated in the per-page report.

Casa Manila has published museum-specific admission and visiting hours; Baluarte de San Diego has its own published hours without borrowing Fort Santiago's price. The Basilica's published museum hours apply only to its museum, not church worship or the whole complex. This batch adds 1 published fee section and 3 published-hour sections with source links and current-applicability caveats. No unsupported best-season claims were added. Missing seasons, fees and schedules remain explicit gaps and are not automatically treated as core indexing blockers.

Source references were made more relevant where justified, including NHCP sources for individual heritage structures and RDCII/National Museum references for Bayombong. The source replacement reason and old URL remain in the evidence; original catalog files are unchanged. Discover-dialog source labels follow the actual replacement publisher. Unverified practical-field references using the replaced URL now point to the appropriate new information source without becoming verified prices or opening rules.

Dahican's locality and administrative region were corroborated with PSA. Calaguas, Caramoan, Bucari and Zamboanga broad reference points are labelled approximate area references; the coordinates were not changed or promoted to exact entrances. No new coordinates were invented. Existing nearby/province/planner links are retained and remain crawlable. Applicable province collections link to the new approved planning notes.

Existing licensed images were retained and all 20 guide hero alt texts made descriptive. The Capul Lighthouse photograph is explicitly identified as archival. The Balbalasang regional landscape is qualified as context, rather than represented as a verified village photo. No image binaries, ownership or licenses were fabricated or replaced. Existing decoded-image checks still identify three unrelated one-pixel placeholders elsewhere in the catalog; they were not silently cleared.

The shared template, design CSS and route convention remain in use. All 270 destination titles, meta descriptions and self-referencing canonical URLs remain unchanged because they were already unique and valid. Headings, schema, responsive layout, breadcrumb navigation, accounts, accommodation assignments and planner links are preserved. The other **250 destination HTML files remain byte-identical** to the Phase 3 baseline, including every completed Phase 2 guide.

## Quality decision and remaining factual work

Phase 3 adds an explicit editorial approval gate. A long paragraph or a recorded URL cannot bypass a core blocking issue. Partially verified notes may still be displayed, with known limitations, while the page remains excluded from the sitemap. Existing pages are not newly noindexed merely because an optional field is missing.

Balbalasang requires a verified village-specific photo or evidence establishing the assigned image's relevance. Its current road/guide/booking arrangements also remain confirmation gaps. Other batch pages still disclose unresolved visitor details such as public transfers, current admission, interior access, worship schedules, trails, site closures, accessibility and weather-dependent activity permissions. Historical conservation rules and old route descriptions are explicitly distinguished from present-day permissions and live services.

Across the 122 pending pages, readiness issues overlap:

- 81: Brief introduction: human editorial expansion recommended
- 67: Existing photograph reuse permission needs editorial review
- 9: Recorded destination source returned HTTP 404/410; replacement needs verification
- 3: No usable destination photograph
- 1: Phase 3 core verification incomplete; editorial approval withheld
- 1: Core factual review: The assigned photograph identifies the wider national park; a village-specific photograph or evidence confirming its relevance to the eco-village is still needed.

The original 67 photo-reuse permission cases and three unusable photos remain unresolved outside this batch. Nine pages still reference URLs previously returning 404/410 (eight unique URLs); these are not reported as repaired by this phase. Recording a reference on every destination does not mean every catalog claim has now been independently verified.

Per-page facts, status, source URLs, dates, photo assessment, blocking issues and missing visitor details: batch-editorial-report.csv and batch-editorial-report.json. Full raw and curated research: research-a.json, research-b.json, research-c.json, dahican-location-sources.json and enrichment.json. The ranked remaining 122-record queue is remaining-review-queue.json.

## Sitemap reconciliation

| Category | Original Phase 3 | Prepared now |
| --- | ---: | ---: |
| Destination guides | 129 | **148** |
| Province/area guides | 87 | **87** |
| Other URLs: homepage, 2 directories, 2 utility pages | 5 | **5** |
| **Total** | **221** | **240** |

All 221 starting URLs remain. Exactly 19 approved destination URLs were added. Every current sitemap entry returned local HTTP 200, matched its canonical, had no redirect, and was allowed by robots/indexability directives. No duplicate sitemap URLs were found. The blocked village URL was not added.

Prepared sitemap files: public/sitemap.xml and dist/sitemap.xml. Intended live URL remains https://lakbay.online/sitemap.xml after an authorized deployment. The production sitemap has not been replaced. Local validation does not establish Google indexing, search traffic, live Hostinger Apache behavior or current third-party operating conditions.

## Tests, browser checks and changed files

node --test tests/*.test.mjs: **38 passed, zero failed**. The original 29 checks remain, with historical Phase 2 assertions made aware of the separately tested later batch; nine new checks cover selection, source provenance, 20 distinct notes/alt texts, preservation of all other destination HTML, the image-identity blocker, exact approved-only sitemap additions, attraction-specific prices/hours, broad-area versus entrance references, archive labelling and source-replacement provenance. Historical baselines and prior approved pages remain checked rather than being overwritten or dropped from the tests.

The shared local HTTP validator checked the full 240-entry sitemap and all 87 province/area guides; no title/canonical/member-link/indexability errors were found. Existing nine multi-province overlap pairs and 21 single-destination collections remain documented. Internal links/assets are checked across the generated HTML, with zero broken targets. Duplicate destination metadata and introductions were not introduced; the 20 new overviews are distinct. Existing repeated transport/tip text outside this batch is not automatically rewritten or used to merge different attractions.

Browser inspection confirmed the Bayombong source-backed section, hero image, 390px mobile readability without horizontal overflow, and the Balbalasang context-image qualification. Existing feature regression tests pass. No new production login/email delivery, real-user performance or production deployment test was performed. Proof: bayombong-mobile-preview.png and bayombong-planning-preview.png. Full test output: test-run.txt. HTTP evidence: sitemap-before-validation.json and sitemap-after-validation.json.

Main changed files: public/editorial-enrichment.js; lib/editorial-content.cjs; lib/destination-seo.cjs; generate-search-pages.cjs; the four root HTML editorial-script revisions; public/sw.js; sitemap.xml; generated batch guides and relevant province/directory output; Phase 3 scripts and tests; shared validator; historical-test adaptations; README.md. The complete path list is files-changed.json. dist contains the prepared static build. Original data.js, destinations-catalog.js, practical-data.js, photo registries/binaries, CSS design and Supabase records remain intact.

Publication remains on hold until you authorize it.
