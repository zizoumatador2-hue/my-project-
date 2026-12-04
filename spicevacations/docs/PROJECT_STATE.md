# PROJECT_STATE — spicevacations.com

Updated: 2026-12-04. Read this first in every session.

## Identity
- Site: https://spicevacations.com (Cloudflare Worker `spicevacations`, Astro static + Worker for /api and /go).
- Repo: zizoumatador2-hue/my-project-, production branch `claude/spicevacations-astro-seo-5avt34` (every push deploys via the SpiceVacations GitHub Actions workflow). Work on `review/*` branches; publish only after owner approval.
- Publisher / About page: Christopher Kunz (confirmed by the owner on 2026-12-04 as a real person). Contact: info.christoperkunz@gmail.com (owner-provided).
- AdSense: bouloudninezakaria@gmail.com, pub-8532224804732263. Search Console: sc-domain:spicevacations.com. Bing: imported.

## Current phase
Phase 3 (plan) — waiting for owner approval of the plan in the latest report.

## Done
- Phase 0 tools: Apify (google-search-scraper, keyword metrics), fal.ai (flux/schnell), Claude in Chrome (Search Console, AdSense, Bing), GitHub push. Ahrefs: not connected. Cloudflare: read-only.
- Phase 1: baseline (docs/audit/baseline.md), 25-competitor SERP study (docs/audit/competitors.md).
- Phase 2: keyword file 2026-12-04 (1,425 rows, 0 duplicates, 101 flagged) → docs/keyword-map.csv with clusters and target URLs.
- Earlier: AdSense sexual-content remediation and review request (2026-11-15); 9 hub pages improved; sitemap.xml; CMS login fix (needs GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET); 3 new guides (Valentine's, anniversary, Cancun timing); adults-only guide and Xcaret page retargeted.

## Pending decisions (owner)
- Approve the Phase 3 plan (new pages: Punta Cana adults-only, U.S. all-inclusive, Hawaii explainer; About/Contact update; quick-win titles).
- About page content: which real facts about Christopher Kunz to publish (background, why he runs the site). Nothing will be invented.

## Next step
After approval: create review branch, implement batch 1, run content-report/check/test/build/audit, show preview, publish on approval.
