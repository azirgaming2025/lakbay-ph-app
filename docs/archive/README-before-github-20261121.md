# Lakbay on Hostinger

**Current Phase14 continuation (2026-11-06 Pacific):** All40 remaining cases re-researched through new web-index/original-source leads (37 photo,3 access). No new candidate passed the established gates; totals remain230/270 ready and40 blocked. All270 destination HTML files are unchanged, including all230 approved pages. 79 tests pass,0 fail;0 broken local links/assets. Local sitemap322 URLs; fresh read-only production audit still finds275 sitemapURLs and one404 entry. No deployment or Search Console submission performed. See [Phase14 report](audits/phase14/FINAL-REPORT.md), [exact action checklist](audits/phase14/outstanding-actions.csv), and [unsent permission/access request draft](audits/phase14/PERMISSION-REQUEST-TEMPLATE.md).

**Historical Phase 13 completion audit (2026-11-06 Pacific):** All 46 remaining records researched. 230/270 sitemap-ready; 40 blocked. Six source-verified licensed replacement photos accepted; Cresta core content improved but photo permission remains blocked. Seven destination pages changed; all224 previously approved destination HTML files remain byte-identical. 76 tests pass, zero fail; zero broken local links/assets across367 built HTML files and947 unique paths. Local sitemap322 URLs (230 destinations,87 guides,5 other). Production remains older:275 sitemapURLs, one404 accommodation-directory entry; no deployment or Search Console submission performed. See [full report](audits/phase13/FINAL-REPORT.md), [checklist](audits/phase13/checklist.csv), [outstanding exact actions](audits/phase13/outstanding-actions.json), and [photo rights proof](audits/phase13/photo-decisions.json).

**Historical Phase 12 audit (2026-11-06 Pacific):** All 46 blockers have detailed evidence/manual-action records and ranked priorities. No verified automatic clearance was found; totals remain 224 ready / 46 blocked. All 270 destination HTML files are unchanged, including all 224 approved pages. All 68 tests pass; zero broken local links/assets. Production checks: all 224 approved URLs technically eligible; 843 first-party references resolved; one separate live sitemap entry still returns 404. Production remains the older release; no deployment or Search Console submission was made. See `audits/phase12/PHASE-12-REPORT.md`, `audits/phase12/detailed-audit.csv` and `audits/phase12/prioritized-actions.md`.

**Historical unpublished Phase 11 build (2026-11-06):** 270 destinations; all 47 previous blockers re-audited. Four pages improved; one newly ready, giving 224 ready and 46 blocked. All 223 previously approved outputs remain byte-identical. Local sitemap: 316 URLs (224 destinations, 87 guides, five other). All 63 tests pass; zero broken local internal links/assets. Six explicit required-evidence noindex holds are prepared. Read-only production audit: 275 sitemap URLs, one live 404 at `/accommodation-directory`; production is still the older release and has not been changed. Search Console indexing/ranking are unknown. See `audits/phase11/PHASE-11-REPORT.md`, `audits/phase11/remaining-blockers.csv` and `audits/phase11/files-changed.json`.

**Historical unpublished completion build (2026-11-06):** All 102 remaining destinations reviewed; 100 received new source-backed content, Balbalasang retained its verified notes, and Pinipisakan remains audit-only. There are 223 sitemap-ready destinations and 47 pending. The 315-URL sitemap contains 223 destinations, 87 guides and five other pages. All 55 tests pass; 0 broken internal links/assets. 25 photo replacements are verified; 269/270 destination images are usable. No SEO work has been deployed. Read `audits/completion/COMPLETION-REPORT.md`, `audits/completion/editorial-report.csv` and `audits/completion/remaining-blockers.csv`.

**Historical unpublished Phase 4 build (2026-11-06):** 270 destinations, 168 ready for sitemap inclusion and 102 pending review. The sitemap contains 260 URLs: 168 destinations, 87 province/area guides and five other pages. All 20 newly enriched guides qualified using 31 source URLs. Balbalasang Eco-Village remains pending because its existing national-park photograph does not establish a village depiction; no verified licensed replacement was found. All 46 tests pass. No SEO phase work has been deployed. See `audits/phase4/PHASE-4-REPORT.md`, `audits/phase4/batch-editorial-report.csv` and `audits/phase4/files-changed.json` for the historical Phase 4 evidence.

Live website: https://lakbay.online/

Deployed to the existing Hostinger Premium plan on 2026-11-05. Both the apex and www addresses serve HTTPS. HTTP redirects to HTTPS. The old chatgpt.site deployment remains available.

## Content

