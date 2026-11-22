# Lakbay Phase 2 — first 20-page content batch

**Prepared locally; nothing deployed to lakbay.online.** Existing pages were enriched in place. The original catalog copy, destination URLs, titles, descriptions, canonical tags, design and accommodation assignments are preserved. The other 250 destination HTML files remain byte-identical to the Phase 2 baseline.

## Results

| Measure | Result |
| --- | ---: |
| Destination review pages individually audited | 161 |
| Province/area guides audited | 87 |
| Total pages audited | 248 |
| Destination pages enriched in this batch | 20 |
| Province/area guides receiving links to sourced planning notes | 17 |
| Destinations ready for sitemap inclusion | 109 → 129 |
| Destinations still requiring editorial review | 161 → 141 |
| Local sitemap URLs | 201 → 221 |
| Existing destination pages retaining indexability | 270 |
| Automated tests passed / failed | 29 / 0 |
| Broken internal paths/assets | 0 |
| Sitemap validation failures | 0 |

Readiness means the page passes Lakbay's local editorial/technical gates, not that Google has indexed it or that every optional fact is verified. All 20 improved pages still disclose remaining factual gaps. This is the first incremental batch requested, not a claim that all 161 pages were fully fact-checked or rewritten.

## Editorial audit and priority

editorial-audit.csv and editorial-audit.json contain one structured record for each of the original 161 review pages: name, existing canonical URL, province, original issues/missing fields, severity, source verification status, metadata, repeated sections, recommended actions, rank/score, current readiness and remaining factual checks. The initial inventory distinguishes a reachable reference URL from independently checked claims. For the 141 pages outside this first batch, factual verification is still pending; their existing source reachability checks are not represented as editorial sign-off.

100 points for existing first-24 homepage prominence, plus inverse displayed position (24..1), 10 for recorded open-photo rights, 5 for existing transport detail, 5 for highlights, 5 for existing stay links, and 20 for a known coordinate identity/scope problem. This ranks existing importance, remediation completeness and traveler usefulness; it is not a demand forecast.

Search Console clicks, impressions, position, keyword volumes and traffic are **unknown**. No connected Search Console tool or local export was available, and no demand/traffic numbers were invented. Scores are review priorities based on the existing application, not predicted rankings or search demand.

The first two priorities address known location-identity mismatches. The rest largely follow the site's existing prominent homepage picks, with completeness and existing visitor links contributing to the score. All 161 ranks and their component evidence are retained in the structured audit.

