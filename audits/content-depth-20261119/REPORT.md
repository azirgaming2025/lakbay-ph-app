# Lakbay content-depth checkpoint — 19 November 2026

**The 11 reviewed expansions are published and verified on lakbay.online. The full 331-page expansion request remains incomplete.**

The user confirmed: **Destination guides and articles only.** The expansion target is 331 existing pages: 284 destination guides and 47 articles. The 87 province/area guides and 103 itinerary guides are outside the expansion scope. The homepage, directories, maps and account/utility pages remain concise and unchanged. scope.json records this choice. The full inventory still covers all 533 HTML pages.

Google has no preferred word count. The requested 1,200–2,500-word range is an editorial target, not an indexing gate or a guarantee of improved rankings. [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

## Completed local drafts

| Existing page URL | Before | After |
| --- | ---: | ---: |
| /articles/loboc-river-cruise-planning.html | 332 | 1460 |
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

There are 10 individually expanded destination drafts and 1 expanded article draft. Source references retain their actual recorded verification dates. The new prose is labeled as editorial advice; uncertain fees, opening hours, transport operations and access conditions remain unclaimed. The existing no-photo policy for Cantabon is preserved. No new photo, destination fact, source date, coordinate, timetable, review, rating or firsthand experience was invented. Intramuros official pages returned HTTP 526 during the earlier research attempt: its older published fees/hours retain their original 2026-11-05 source dates and caveats, without a claim of current verification. The Loboc article’s two provincial source bodies were read on 2026-11-19; its town/boarding distinction, meal and performance comparison, group needs and booking-note advice do not assert current packages.

## Remaining work

320 pages in the confirmed scope remain below the requested length: 274 destinations and 46 articles. These pages have not yet received individual long-form editorial review. This is a writing/research backlog, not a finding that all are unfit for indexing. The queue contains each URL, current counts, recorded evidence, existing factual gaps and next action. No automatic filler or repeated long-form template was added to them. The 190 province and itinerary guides were removed from the expansion queue without altering their content or indexability.

Existing access decisions remain unresolved for Balay Negrense, Maria Cristina Falls and Lake Holon. Their exact existing blockers are in summary.json and editorial-queue.json. They remain excluded from the sitemap. The other 281 destination eligibility decisions and every canonical URL are preserved.

## Validation

- 106 automated tests passed, 0 failed, including all existing regression tests and content-depth coverage for the confirmed scope and article rendering.
- All 284 destination pages and all sitemap URLs retain direct HTTP behavior, canonicals, metadata and structured data under the existing test suite.
- Every generated HTML page checked for local links and image/script assets: 533 pages, 1106 unique targets, 0 broken paths. The expanded pages add no new image or script asset.
- All 11 expanded pages checked at 390px: no horizontal overflow; 10 existing hero images loaded; Cantabon retains its deliberately absent hero. Destination map/planner links and the article’s related destination link remain present.
- Desktop long-form section checked visually; screenshots and mobile-checks.json saved in this directory.
 - Production sitemap and robots.txt remain byte-identical to the immediately captured live state. The current live sitemap contains 898 entries; the older local snapshot has 524. This release did not replace the live sitemap or add lastmod dates.
- An initial regression check found local directory asset-order drift. The build now reproduces the approved published directory (apart from trailing whitespace), with its own stylesheet following modern-ui.css. No directory redesign is part of this content update.
- Other than the expanded destination/article drafts and that rebuild normalization, generated HTML is byte-identical to the captured local baseline.
- Published exactly 11 HTML files through Hostinger File Manager. Each reviewed depth section was added to the current live HTML, preserving newer content, metadata, images, scripts and schema. All 11 live responses were HTTP 200 and matched staged bytes; 142 internal resources passed. Ten unrelated live controls remained identical. Live mobile checks covered all 11 pages at 390px with no horizontal overflow. Rollback copies and publication receipts are in publication/. No Search Console indexing request was sent.

## Publication reconciliation

The production pages contained newer planning/navigation content absent from the earlier local snapshot. Replacing whole local pages would have lost it. The release therefore inserted only the individually reviewed long-form section, with a byte-level check that removing that section restores the captured live file exactly. Live main-text counts range from 1,520 to 2,029 words; the earlier table gives local counts. Future deployments should use the scoped merge workflow until local generator and current production additions have been reconciled. Do not deploy the entire older dist snapshot.

## Source files changed

- lib/destination-depth.cjs and lib/destination-depth-featured.cjs — individually authored long-form content and evidence-checked shared renderer.
- lib/article-depth.cjs and lib/destination-articles.cjs — source-recorded additions in the existing article template, retaining original text, metadata and photographs.
- generate-search-pages.cjs — integrates those additions into the existing destination output.
- scripts/build.mjs — preserves the published destination-directory stylesheet order on rebuild.
- scripts/audit-content-depth.cjs — reusable full-catalog inventory and CSV without word-count indexing rules.
- scripts/report-content-depth.cjs — reproducible queue and checkpoint report.
- tests/content-depth.test.mjs — inventory, preservation, evidence/duplication and direct-URL regressions.
- audits/content-depth-20261119/scope.json — confirmed destination-and-article-only scope.
- public and dist HTML for the listed pages; generated audit/manifest timestamps refreshed by the existing build.
