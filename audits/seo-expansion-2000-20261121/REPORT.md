# Lakbay 2,000-page expansion — first publication checkpoint

Verified: 2026-11-21T14:22:20.136Z

The confirmed request is **2,000 new pages, each containing 2,500 prose words and appropriate images**, published to lakbay.online. That is 5,000,000 words. **This request is not complete: 5 new pages are published, 1,995 remain unfinished.** No placeholder routes, mass keyword-swapped drafts, invented travel information or generated photo permissions were published. No background job is running.

## Published work

- [Moalboal Sardine Run: Snorkelling, Diving and Trip Choices](https://lakbay.online/articles/moalboal-sardine-run-snorkelling-diving-guide.html) — 2,500 prose words; target phrase: Moalboal sardine run.
- [Callao Cave Archaeology: Understand Homo luzonensis](https://lakbay.online/articles/callao-cave-archaeology-homo-luzonensis-guide.html) — 2,500 prose words; target phrase: Callao Cave archaeology.
- [Siargao for Non-Surfers: Lagoons, Tides and Trip Planning](https://lakbay.online/articles/siargao-non-surfers-lagoons-tides-guide.html) — 2,500 prose words; target phrase: Siargao for non surfers.
- [Sagada Without Caving: Town, Crafts and Landscape Guide](https://lakbay.online/articles/sagada-without-caving-town-landscape-guide.html) — 2,500 prose words; target phrase: Sagada without caving.
- [Monfort Bat Sanctuary: A Responsible Roost-Viewing Guide](https://lakbay.online/articles/monfort-bat-sanctuary-responsible-roost-viewing.html) — 2,500 prose words; target phrase: Monfort Bat Sanctuary guide.

Each topic has a distinct reader intent, unique metadata, one H1, self-referencing canonical, Article and BreadcrumbList JSON-LD, complete static HTML, crawlable destination/province links, a table of contents and source references. The five articles total 12,500 prose words, excluding headings, captions, source lists and navigation. Seven existing destination-specific CC BY-SA 4.0 images were rechecked using their Commons descriptions and local files; creator/source/license/cropping notices are present. Callao includes the photographer’s requested profile link and year. Sugba and Magpupungko inline images load lazily; the Magpupungko image is explicitly labelled high tide, not exposed tidal pools.

## Research and keyword limits

The full source review is in [source-review.json](source-review.json). It separates primary body text, indexed primary extracts, failed retrievals and existing dated records. A Nature full-text failure was replaced with the accessible PubMed research abstract. An unavailable PNA citation was removed and the original UP Baguio research used instead. The Del Carmen provincial page returned 403 and NCCA returned 502 on full retrieval; only their readable indexed primary passages are used, with those limits recorded. No current ticket prices, opening hours, transport departures, live wildlife totals or public-access guarantees are asserted. Historical reports are not presented as current access decisions. Planning examples and observation exercises are editorial recommendations.

Keywords are intent-focused topic phrases, selected from actual coverage gaps. Current keyword volumes, expected traffic and ranking competitiveness are unknown; these phrases are not claimed to be statistically the best keywords. There is no claim of Google indexing, rankings or spam-classification certification. Google recrawling remains automatic, as previously requested.

## Preservation and release

A 12-file additive release published 5 articles, 5 parent destination backlinks, new travel-directory entries and sitemap additions. It used fresh production copies, not the stale local sitemap. All 549 earlier production sitemap entries remain. Existing sitemap entries and lastmod values were preserved byte-for-byte; no artificial sitewide freshness dates were added. All 66 older article files and unrelated local routes remained unchanged. The site’s branding, maps, filters, trip planner, account features, AdSense and ads.txt were preserved.

Publication used the signed-in Hostinger file manager because connector hosting tools were unavailable. Rollback originals and an archive were captured before publication. Archive: lakbay_expansion5_20261121_141409.zip. A pre-existing intermittent response mismatch affected editorial-enrichment.js before extraction; the file was not included in the release. Investigation found an older cached response dated 14 November alongside the current 19 November version. Hostinger CDN cache was flushed through hPanel; final verification matched all 11 captured control files without changing their content or weakening protection. The automatic browser check completed normally.

## Actual sitemap totals

| Category | URLs |
| --- | ---: |
| Destinations | 284 |
| Province/area guides | 87 |
| Itineraries | 103 |
| Articles | 71 |
| Other | 9 |
| Total | 554 |

Sitemap: [lakbay.online/sitemap.xml](https://lakbay.online/sitemap.xml). Local generation contains 548 sitemap entries because it predates six production-only entries; this release retained the production set and added five. Do not deploy the whole local dist directory over production.

## Validation

- 125 automated tests passed; 0 failed.
- All five direct public URLs returned HTTP 200 with expected canonical, unique title/description, complete prose and valid Article/Breadcrumb JSON-LD.
- All 12 live release files matched their prepared SHA-256 values.
- All 11 unrelated live controls matched after cache refresh.
- 557 local HTML pages checked; 1,131 distinct local link/asset targets; 0 broken.
- 264 live internal resources checked; 0 errors.
- All five guides checked locally and live at desktop and actual 390px mobile width; loaded hero images and no page-level horizontal overflow.
- Siargao keyboard table-of-contents navigation reached its target and all three images loaded.
- Cross-catalog check over 71 articles: 0 repeated normalized paragraphs, 0 duplicate titles/descriptions, maximum seven-word-sequence Jaccard similarity 0.000722. This is an editorial duplication check, not a Google classification guarantee.

## Source changes

New files: lib/article-expansion-plan.cjs, lib/destination-articles-expansion2000.cjs, five manuscripts in lib/article-manuscripts, tests/expansion2000.test.mjs and this audit directory. Updated: lib/destination-articles.cjs, lib/new-longform-articles.cjs, lib/page-covers.cjs (optional lazy loading only), historical article regression expectations, scope inventory and .hostinger/site.json. Generated public/dist output includes the five new pages and additive parent/hub/sitemap changes. Deployment contains only the 12 manifest files.

## Remaining work

**1,995 new pages and 4,987,500 words remain to be researched, written, reviewed, tested and published.** They are not completed, not queued as empty routes and not guaranteed to provide distinct useful topics. The initial coverage inventory identified 221 catalog destinations without dedicated articles and 184 with an audited reusable photograph; five of those gaps were addressed here. A Kaparkan Falls article was not commissioned because existing location/photo evidence did not supply sufficient current primary depth for the proposed long article. No fact or image-rights standard was lowered to fill the target.

The next work is further topic commissioning and source research. All future releases need a fresh production capture and the same content, photo, duplication, HTTP, canonical, sitemap, resource and regression gates. F: backup: F:\LakbayHostinger\seo-expansion-2000-20261121.