270 unique destinations and 284 unique accommodation listings. The current photo audit finds 269 usable destination photographs and one tiny placeholder (Tarangban); 279 accommodation listings have photographs and five remain pending. Destination photo reuse permissions need review for 42 retained images, and two additional image-identity cases remain unresolved. See the SEO audit rather than assuming that every assigned image is usable or openly licensed.

The programmatic SEO implementation is prepared locally and has **not been deployed**. It retains all 270 destination routes and 87 province/area directory pages. Phase 2 audited all 161 original review pages and the 87 collections, then enriched the first 20 destinations. Its completed sitemap contained 221 URLs with 129 ready destinations and 141 pending. Phase 3 improved the next 20; 19 qualified, reaching 240 sitemap URLs, 148 ready destinations and 122 pending. Phase 4 improved the next 20, reaching 260 URLs, 168 ready and 102 pending. All earlier sitemap entries remain. Existing indexable pages retain their indexing settings; new incomplete pages default to `noindex,follow`. The local Boracay homepage banner draft is preserved.

Read `audits/PROGRAMMATIC-SEO-REPORT.md`, `audits/destination-editorial-review.csv` and `audits/destination-source-links.json` before publishing.

For current results, read `audits/phase12/PHASE-12-REPORT.md` and `audits/phase12/detailed-audit.csv`. Phase 11 reports are historical. Completion reports remain historical. Phase 4 reports are historical. Earlier phase reports and frozen baselines preserve preceding batches' evidence. Search Console metrics are unknown; priority scores use existing homepage prominence, completeness and traveler usefulness. All 102 previously pending pages have been reviewed; 47 remain blocked by specific evidence or image issues. Approved pages also disclose optional facts still needing confirmation.

## Accounts

The static site uses Supabase Auth and its Data API. Only the public anon key is bundled. Private rows are protected by database row-level security; admin membership is stored in `lakbay_admins` and cannot be granted through user metadata. Trip saves use the revision-checking `lakbay_save_profile` RPC.

Supabase's Site URL is https://lakbay.online. Exact redirect URLs are https://lakbay.online/index.html and https://www.lakbay.online/index.html.

**Remaining account setup:** Supabase currently uses its restricted built-in email service. Configure a production SMTP sender before offering email sign-in to general visitors. End-to-end email delivery and login have not been tested. No owner administrator has been enrolled. Existing private accounts and browser-saved trips from the previous host have not been copied; keep the old website available for access/export.

## Build and preview

Use Node.js 22 or later. Run `npm ci`, set `SITE_URL=https://lakbay.online`, `SUPABASE_URL=https://gvrvgkrigpfeawfzopku.supabase.co`, and `SUPABASE_PUBLISHABLE_KEY` to this project's public anon/publishable key, then run `npm run build`. Never use a service-role or secret key. `npm run dev` serves the built `dist` folder on http://127.0.0.1:5092/.

`npm run build` runs the shared static page generator automatically. `npm run seo:audit` checks the catalog and decodes destination images; `npm run seo:generate` refreshes generated HTML and editorial reports. `npm test` runs the SEO/HTTP and account-adapter tests against `dist`; build before testing. Set `PORT` to use another preview port. Preview serving mirrors the Hostinger redirect rules and returns actual 404 responses for unknown URLs.

The destination catalog remains in `public/data.js` and `public/destinations-catalog.js`. Edit reusable page markup in `lib/destination-seo.cjs`, not generated HTML. Add verified sources, practical-field statuses and photo credits in the existing registries. The generator refuses to overwrite a page when its core introduction, access guidance or tip differs from the catalog; reconcile custom copy explicitly before regeneration. Keep the original baseline audit for route and content regression checks. To refresh external source reachability, run `node scripts/audit-destination-sources.cjs`; HTTP restrictions/timeouts are recorded separately from 404/410 responses. A successful request does not verify the accuracy of the page's travel claims.

Phase 2 content is additive in `public/editorial-enrichment.js` and rendered by `lib/editorial-content.cjs`. Original catalog prose and SEO metadata are retained. `audits/phase2/enrichment.json` records the evidence and verification gaps; restricted/index-only corroboration is kept separate from fully read primary sources. The initial research merge and integration scripts prepare this first batch; future batches need their own reviewed evidence and baseline rather than overwriting this audit. Run `node scripts/audit-phase2.cjs` for the ranked 161-row report and `node scripts/validate-phase2.mjs` after building to validate the current sitemap and province collections. `--before` validates the frozen original sitemap. Existing phase-specific tests intentionally pin the completed batch size and URL delta.

