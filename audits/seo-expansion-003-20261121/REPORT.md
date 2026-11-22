# Two researched guides and GitHub source preparation

Manuscripts researched 21 November 2026; repository preparation continued 22 November 2026, Asia/Shanghai.

## Actual progress

The 2,000-page commission remains partially complete. Twelve new guides are written (30,000 prose words); ten of those are published. The two guides in this set are prepared locally and are not yet on lakbay.online. There are 1,988 still to write and 1,990 still to publish. No unattended writing task is running.

| New guide | Reader purpose | Prose words |
| --- | --- | --- |
| Santo Niño Cebu: Basilica, Museum and Pilgrimage Guide | Distinguish devotional, museum and marker visits and plan around living worship. | 2,500 |
| Mount Samat, Bataan: Memorial and Museum Planning Guide | Separate wartime history, memorial construction and dated museum announcements; prepare precise access questions. | 2,500 |

Routes:

- `/articles/santo-nino-cebu-basilica-pilgrimage-museum-markers-guide.html`
- `/articles/mount-samat-bataan-memorial-colonnade-museum-guide.html`

Each uses an existing authentic photograph rechecked against current Commons metadata and the displayed local file. Credits: LMP 2001 (Cebu façade), Maningsambale (Mount Samat colonnade); both CC BY-SA 4.0. Photographs are credited in the rendered pages. No new private photo permission is claimed.

## Verification

- Working folder: 140 tests passed, zero failed.
- Separate GitHub source copy: 140 tests passed, zero failed, after adding missing historical fixtures to the source import.
- 564 local HTML pages; 1,139 distinct first-party resource targets; zero broken local links/assets.
- 78 local articles; no duplicate article titles/descriptions or copied paragraphs detected. Highest seven-word-sequence Jaccard comparison for either new guide: 0.0001984. This is a local comparison, not search-engine spam certification.
- All 76 older article outputs and unrelated local HTML remain byte-identical. Only the hub, the two parent destination backlinks and two new article routes change.
- New pages: direct local HTTP 200, proper unknown-route 404, unique metadata, self-referencing canonical, one H1, complete crawlable prose, working anchors, Article wordCount and breadcrumb JSON-LD, credited usable images and appropriate internal links.
- Local sitemap has 555 URLs: 281 destination, 87 province/area, 103 itinerary, 78 article and six other URLs. Three existing destination holds remain excluded by the existing local policy.
- Last verified production sitemap remains 559 URLs. It includes six URLs absent from the source snapshot; do not replace production wholesale. No deployment or Search Console action occurred in this work.

An early test invocation overlapped an unfinished build and was discarded; testing after build completion passed. The first isolated import test exposed omitted historical fixtures; those were restored without changing the quality assertions. The final isolated test run passes all 140 tests.

## Evidence limits

Sources and their verification methods are recorded in `source-review.json`; Commons image evidence is in `media-review.json`. Mount Samat's 2025 planned museum opening is not presented as verified current access. The NHCP Death March starting-points passage was checked through the current indexed primary excerpt; direct full-body retrieval timed out. Current fees, live transport services, special opening arrangements, elevator and room access are not claimed verified. Observation exercises and booking questions are original editorial recommendations, not accounts of a personal visit.

Topic search volumes and performance data are unknown. No rankings, impressions, indexing or traffic forecasts are invented.

## Source repository

Target: private `azirgaming2025/lakbay-ph-app`, review branch `content/researched-guides-20261121`. Its original main branch contained only a README. The prepared import includes application source, public assets, database schema/migrations and the frozen fixtures needed for the full regressions. It excludes hosting credentials, `.env`, live account configuration, account rows, deployment archives and node_modules.

The SHA-pinned GitHub quality workflow uses dummy account configuration, read-only token permissions and no deployment step. The source README and AGENTS.md explain the content workflow, scope and production preservation rules. Successful GitHub upload and workflow status must be recorded separately after verification; preparation is not proof of an uploaded commit.

Existing locked dependencies report 14 npm audit advisories (13 moderate, one high). This source/content change does not automatically change package versions or claim the dependency audit is clean.

## Verified repository checkpoint — 22 November 2026

Source commit `7d85e4824100a57d911f11c2909dbcad7d50379d` is pushed in [draft PR #1](https://github.com/azirgaming2025/lakbay-ph-app/pull/1). [GitHub Actions run 45023690397](https://github.com/azirgaming2025/lakbay-ph-app/actions/runs/45023690397) succeeded: 140 tests passed, zero failed, followed by a successful expansion-ledger check. The original main commit remains unchanged. Evidence is recorded in `github-verification.json`.

Both guides passed actual desktop and 390-pixel mobile browser checks: every article image loaded and neither page overflowed horizontally. The temporary viewport override was reset. Results are in `browser-validation.json`; the screenshot is explicitly a local preview.

All 2,469 source files in the tested source commit were copied to `F:/LakbayHostinger/github-source-20261122` and individually SHA-256 verified. Subsequent checkpoint reports are copied separately. The two articles remain unpublished: 12 written, ten published, 1,988 still to write and 1,990 still to publish. No production upload, merge or indexing request occurred.
