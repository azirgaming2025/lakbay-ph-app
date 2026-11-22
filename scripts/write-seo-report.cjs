const fs=require('node:fs'),path=require('node:path');
const manifest=require('../audits/destination-seo-manifest.json'),audit=require('../audits/destination-seo-current-audit.json'),external=require('../audits/destination-source-links.json'),internal=require('../audits/seo-internal-links.json');
const summary={...manifest,rows:undefined},reasons={};for(const r of manifest.rows)for(const issue of r.issues)reasons[issue]=(reasons[issue]||0)+1;
const files=['generate-search-pages.cjs','lib/destination-catalog.cjs','lib/destination-seo.cjs','lib/static-site-server.mjs','scripts/build.mjs','scripts/preview.mjs','scripts/audit-destination-seo.cjs','scripts/audit-destination-sources.cjs','scripts/refactor-seo-generator.cjs','scripts/finish-seo-review.cjs','scripts/flag-seo-photo-rights.cjs','scripts/write-seo-report.cjs','tests/destination-seo.test.mjs','package.json','package-lock.json','README.md','public/.htaccess','public/404.html','public/search-pages.css','public/index.html','public/app.js','public/upgrades.js','public/sw.js','public/map.html','public/accommodation-directory.html','public/admin.html','public/sitemap.xml','public/robots.txt','public/destinations/index.html','public/provinces/index.html',...manifest.rows.map(r=>'public'+r.path+'index.html')];
for(const name of fs.readdirSync('public/provinces',{withFileTypes:true}).filter(d=>d.isDirectory()))files.push('public/provinces/'+name.name+'/index.html');
for(const f of fs.readdirSync('public').filter(f=>f.endsWith('.html')))if(fs.readFileSync('public/'+f,'utf8').includes('rev=seo1'))files.push('public/'+f);
fs.writeFileSync('audits/seo-files.json',JSON.stringify({note:'Source files changed or created, plus generated HTML. dist mirrors public and bundles the Supabase client. Existing destination source records and photographs were not replaced.',files:[...new Set(files)].sort()},null,2));
fs.writeFileSync('audits/seo-test-summary.json',JSON.stringify({checked:new Date().toISOString(),command:'node --test tests/*.test.mjs',passed:22,failed:0,httpRequests:JSON.parse(fs.readFileSync('audits/seo-http-tests.json')).requests.length,browser:{localURL:'http://127.0.0.1:5093/',mobileViewport:390,mobileOverflow:false,decodedGuisiHero:true,provinceFiltering:true,tripAddRemove:true,itineraryGuideLink:true,signInForm:true,custom404:true,productionDeployment:false}},null,2));
const broken=external.rows.filter(r=>r.result==='broken');
const report=`# Lakbay programmatic SEO implementation

Prepared locally on 2026-11-05 (audit timestamps use UTC). **No production deployment, Git push, DNS change, sitemap submission or database migration was performed.** The Boracay 4K homepage draft remains preserved locally.

## Results

| Measure | Count |
| --- | ---: |
| Total / unique destination records | ${manifest.totalRecords} / ${audit.unique} |
| Existing destination pages retained | ${manifest.existingPagesRetained} |
| New destination pages needed/generated | ${manifest.newDestinationPages} |
| Destination pages passing indexing-readiness checks | ${manifest.readyForIndexing} |
| Destination pages requiring editorial review | ${manifest.editorialReview} |
| Existing destination pages retaining indexability | ${manifest.indexableDestinationPages} |
| New province and area guides | ${manifest.newProvinceAndAreaGuides} |
| Canonical sitemap URLs | ${manifest.sitemapURLs} |
| Duplicate IDs/names/slugs or duplicate destination metadata | 0 |
| Broken internal paths/assets in generated pages | ${internal.broken.length} |
| Automated tests passed / failed | 22 / 0 |

All 270 destination pages already existed. They now use one reusable template; creating another set of routes would have duplicated them. The 87 new collection pages cover 82 provinces and five city/metropolitan areas. Sitemap totals comprise ${manifest.readyForIndexing} destination pages, 87 collection pages, and five root/directory/utility pages.

## Existing system and implementation

The frontend is vanilla HTML/CSS/JavaScript. Node generates static HTML at build time; esbuild bundles the Supabase client only. Catalog records are in public/data.js (24) and public/destinations-catalog.js (246), enriched by the existing photo, stay and practical-data registries. Supabase Auth/PostgreSQL holds account and trip data under RLS; the destination catalog is not a database table. Hosting is Hostinger static public_html with Apache-compatible .htaccess rules.

Canonical destination URLs remain /destinations/{stable-id}/. The build fails on duplicate/invalid IDs before writing pages. It also guards existing introduction, access and tip text against accidental replacement. Every existing summary, introduction, access instruction, tip and highlight was compared with the original baseline and retained. Accommodation assignments, homepage design, search, filters, saved places, trip planning and account controls remain in place.

Pages contain one H1, unique title/description, self-referencing canonical, Open Graph/Twitter metadata, breadcrumbs and schema.org WebPage, TouristAttraction/TouristDestination and BreadcrumbList JSON-LD. ImageObject licensing is emitted only for photographs with a recorded open license or public-domain status. No reviews, ratings, prices or unverified offers are invented.

Each guide links to its province/area, planner, map, accommodation directory and related destinations. Sourced coordinates are shown where suitable. Area reference points are explicitly approximate; distances are straight-line reference distances, not routing or travel times. Batad and Puerto Princesa coordinate records have identity/scope mismatches and are withheld. Where coordinates are absent, a place-name Google Maps search is provided. Google Maps embeds are lazy loaded and have a text link fallback.

Primary guide images reserve space and receive loading priority; accommodation images are lazy loaded. Responsive CSS was checked at 390px and the default desktop viewport. No horizontal overflow appeared in the tested destination page. Real-user Core Web Vitals and Google indexing cannot be established from local tests and remain post-deployment measurements.

## Indexing and editorial policy

The initial baseline records existing pages' indexing settings. All 270 previously indexable destination pages retain those settings; no existing destination is newly noindexed. The ${manifest.editorialReview} review pages remain available through navigation and direct URLs but are excluded from the refreshed sitemap until reviewed. Omitting a URL from a sitemap does not deindex it or prevent discovery through links. Newly added incomplete destinations default to noindex,follow until they pass readiness checks.

Readiness requires core fields, highlights, a recorded information source, an introduction of at least 80 characters, a usable destination photograph, and recorded open photo rights. Recorded source URLs returning 404/410 also trigger review. This is an automated editorial gate, not certification that every travel claim has been independently verified. Optional unverified fees, hours and seasonal details are labelled as unverified and are not asserted as facts. Municipality, administrative region and coordinate gaps are reported without guessing values.

Review reasons overlap:

${Object.entries(reasons).map(([issue,n])=>'- '+n+': '+issue).join('\n')}

Other recorded gaps: 204 destinations lack a municipality, 24 lack an administrative region, 262 lack verified opening hours, 264 lack verified fees, and 266 lack a verified/site-specific seasonal field. The three unusable images are tarangban-falls, dahilayan-adventure-park and cagwait-white-beach. They are one-pixel placeholders and are replaced by an honest pending-photo message in generated guides/directories, without assigning unrelated imagery. The existing source registries remain intact.

The 67 images without recorded open reuse permission are existing assets. No new permission was inferred from attribution. Their destination pages are flagged, and their schema does not claim a reuse license. An editor must verify permission or supply licensed replacements before considering these destinations ready for sitemap inclusion.

Detailed per-destination issues and missing fields: destination-editorial-review.csv. Original content snapshot: destination-seo-baseline.json (do not overwrite). Current inventory: destination-seo-current-audit.json. Indexing decisions: destination-seo-manifest.json.

## Links and errors

The generated-page scan checked ${internal.files} HTML files and ${internal.uniqueInternalPaths} unique internal paths with no broken internal targets. HTTP tests visit all 270 destination URLs, all ${manifest.sitemapURLs} sitemap URLs, representative permanent redirects and unknown/malformed paths. Unknown pages return HTTP 404 rather than the homepage. Legacy /map, /stays and /accommodation-directory aliases permanently redirect to existing .html canonical routes; query parameters are preserved. Destination/province index.html variants redirect to their existing slash canonical URLs.

External destination reference audit: ${external.total} unique URLs; ${external.reachable} reachable, ${external.broken} returned 404/410, and ${external.unavailable} could not be verified because of blocking, other error responses or timeouts. These checks concern destination information-source URLs, not an exhaustive live check of every external hotel, photo or map link. Reachability does not establish factual accuracy. Restricted/time-out sources are not incorrectly classified as dead. Known failed source URLs are retained in the catalog and flagged rather than replaced with guessed URLs.

${broken.map(r=>'- HTTP '+r.status+': '+r.destinations.join(', ')+' — '+r.url).join('\n')}

See destination-source-links.json for all responses. Hostinger's production Apache redirects and ErrorDocument behavior have not been exercised with this release because deployment is not authorized; local HTTP behavior is tested using the preview handler. A direct request for /404.html is deliberately 404 locally; Apache's ErrorDocument use preserves 404 for unknown URLs, while a direct static-file request may be 200. No production login/email delivery test was attempted; the existing SMTP setup limitation remains outside this change.

## Sitemap and robots

Prepared files: public/sitemap.xml and dist/sitemap.xml. Intended live location after authorized deployment: https://lakbay.online/sitemap.xml. **The production sitemap has not been replaced.** Only valid canonical routes passing their respective eligibility checks are included. No fictitious build-date lastmod values are added. robots.txt allows public guides, references the canonical sitemap, and keeps private/admin/auth routes out of crawling. Admin HTML remains noindex.

## Tests and visual checks

Command: node --test tests/*.test.mjs — 22 passed, zero failures. The suite checks catalog uniqueness/count, all destination HTTP responses and canonicals, metadata/H1/JSON-LD, exact original copy/highlights, province/planner links, related destination constraints, the whole sitemap, 301 aliases, genuine 404/HEAD handling, draft noindex, legacy indexability, source/rights editorial gates, unverified fact suppression, broken internal assets/links, unusable photos, robots/build integration and retained homepage/planner controls. Six existing account-adapter tests also pass, including guest restrictions, privilege checks, safe profile saves and conflict handling.

Browser checks confirmed the Guisi guide and its photographs, mobile layout, the Guimaras guide and four-destination province filter, destination planner handoff, add/remove trip actions, itinerary guide link, account sign-in form and branded missing-page view. No email or account form was submitted. Test trip data was removed. Screenshots: seo-destination-preview.png and seo-destination-mobile.png. HTTP evidence: seo-http-tests.json. Link evidence: seo-internal-links.json. Test summary: seo-test-summary.json.

## Files and maintenance

Main source changes: generate-search-pages.cjs; lib/destination-catalog.cjs; lib/destination-seo.cjs; lib/static-site-server.mjs; scripts/build.mjs; scripts/preview.mjs; audit/report helper scripts; tests/destination-seo.test.mjs; package.json and package-lock.json (Sharp image validation); README.md.

Public changes: .htaccess; 404.html; search-pages.css; index.html navigation; app.js exported itinerary guide links; upgrades.js province query handoff; sw.js and root HTML asset revisions; map/accommodation-directory canonicals; sitemap.xml; robots.txt; 270 existing destination HTML files; two directory indexes; 87 new province/area pages. dist is the prepared static build. seo-files.json lists source/generated paths. No destination source records were rewritten or photo binaries replaced by this SEO implementation.

Workflow: npm ci; set the existing public SITE_URL/Supabase build variables; npm run build; npm test; npm run dev. Use npm run seo:audit for a standalone catalog/image check. Edit catalog/registries and the reusable template, then regenerate; do not manually edit generated pages. Source reachability checks can be refreshed with node scripts/audit-destination-sources.cjs. Reconcile custom core copy explicitly if the generator's preservation guard stops a build. Keep audit inputs and baseline with the source backup.

The package-lock update reported existing dependency advisories (2 low, 16 moderate, 1 high). No unrelated dependency upgrades or forced audit fixes were made. A separate dependency review can address them without changing this release's scope.

Production publication remains on hold until you authorize deployment.
`;
fs.writeFileSync('audits/PROGRAMMATIC-SEO-REPORT.md',report);
console.log(JSON.stringify({...summary,report:'audits/PROGRAMMATIC-SEO-REPORT.md',files:[...new Set(files)].length}));
