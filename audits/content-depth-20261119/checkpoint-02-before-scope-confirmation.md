# Lakbay content-depth checkpoint — 19 November 2026

**This is an incomplete local checkpoint, not completion of the site-wide request and not a production deployment.**

The local audit covers 533 HTML pages, including 521 editorial guides: 284 destinations, 87 province/area guides, 103 travel/itinerary guides and 47 articles. The homepage, directories and eight utility pages remain purpose-specific. In the absence of a scope reply, the provisional expansion scope is all editorial guides.

Google has no preferred word count. The requested 1,200–2,500-word range is an editorial target, not an indexing gate or a guarantee of improved rankings. [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## Completed local drafts

| Existing destination URL | Before | After |
| --- | ---: | ---: |
| /destinations/bohol/ | 840 | 1843 |
| /destinations/boracay/ | 799 | 1821 |
| /destinations/cantabon-cave/ | 929 | 1833 |
| /destinations/el-nido/ | 687 | 1724 |
| /destinations/intramuros/ | 800 | 1814 |
| /destinations/jawili-falls/ | 962 | 1850 |
| /destinations/kapurpurawan/ | 881 | 1813 |
| /destinations/pasonanca-natural-park/ | 946 | 1848 |
| /destinations/tukuran-falls/ | 878 | 1795 |
| /destinations/vigan/ | 670 | 1680 |

Counts use text inside main, excluding navigation, accommodation sidebars, figure captions, scripts and styles. They include headings, source labels and existing practical-info cards; narrative paragraph counts are separately available in inventory.csv. They are not inflated with hotel listings or header/footer navigation.

Each of the ten additions was edited individually and uses a different planning focus. Source references retain their actual recorded verification dates. The new prose is labeled as editorial advice; uncertain fees, opening hours, transport operations and access conditions remain unclaimed. The existing no-photo policy for Cantabon is preserved. No new photo, destination fact, source date, coordinate, timetable, review, rating or firsthand experience was invented. Intramuros official pages returned HTTP 526 during the new research attempt: its older published fees/hours retain their original 2026-11-05 source dates and caveats, without a claim of current verification.

## Remaining work

511 editorial guides remain below the requested length: 274 destinations, 87 province guides, 103 itinerary guides and 47 articles. These pages have not yet received individual long-form editorial review. This is a writing/research backlog, not a finding that all are unfit for indexing. The queue contains each URL, current counts, recorded evidence, existing factual gaps and next action. No automatic filler or repeated long-form template was added to them.

Existing access decisions remain unresolved for Balay Negrense, Maria Cristina Falls and Lake Holon. Their exact existing blockers are in summary.json and editorial-queue.json. They remain excluded from the sitemap. The other 281 destination eligibility decisions and every canonical URL are preserved.

## Validation

- 105 automated tests passed, 0 failed, including all existing regression tests and five content-depth tests.
- All 284 destination pages and all sitemap URLs retain direct HTTP behavior, canonicals, metadata and structured data under the existing test suite.
- Every generated HTML page checked for local links and image/script assets: 533 pages, 1106 unique targets, 0 broken paths. The ten modified pages add no new image or script asset.
- All ten expanded pages checked at 390px: no horizontal overflow; nine existing hero images loaded; Cantabon retains its deliberately absent hero. Map elements and planner links remain present.
- Desktop long-form section checked visually; screenshots and mobile-checks.json saved in this directory.
- Sitemap remains byte-identical: 524 URLs, including 281 destinations, 87 province/area guides, 47 articles, 103 travel/itinerary guides and six other pages. robots.txt remains byte-identical; no artificial lastmod dates added.
- An initial regression check found local directory asset-order drift. The build now reproduces the approved published directory (apart from trailing whitespace), with its own stylesheet following modern-ui.css. No directory redesign is part of this content update.
- Other than the ten destination drafts and that rebuild normalization, generated HTML is byte-identical to the captured local baseline.
- Production was not changed and no Search Console indexing request was sent.

## Source files changed

- lib/destination-depth.cjs and lib/destination-depth-featured.cjs — individually authored long-form content and evidence-checked shared renderer.
- generate-search-pages.cjs — integrates those additions into the existing destination output.
- scripts/build.mjs — preserves the published destination-directory stylesheet order on rebuild.
- scripts/audit-content-depth.cjs — reusable full-catalog inventory and CSV without word-count indexing rules.
- scripts/report-content-depth.cjs — reproducible queue and checkpoint report.
- tests/content-depth.test.mjs — inventory, preservation, evidence/duplication and direct-URL regressions.
- public and dist destination HTML for the ten listed slugs; generated audit/manifest timestamps refreshed by the existing build.
