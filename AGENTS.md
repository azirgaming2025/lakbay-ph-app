# Lakbay editorial and engineering work

Read `README.md` and the expansion ledger at `audits/seo-expansion-2000-20261121/project-status.json` before changing counts or adding routes. Preserve completed work. Written, saved to GitHub, and published to production are different states.

## Architecture and preservation

- Work with the static generator, existing article registry modules and shared templates. Do not rebuild the site or redesign it as part of content work.
- Preserve established destination IDs, canonical URLs, verified descriptions, account/trip features, maps, filters, ads.txt and branding.
- The live website contains edits and routes absent locally. Never deploy the whole generated output over production. A release needs a fresh production capture, a narrow additive manifest, rollback files and post-upload verification.
- Keep credentials, `.env` files, hosting configuration, real browser account configuration and private account data out of Git. CI uses dummy account configuration and must not publish it.

## New guides

1. Inspect existing destination and article registries before selecting a topic. A genuinely different reader question is required; keyword or place-name substitutions are insufficient.
2. Research accessible primary institutional sources and record the actual method and date. Do not describe snippets or old records as a fresh full-page review. Keep a dated announcement separate from current access confirmation.
3. Write the manuscript in `lib/article-manuscripts/`, following the existing modules. The commissioned length is 2,500 prose words, excluding headings, credits, citations and navigation. Do not add filler to satisfy a count. If evidence cannot support a useful distinct guide, retain the topic as unassigned or research-blocked.
4. Do not fabricate fees, timetables, coordinates, photographs, reviews, visits, permission or official access decisions. Optional unresolved details should be honestly omitted or qualified; they are not an automatic reason to noindex otherwise useful pages.
5. Use destination-specific images only after confirming depiction, creator and reuse licence. Record source and licence versions, attribution obligations and modifications. Preserve visible credit links. Never treat public availability or owner approval as third-party copyright permission.
6. Add only complete reviewed manuscripts to the registry. Unassigned target slots never generate empty routes. Link to existing relevant destinations and province guides; verify exact IDs from the catalogue.
7. Check unique titles/descriptions, self canonicals, one H1, HTML content, JSON-LD, crawlable links, photos, direct HTTP and 404 behaviour, and sitemap membership. Preserve older HTML with the frozen regression baselines.
8. Update historical tests only to account for explicitly scoped later additions; do not regenerate frozen evidence to hide a regression. Ensure a clean repository copy includes the historical fixtures those tests read, including `before-pages.json.gz` archives and approved image evidence.
9. Update the ledger with actual written and publication states. Never count a draft, branch, PR or sitemap entry as a production publication or Google indexing result.

## Verification and reporting

Finish the build before starting tests. Run `npm test` and `node scripts/check-expansion-ledger.cjs`. Perform additional checks appropriate to new content or functionality. Stop publication on a critical regression. Keep source/reference and duplication reports persistent.

Use GitHub branches and reviewable changes. The content-quality workflow only builds/tests. It must not enable production deployment, call paid content APIs, generate articles unattended or submit indexing requests. Do not send permission emails or other outreach without explicit authorization.

Report actual written, published and remaining counts, test results, broken resource counts, source limitations and deployment state. Do not claim that a quantity of words/pages guarantees quality, rankings or search-engine approval. Back up finished work to the user's F: drive when available.