| Rank | Destination URL | Province/navigation group | Read source records | Transport | Status |
| ---: | --- | --- | ---: | --- | --- |
| 1 | [Batad Rice Terraces](https://lakbay.online/destinations/batad/) | Ifugao | 1 | Needs confirmation | Ready; optional facts remain |
| 2 | [Puerto Princesa](https://lakbay.online/destinations/puerto-princesa/) | Palawan | 3 | Needs confirmation | Ready; optional facts remain |
| 3 | [El Nido](https://lakbay.online/destinations/el-nido/) | Palawan | 2 | Sourced stages | Ready; optional facts remain |
| 4 | [Coron](https://lakbay.online/destinations/coron/) | Palawan | 1 | Sourced stages | Ready; optional facts remain |
| 5 | [Boracay](https://lakbay.online/destinations/boracay/) | Aklan | 2 | Sourced stages | Ready; optional facts remain |
| 6 | [Siargao](https://lakbay.online/destinations/siargao/) | Surigao del Norte | 1 | Sourced stages | Ready; optional facts remain |
| 7 | [Chocolate Hills & Bohol](https://lakbay.online/destinations/bohol/) | Bohol | 3 | Sourced stages | Ready; optional facts remain |
| 8 | [Vigan](https://lakbay.online/destinations/vigan/) | Ilocos Sur | 1 | Needs confirmation | Ready; optional facts remain |
| 9 | [Intramuros](https://lakbay.online/destinations/intramuros/) | Metro Manila | 2 | Needs confirmation | Ready; optional facts remain |
| 10 | [Sagada](https://lakbay.online/destinations/sagada/) | Mountain Province | 2 | Sourced stages | Ready; optional facts remain |
| 11 | [Batanes](https://lakbay.online/destinations/batanes/) | Batanes | 3 | Sourced stages | Ready; optional facts remain |
| 12 | [Mayon & Legazpi](https://lakbay.online/destinations/mayon/) | Albay | 2 | Needs confirmation | Ready; optional facts remain |
| 13 | [Baguio](https://lakbay.online/destinations/baguio/) | Benguet | 3 | Needs confirmation | Ready; optional facts remain |
| 14 | [Moalboal](https://lakbay.online/destinations/moalboal/) | Cebu | 2 | Sourced stages | Ready; optional facts remain |
| 15 | [Siquijor](https://lakbay.online/destinations/siquijor/) | Siquijor | 3 | Sourced stages | Ready; optional facts remain |
| 16 | [Apo Island](https://lakbay.online/destinations/apo-island/) | Negros Oriental | 4 | Sourced stages | Ready; optional facts remain |
| 17 | [Bantayan Island](https://lakbay.online/destinations/bantayan/) | Cebu | 2 | Sourced stages | Ready; optional facts remain |
| 18 | [Iloilo City](https://lakbay.online/destinations/iloilo/) | Iloilo | 3 | Needs confirmation | Ready; optional facts remain |
| 19 | [Camiguin](https://lakbay.online/destinations/camiguin/) | Camiguin | 2 | Sourced stages | Ready; optional facts remain |
| 20 | [Samal Island](https://lakbay.online/destinations/samal/) | Davao del Norte | 2 | Sourced stages | Ready; optional facts remain |

## What was improved

A new additive editorial-enrichment.js registry supplies 20 distinct, original planning notes. Each records primary-source URLs, publisher, date read, supported claims, location/scope, activities, advice and remaining gaps. The shared page template renders the notes without overwriting the initial introduction, transport text or tip. Those original blocks are labelled retained editorial guidance; the additions are separately source-checked. Practical advice is explicitly described as editorial advice informed by the listed sources. Draft notes without evidence are not rendered as verified content.

There are 40 unique fully read primary-source URLs across 44 per-destination source records. Sources include UNESCO, DOT offices, LGUs, PSA, DENR, MARINA and a directly relevant island transport/accommodation operator. Two restricted pages seen only through indexed text remain separate corroborating references and are not part of the fully read source list or verification gate. Boracay's Malay locality was confirmed separately with a fully readable PSA release.

The work clarifies Batad as a Banaue terrace cluster rather than a generic Banaue map point, and Puerto Princesa City as distinct from the subterranean-river park. Both mismatched coordinate pins are withheld from the runtime map as well as destination schema; original coordinate records remain in practical-data.js for investigation. No replacement coordinates were invented. Place-name map links remain available.

Baguio and Iloilo city scope is explained while their existing browsing groups/URLs are retained. For enriched records with sourced administrative regions, schema now uses that verified region rather than implying a city belongs administratively to its browsing province. Siquijor/Apo Island regional classification follows PSA's Negros Island Region update. Island/province-wide guides are not assigned a single municipality simply to fill an empty field. Samal's main islands are distinguished from its three districts.

Existing destination titles and meta descriptions were unique and valid, so none were changed merely to introduce SEO keywords. Canonicals and H1s remain stable. Existing nearby links, province links, map links, accommodation listings and planner entry points are retained. Seventeen province/area collections now link directly to the newly sourced planning notes; Benguet and Iloilo collections also clarify the city browsing scope.

## Verified and missing facts

Thirteen of the 20 pages have newly sourced transport stages. Current schedules, fares, durations and operational availability are not guaranteed. New transport verification is still missing for: batad, puerto-princesa, vigan, intramuros, mayon, baguio, iloilo. Their existing guidance remains explicitly editorial and the gaps are disclosed.

Published attraction-specific fees were added for Fort Santiago within the Intramuros guide; published visiting hours were added for individual Intramuros sites and the subterranean-river excursion within the Puerto Princesa guide. These are not district-wide or city-wide ticket/operating rules. Rates/hours carry source-read dates and confirmation caveats. No current city-wide fee or universal opening schedule was inferred. Seasonal guidance was added for Boracay, Siargao and Bohol from DOT, with weather/tide/sea-condition caveats. The remaining pages do not acquire invented seasons or prices.

Unknown fees, hours, accessibility, specific entrances, current ferry/air services, route conditions, permits and individual attraction rules remain visible in each page's confirmation panel and in the enrichment evidence. Mayon copy points to current official monitoring; it does not freeze an alert level or imply permission to enter restricted areas. Historical government/operator documents establish route/context facts only, not a live reservation system or a current protected-area rulebook.

The remaining 141 pages have overlapping readiness issues:

- 4: Destination-specific information source not recorded
- 97: Brief introduction: human editorial expansion recommended
- 67: Existing photograph reuse permission needs editorial review
- 9: Recorded destination source returned HTTP 404/410; replacement needs verification
- 3: No usable destination photograph

The three unusable destination photographs and 67 photo-permission cases were not silently cleared or replaced with unrelated pictures. This first 20-page batch already had recorded usable open-license photos; no image binaries were changed. The four remaining pages without destination-specific sources are Lake Sebu, Hinatuan Enchanted River, Dahican Beach and Zamboanga City.

## Duplicate content and province/area review

No duplicate destination titles or meta descriptions were found. No exact duplicate destination summaries/introductions or near-duplicate original introductions at the audit's 0.70 token-overlap threshold were found. The 20 new overviews are distinct. The audit does detect **17 groups of identical transport/tip text** across the 270-record catalog, affecting 25 of the 161 review pages. These are repeated sections, not proof that the corresponding destination pages or attractions should be merged. Full affected IDs and repeated text are in editorial-audit.json. They remain prioritized editorial work outside this first batch.

All 87 collection pages were checked for title uniqueness, self-canonicals, indexability, expected destination membership, planner links and HTTP behavior. No duplicate titles, canonical conflicts, missing member links or accidental noindex were found. There are nine pairs with shared destination coverage, explained by multi-province catalog membership (for example a mountain spanning several provinces). Distinct province guides are not redirected or canonicalized together just because they share an attraction.

Twenty-one collections contain only one destination. They remain honest navigation/collection pages, not fabricated comprehensive province articles. Their follow-up action is to add verified local context and broaden useful coverage as evidence becomes available; no blanket noindex was applied. See province-audit-before.json and province-audit-after.json for every guide, membership set, overlap pair and recommended action.

## Exact sitemap reconciliation

| Page category | Original | After first batch |
| --- | ---: | ---: |
| homepage | 1 | 1 |
| directory | 2 | 2 |
| utility | 2 | 2 |
| destination | 109 | 129 |
| province-or-area-guide | 87 | 87 |
| **Total** | **201** | **221** |

All original 201 entries remain. Exactly the 20 enriched destination URLs were added. Every entry in both checks resolves locally with HTTP 200, a matching self-canonical, no redirect and no noindex/robots block. There are no duplicate sitemap URLs. Full per-URL evidence: sitemap-before-validation.json and sitemap-after-validation.json.

The original 161 destinations were excluded under the previous editorial policy because of missing information sources (24), brief introductions (109), unclear photo reuse rights (67), failed source URLs affecting nine pages, or unusable photographs (3); reasons overlap. Optional fees, hours, season, municipality and coordinates were not themselves blanket indexing vetoes. After this batch, 141 remain outside the sitemap for their unresolved core issues. Existing indexing settings are retained on all 270 destination pages. Omission from a sitemap does not itself deindex a page; review pages remain linked and accessible.

The short-introduction check is Lakbay's editorial prompt, not a Google word-count requirement. No text was padded to meet a ranking target. Google recommends sitemap canonical consistency and people-first content; see [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

Prepared sitemap: public/sitemap.xml and dist/sitemap.xml. Intended production location remains https://lakbay.online/sitemap.xml **after authorized deployment**. The currently live sitemap has not been changed or submitted to any search engine.

## Validation, limits and files

node --test tests/*.test.mjs: **29 passed, zero failed**. The original 22 tests remain, with the expected offline-cache revision updated; seven new tests cover the 161-row audit, unknown Search Console metrics, exactly 20 enriched pages, byte-preservation of the other 250 HTML files, retained titles/descriptions/canonicals, source provenance/gaps, mixed location scopes, exact sitemap additions and suppression of unverified drafts. See test-run.txt.

The local browser confirmed desktop/mobile sourced-note rendering, no horizontal overflow at 390px, loaded hero imagery, province city-scope notes, the destination-to-planner handoff and map loading. No JavaScript console errors were observed in the tested planner/map views. No account email was sent or production data modified. Screenshots: batad-planning-preview.png and batad-mobile-preview.png. These local checks do not establish production Apache behavior, real-user Core Web Vitals, current operator availability or Google indexing.

Main implementation files: public/editorial-enrichment.js; lib/editorial-content.cjs; lib/destination-catalog.cjs; lib/destination-seo.cjs; generate-search-pages.cjs; root HTML script inclusions; public/sw.js; public/sitemap.xml; audit/merge/report scripts; tests/phase2-editorial.test.mjs; tests/destination-seo.test.mjs; README.md. Generated changes include the 20 selected destination pages, 17 relevant province/area collections and the directory indexes; dist mirrors the prepared source. Full source/generated path list: files-modified.json. The original public/data.js, public/destinations-catalog.js, practical-data.js, photo binaries, stay assignments and page designs were not rewritten.

Continue from the ranked remaining queue. Resolve exact source relevance, short practical introductions, image permissions and the three unusable photographs before marking additional destinations ready. Preserve this initial Phase 2 baseline and the per-source evidence. Do not rerun the first-batch merge with unreviewed source changes or claim that the remainder has received factual sign-off.

**Production deployment remains on hold pending your authorization.**
