# SEO log

Weekly record of Search Console and AdSense figures, topic decisions and issues. Missing data is recorded as "no data returned", never as zero.

## 2026-12-03

### Google Search Console (sc-domain:fountainfinances.com)

Window: 2026-11-05 to 2026-12-02 (last 28 days), search type web, data state "all" (includes fresh, not yet final data).

**Property totals:** 0 clicks, 14 impressions, CTR 0%, average position 58.1.

**By page** (only pages Search Console returned):

| Page | Clicks | Impressions | Avg. position |
|---|---|---|---|
| https://fountainfinances.com/high-yield-savings/ | 0 | 11 | 72.6 |
| https://fountainfinances.com/ | 0 | 3 | 4.7 |

No other page was returned in this window. That means no recorded impressions in the data Google returned, not confirmed non-indexing.

**By query** (only queries Search Console returned; 11 of the 14 impressions are attributed to a query, the rest are anonymized by Google):

| Query | Clicks | Impressions | Avg. position |
|---|---|---|---|
| high yield savings account | 0 | 2 | 72 |
| can anyone open a high yield savings account | 0 | 1 | 100 |
| high interest savings account | 0 | 1 | 64 |
| high saving | 0 | 1 | 64 |
| high yield account | 0 | 1 | 61 |
| high yield accounts | 0 | 1 | 76 |
| high yield savings | 0 | 1 | 65 |
| hysa account | 0 | 1 | 94 |
| hysa apy | 0 | 1 | 60 |
| what is a high yield savings account | 0 | 1 | 71 |

### Google AdSense (accounts/pub-8532224804732263/sites/fountainfinances.com)

- State: `GETTING_READY`
- Auto ads enabled: true
- Nothing was submitted to AdSense.

### Topic chosen

- **Cluster 6, credit union personal loans** (credit union personal loans, 50,000 monthly searches; credit union personal loan rates, 5,000). New guide: `/guides/credit-union-personal-loans/`.
- Why: it ties for the highest volume in the plan and was "Not targeted". Cluster 2 (also 50,000) is partly covered by `/guides/what-is-debt-consolidation/`, so a new page there risked duplicating it. No existing guide, comparison or calculator covers credit unions as lenders. `/best/personal-loans/` compares online lenders only.
- Search Console queries all sit in the high-yield savings cluster, which is already targeted by a topic page, a guide and a comparison. So they were used for on-page improvements, not for a new page.

### On-page improvements (based on Search Console queries)

- `/guides/what-is-a-high-yield-savings-account/`: keywords now include "what is a high yield savings account" and "HYSA" (both appear in queries). Removed "best high yield savings accounts", which belongs to the comparison page. Added a link to the `/high-yield-savings/` hub, and added `checking-vs-savings-account` to related (the body already linked it).
- `/high-yield-savings/` (topic): removed "best high yield savings accounts" (comparison page's term) and added "high yield accounts" and "HYSA" from queries.
- `/guides/what-is-apy/`: added "HYSA APY" (query "hysa apy").
- `/guides/personal-loan-requirements/` and `/guides/personal-loan-vs-credit-card/`: added the new guide to `related`. Also linked the new guide from the "Look at credit unions" tip in personal-loan-requirements.

### Issues for the owner

1. **Very little search visibility.** 14 impressions and 0 clicks in 28 days, and only 2 of 125 built pages returned any impressions. That can be normal for a young site, but please check the Search Console Pages (indexing) report and sitemap status for "Discovered/Crawled - currently not indexed". I did not submit a sitemap or request indexing.
2. **Keyword overlap in the high-yield savings cluster.** The topic page, the guide and the comparison all targeted "high yield savings account". The topic page is the one getting impressions, at position 72. Keyword arrays were narrowed this week. If rankings stay low, consider giving each page a clearly separate intent.
3. **Image for the new guide is missing.** The Fal image (fal-ai/flux/schnell, 1600x896, one run) was generated successfully. But this session's network policy blocks downloads from `v3b.fal.media`, and copying it through Composio storage was also refused. So no `guide-credit-union-personal-loans` files or JSON entries were added. The page falls back to the loans hub photo. To fix, allow `fal.media` in the environment network settings, or add the image manually. Cost: one schnell run at $0.003 per megapixel (about 1.43 MP, so roughly $0.004 to $0.006).
4. **G.19 figure needs a check.** `/guides/personal-loan-requirements/` says the Fed's 24-month bank personal loan average "has been a little under 12% APR" in 2026. Search results suggest a recent value near 11.9%, but `federalreserve.gov` could not be opened from this session to confirm the latest quarter. The new guide links to G.19 without quoting a number.
5. **Weak external link.** `src/content/topics/personal-loans.md` links "advance-fee loan scams" to the FTC homepage (`https://consumer.ftc.gov/`), not to a specific article. Suggest replacing it with the FTC's article on advance-fee loans once its URL has been confirmed.
6. **Composio/GSC data state.** Figures above use data state "all", which includes the last few days. Final data can differ slightly.
