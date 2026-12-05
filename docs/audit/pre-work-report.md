# Pre-work report: chaystore.com (Phase 0-1, read-only)

Date: 2026-12-05. Sources: Google Search Console API, AdSense API (via Composio), local production build.

## Site
Static Astro 5 content site (US tea guides), Cloudflare Pages, 46 pages. No auth, database, payments or API. Monetization: AdSense (code + ads.txt + meta present), affiliate links off.

## Top problems
| # | Severity | Problem | Evidence |
|---|---|---|---|
| 1 | S1 | Homepage not indexed | URL Inspection: Crawled - currently not indexed (last crawl 2026-10-27) |
| 2 | S1 | 45 sitemap URLs, 0 indexed | GSC Sitemaps report, last downloaded 2026-11-20 |
| 3 | S1 | Most guides discovered or unknown, not indexed | Inspection: iced tea unknown; chai + green-tea hub discovered-not-indexed |
| 4 | S2 | Domain history: Google still knows old spam URLs (/author/wp/feed/, /nike-fslite-ghi-xanh) pointing to homepage | URL Inspection referringUrls |
| 5 | S2 | www host received more pageviews than apex | AdSense 30d: www 21 vs apex 7 pageviews; 301 now deployed, unverified live |
| 6 | S2 | No ad impressions | AdSense 30d: 0 impressions; site approval status unknown |
| 7 | S3 | No traffic data to protect | GSC 28d: 1 query, 2 impressions, 0 clicks |

## Not checked
Live site in a browser (no Chrome here), Cloudflare analytics (connection pending), field Core Web Vitals, status codes of old spam URLs, full Page indexing export, competitors (needs paid Apify/Ahrefs approval).