Phase 3 extends that registry with the next 20 reviewed records and keeps the completed Phase 2 notes. Its explicit approval/blocking fields prevent unresolved core evidence issues from being promoted merely by adding prose. `scripts/merge-phase3-research.cjs` composes the existing Phase 2 evidence plus the reviewed Phase 3 research; do not rerun the older Phase 2 merge alone, which would discard later notes. The validator is shared: set `LAKBAY_AUDIT_PHASE=phase3` before running `node scripts/validate-phase2.mjs` to save current evidence under `audits/phase3`; use `--before` for the frozen 221-entry starting sitemap. Phase 3 regression tests preserve the other 250 destination HTML files, all destination metadata/URLs and the earlier approved guides. Keep both historical baselines with the source.

Phase 4 uses the shared serializer `lib/editorial-script.cjs`. `scripts/merge-phase4-research.cjs` composes the frozen 40-note baseline with the new 20 reviewed records, giving 60 additive notes. Keep every historical baseline and do not run an older merge that would discard later work. Set `LAKBAY_AUDIT_PHASE=phase4` before running the shared `scripts/validate-phase2.mjs`; its `--before` option validates the frozen 240-URL starting sitemap. `scripts/report-phase4.cjs` regenerates the batch report. Phase-specific tests validate historical snapshots and later changes separately.

Only after explicit deployment authorization, upload the contents of `dist` to the site's `public_html`, including `.htaccess`. Archive entries must put `index.html` at their root. The deployed release archive is stored outside `public_html` in Hostinger's file root. Future releases must preserve user data in Supabase.

## Verification

- All 68 local tests pass (`npm test`): the prior 63 plus five Phase 12 checks. All 316 local sitemap URLs validate; all 224 approved pages and all 270 destination HTML outputs remain unchanged. Private/incomplete sitemap exclusions and the prepared legacy accommodation redirect are tested. Actual production results remain separate: 224 approved URLs eligible, 843 first-party references resolved, one outstanding sitemap 404.
- Actual Supabase checks confirmed public corrections are reachable and unauthenticated private profile/admin reads return 401.
- Fourteen live page, script, metadata, and photo checks pass; see `.hostinger/live-checks.json`. Photos are compared by decoded content because Hostinger recompresses images.
- Live browser checks confirmed destination search, Mayon Discover's three hotel photographs, contact/Google Maps links, and the sign-in form.
- Previous accommodation work retained all 270 destination assignments with no duplicate properties within a destination. Its production release checked 279 accommodation photographs; this SEO change does not add or reassign accommodation records.

DNS baseline and deployment target are in `.hostinger`. No email records or nameservers were removed. Local migration files and the release archive are also backed up at `F:\LakbayHostinger`.

## Completion batches 5–10 (local only)

The additive registry now contains 161 records. Run `scripts/prepare-completion.cjs <phase>` only for the original incremental workflow; frozen baselines must not be overwritten. `scripts/merge-completion-batch.cjs <phase>` composes that phase's baseline and reviewed research; do not run older merges over later completed work. Six checkpoints are saved under `audits/phase5` through `audits/phase10`. The latest validation uses `LAKBAY_AUDIT_PHASE=phase10` with `scripts/validate-phase2.mjs`. `scripts/report-completion.cjs` refreshes the consolidated editorial report, per-page blockers, duplicate audit and changed-file inventory. 55 tests are passing (46 retained plus nine completion checks). No production deployment or sitemap submission is authorized.

## Phase 11 review and live audit

Do not rerun older merge/report scripts over the current release. `scripts/audit-phase11-production.cjs` performs read-only live checks and records actual failures. `scripts/integrate-phase11.cjs` applies the frozen 47-record research decisions, preserving the approved 223 outputs. After a build, set `LAKBAY_AUDIT_PHASE=phase11` and run `scripts/validate-phase2.mjs`; run the full tests before `scripts/report-phase11.cjs`. No production deployment or Search Console submission is authorized. The optional lastmod remains absent rather than advertising a build date as a substantive content update.

## Phase 12 blocker-priority audit

Do not rerun old content merges or report generators over newer verified work. `scripts/prepare-phase12-priorities.cjs` derives a reproducible internal-link/ease heuristic; `scripts/write-phase12-audit.cjs` creates the complete 46-row evidence/manual-action audit. Set `LAKBAY_AUDIT_PHASE=phase12` before running the shared production or local validator. `scripts/audit-production-references.cjs` checks public first-party targets read-only. Run tests, then `scripts/report-phase12.cjs`. Nothing in this audit authorizes production publishing, rights-holder outreach or Search Console submission.

### Production AdSense

Set `LAKBAY_ADSENSE=1` and `SITE_URL=https://lakbay.online` when building for Hostinger to retain the live AdSense script. Ordinary local builds omit the script for offline development and editorial snapshot tests. The deployed HTML is in `audits/lakbay_adsense_4109344249041101.zip`.
