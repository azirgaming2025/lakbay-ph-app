# Lakbay Philippines

Static Philippine destination guides, accommodation listings and a trip planner for https://lakbay.online/.

## Verified checkpoint — 22 November 2026

- 284 destination records; 87 province/area guides.
- 81 published articles, including the newly verified Sampaloc Lake, Baclayon Church and Baler museum guides.
- Expansion commission: 2,000 new guides. Fifteen are written and published; 1,985 still need research, writing and publication.
- Local sitemap: 558 canonical URLs. Verified production sitemap: 564 URLs, including six production-only URLs absent from this source snapshot.
- 150 post-publication tests pass locally, zero fail. The preceding 141-test source checkpoint passed GitHub Actions; commit/run-specific evidence is recorded in the audit files. No Google indexing or ranking result is asserted.

The source and three new guides are saved on branch `content/researched-guides-20261121` in draft pull request https://github.com/azirgaming2025/lakbay-ph-app/pull/1. The three guides were published to lakbay.online through an eight-file additive release on 22 November 2026; see `audits/seo-expansion-004-20261122/publication-record.json`. The preceding source commit passed GitHub Actions. A hash-verified source backup is on `F:/LakbayHostinger/github-source-20261122`.

The local build is not a complete replacement for the live website. Production has newer edits and six extra routes. Use a fresh production capture and scoped additive release; do not deploy the entire `dist` folder over production.

## Build and test

Requires Node.js 22 or later. Run `npm ci`, set `SITE_URL`, `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, then run `npm run build` and `npm test`. `LAKBAY_ADSENSE=1` retains the existing AdSense loader during a production build. Use only a browser-safe Supabase publishable/anon key; never a secret or service-role key.

For offline-account CI testing only, use `SITE_URL=https://lakbay.online`, `SUPABASE_URL=https://ci-example.supabase.co`, `SUPABASE_PUBLISHABLE_KEY=sb_publishable_ci_dummy_not_a_live_credential` and `LAKBAY_ADSENSE=1`. This configuration cannot provide live account access and must not be deployed.

`npm run dev` serves `dist` at http://127.0.0.1:5092/. Unknown paths return actual 404 responses. The GitHub quality workflow builds and tests; it does not deploy, generate content, call a paid model or submit Search Console indexing requests.

## Architecture and editorial work

Vanilla HTML/CSS/JavaScript; build-time static HTML from shared templates. esbuild bundles the Supabase browser client. Hostinger serves static files with `.htaccess`; Supabase supplies account authentication and private account/trip data with row-level security.

Destination records and images live in `public/`. Reusable destination and article templates are in `lib/`. Article manuscripts are in `lib/article-manuscripts/`; registry modules define the route, reader intent, metadata, references, linked destinations and credited pictures.

Every commissioned new guide needs its own useful reader question, 2,500 prose words, traceable evidence, declared limits, authentic licensed images, unique metadata, correct canonicals and passing regressions. Do not copy paragraphs, swap place names into bulk templates, invent prices/schedules or turn missing optional information into a blanket noindex rule.

Run `node scripts/check-expansion-ledger.cjs` to reconcile commissioned, written and published counts. The persistent ledger is `audits/seo-expansion-2000-20261121/project-status.json`. The fourth source-reviewed set is in `audits/seo-expansion-004-20261122/`. Frozen audit snapshots support historical regression tests; their old production observations are not current production status.

## Accounts and deployment

Credentials, live account configuration, deployment archives, local account data and hosting connection files are excluded from the source import. Copying source into GitHub does not migrate the Supabase database or account rows. Never store private keys or hosting credentials in a commit.

The last recorded operational setup still needs a production SMTP sender and end-to-end public email sign-in checks. Do not infer account delivery health from static regression tests.

The earlier local README is preserved as `docs/archive/README-before-github-20261121.md`; its historical counts and deployment notes are superseded by this checkpoint. The repository's original introductory README is retained separately in its initial commit.
