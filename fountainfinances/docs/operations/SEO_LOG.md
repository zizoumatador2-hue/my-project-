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

## 2026-12-10

### Google Search Console (sc-domain:fountainfinances.com)

Window: 2026-11-12 to 2026-12-09 (last 28 days), search type web, data state "all" (includes fresh, not yet final data).

**Property totals:** 0 clicks, 14 impressions, CTR 0%, average position 58.1.

**By page** (only pages Search Console returned):

| Page | Clicks | Impressions | Avg. position |
|---|---|---|---|
| https://fountainfinances.com/high-yield-savings/ | 0 | 11 | 72.6 |
| https://fountainfinances.com/ | 0 | 3 | 4.7 |

No other page was returned. That means no recorded impressions in the data Google returned, not confirmed non-indexing.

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

These figures are identical to last week's even though the window moved forward 7 days. That suggests every recorded impression falls between 2026-11-12 and 2026-12-02, and no new impressions were recorded from 2026-12-03 onward. That last stretch includes days Google may not have finished processing.

**Sitemaps (read only):** `https://fountainfinances.com/sitemap-index.xml`, last submitted 2026-11-15, last downloaded by Google 2026-12-09, 0 errors, 0 warnings, 117 URLs submitted. The API's "indexed" field reads 0. Google no longer reliably fills in that field, so it is not proof that no pages are indexed. Check the Pages report in the Search Console UI.

### Google AdSense (accounts/pub-8532224804732263/sites/fountainfinances.com)

- State: `GETTING_READY` (unchanged)
- Auto ads enabled: true
- Nothing was submitted to AdSense.

### Topic chosen

- **Cluster 4, fixed-rate personal loans** (personal loan fixed rate, 5,000; personal loans with fixed interest rates, 5,000). New guide: `/guides/fixed-rate-personal-loans/`.
- Why: after clusters 1 and 6 were targeted, cluster 4 has the highest combined volume (about 10,000) of the clusters marked "Not targeted". Cluster 2 (50,000) is still only partly targeted, but `/guides/what-is-debt-consolidation/`, `/guides/personal-loan-vs-credit-card/` and `/guides/how-to-pay-off-credit-card-debt/` already cover it, so a new page there would duplicate them. Clusters 8 and 9 have lower volume. The only existing coverage of fixed rates is a two-line section in `/guides/what-is-apr/`, which now links to the new guide.
- Search Console queries again all sit in the high-yield savings cluster, which is already targeted, so they were used for on-page fixes instead.
- Figures: the Federal Reserve G.19 average of 11.90% for 24-month bank personal loans (August 2026 survey), CFPB guidance on installment loans and fixed vs. variable rates, and Regulation Z section 1026.18 variable-rate disclosures. The arithmetic uses `src/lib/finance.ts` (`loanSummary`, `amortizedPayment`).
- Image: fal-ai/flux/schnell, 2 runs. The first had garbled numbers on a wall calendar and was discarded. The second is clean and is used as `guide-fixed-rate-personal-loans`. Each run was 1600x896, about 1.43 MP at $0.003 per MP, so about $0.0043 each and roughly $0.009 in total.

### On-page improvements

- `/high-yield-savings/` (topic, gets 11 of the 14 impressions): added an FAQ answering the query "can anyone open a high yield savings account" (position 100), based on the federal Customer Identification Program rule (31 CFR 1020.220). Updated date set to 2026-12-10.
- `/best/high-yield-savings-accounts/` (comparison): replaced "high interest savings account" with "compare high yield savings accounts" in keywords. That reduces overlap with the topic page, which is the one getting impressions for that query (last week's issue 2).
- `/personal-loans/` (topic): `guides` now lists personal-loan-requirements, fixed-rate-personal-loans and credit-union-personal-loans. Before, it listed none of the three newest loan guides. Also fixed last week's issue 5: the "advance-fee loan scams" link now points to the FTC article "What To Know About Advance-Fee Loans" instead of the FTC homepage.
- `/guides/what-is-apr/`: added a contextual link to the new guide in the fixed vs. variable section and added it to `related`.
- `/guides/personal-loan-requirements/`: added the new guide to `related`.

### Issues for the owner

1. **Search visibility is still very low and flat.** 14 impressions and 0 clicks, the same as last week. Only 2 of 127 built pages have any impressions. Please open the Search Console Pages (indexing) report and look for "Discovered - currently not indexed" or "Crawled - currently not indexed". I did not request indexing or resubmit the sitemap.
2. **Sitemap is complete; indexing is the open question.** Google last read 117 submitted URLs. The local build's sitemap now has 118 (the 117 plus the new guide), and the other 9 built pages are utility pages such as 404 and newsletter or contact steps. So the sitemap is not the problem. The open question is why Google records impressions for only 2 URLs (see issue 1).
3. **Resolved: last week's G.19 figure.** The 11.90% value for August 2026 matches the "a little under 12%" wording in `/guides/personal-loan-requirements/`. It was confirmed through search results for the Fed release and FRED series TERMCBPER24NS. `federalreserve.gov` itself still cannot be opened from this session (DNS blocked by the network policy).
4. **Resolved: last week's image download problem.** `v3b.fal.media` downloads worked this session. The guide from last week (`credit-union-personal-loans`) still has no original image and uses the loans hub photo. Adding one was outside this week's two-image limit.
5. **Resolved: last week's FTC homepage link.** It now points to the specific article (see above).
6. **Composio/GSC data state.** Figures use data state "all". Final data can differ slightly.

## 2026-12-17

### Google Search Console (sc-domain:fountainfinances.com)

Window: 2026-11-19 to 2026-12-16 (last 28 days), search type web, data state "all" (includes fresh, not yet final data; Google reports the first incomplete date as 2026-12-15).

**Property totals:** 0 clicks, 15 impressions, CTR 0%, average position 63.3.

**By page** (only pages Search Console returned):

| Page | Clicks | Impressions | Avg. position |
|---|---|---|---|
| https://fountainfinances.com/guides/student-loan-repayment-options/ | 0 | 6 | 75.2 |
| https://fountainfinances.com/ | 0 | 5 | 19.0 |
| https://fountainfinances.com/high-yield-savings/ | 0 | 4 | 100.8 |

No other page was returned. That means no recorded impressions in the data Google returned, not confirmed non-indexing.

**By query** (only queries Search Console returned; 11 of the 15 impressions are attributed to a query, the rest are anonymized by Google):

| Query | Clicks | Impressions | Avg. position |
|---|---|---|---|
| loan repayment | 0 | 3 | 78.7 |
| student repayment | 0 | 2 | 74 |
| student loans repayment | 0 | 1 | 67 |
| a high yield savings account | 0 | 1 | 97 |
| can anyone open a high yield savings account | 0 | 1 | 100 |
| fountain loans | 0 | 1 | 50 |
| hy savings | 0 | 1 | 96 |
| hysa account | 0 | 1 | 110 |

**By date:** impressions were recorded on 2026-11-26 (1), 11-28 (2), 11-30 (1), 12-10 (2), 12-13 (2), 12-14 (4) and 12-15 (3). Every other day in the window returned 0 impressions in Google's date breakdown. New impressions resumed from 2026-12-10, after none were recorded from 12-03 to 12-09 (last week's observation). The student loan guide is new in the data this week.

### Google AdSense (accounts/pub-8532224804732263/sites/fountainfinances.com)

- State: `GETTING_READY` (unchanged)
- Auto ads enabled: true
- Nothing was submitted to AdSense.

### Topic chosen

- **Cluster 9, personal loans for student loans** (personal loans for student loans, 5,000; related variant, 500). New guide: `/guides/personal-loans-for-student-loans/`.
- Why: of the clusters still "Not targeted", cluster 8 (down payment loans) has similar volume, but cluster 9 is the only one that matches queries already getting impressions: 6 of this week's 15 impressions went to `/guides/student-loan-repayment-options/` for "loan repayment", "student repayment" and "student loans repayment". The new page targets a different intent (paying off student loans with a personal loan) and does not duplicate the repayment guide, whose refinancing section is two bullets and now links to it. Cluster 7 (personal loan terms) has lower volume and is partly covered by the term table in `/guides/fixed-rate-personal-loans/`.
- Figures and sources: 2026-27 Direct Loan rates (6.52% undergraduate, 8.07% graduate unsubsidized, 9.07% PLUS) from the Department of Education's annual notice (Federal Register 2026-18493) and StudentAid.gov; Fed G.19 11.90% for 24-month bank personal loans (August 2026); CFPB on losing federal benefits when consolidating privately; StudentAid.gov on no prepayment penalty and the consolidation rate rule; IRS Publication 970 on the $2,500 interest deduction and refinanced loans. Arithmetic uses `src/lib/finance.ts` (`loanSummary`). Confirmed through WebSearch; `fsapartners.ed.gov` and `itap1.for.irs.gov` could not be opened directly (DNS blocked by the network policy).
- Image: fal-ai/flux/schnell, 1 run (1600x896, about 1.43 MP at $0.003 per MP, so about $0.004). The result was clean, with no text or artifacts, so no second run was needed. Cropped to 1600x900 and 800x450 WebP.

### On-page improvements

- `/guides/student-loan-repayment-options/` (6 impressions): added a contextual link from the refinancing section to the new guide and added it to `related`. Checked the worked example ($32,000 at 6% over 10 years: $355.27/month, $10,631.87 interest; $100 extra pays off in 87 months and saves about $3,107) with `finance.ts`; the page's figures are correct. Keywords already include "student loan repayment", so no change there to avoid stuffing.
- `/student-loans/` (topic): `guides` now lists the new guide (before it listed only 2 guides). Updated date set to 2026-12-17.
- `/personal-loans/` (topic): added the new guide to `guides`.
- `/guides/fixed-rate-personal-loans/`: added the new guide to `related`.
- `/high-yield-savings/`: reviewed. Its queries ("hy savings", "hysa account", "a high yield savings account") are already covered by its keywords and FAQ from last week; no change made.

### Issues for the owner

1. **Search visibility is still very low.** 15 impressions, 0 clicks in 28 days; only 3 of 128 built pages have any impressions. Please check the Search Console Pages (indexing) report for "Discovered/Crawled - currently not indexed". I did not request indexing or resubmit the sitemap.
2. **High-yield savings rankings slipped.** The `/high-yield-savings/` topic's average position moved from 72.6 last week to 100.8 (4 impressions vs. 11). The sample is tiny, so this may be noise, but keep an eye on it.
3. **Brand query.** "fountain loans" showed once at position 50. The homepage averages position 19 overall. Nothing to fix on-site, noted for context.
4. **Missing original image (carried over).** `/guides/credit-union-personal-loans/` still uses the loans hub photo, not an original image. Not fixed this week because of the image limit.
5. **Network policy.** `fsapartners.ed.gov`, `itap1.for.irs.gov` and `federalreserve.gov` could not be opened directly from this session. Figures were confirmed through search results that quote those pages. Allow those domains if you want direct verification.
6. **Composio/GSC data state.** Figures use data state "all". Final data can differ slightly.

## 2026-12-31

No weekly article entry or commit exists for 2026-12-24 on this branch (see issue 2).

### Google Search Console (sc-domain:fountainfinances.com)

Window: 2026-12-03 to 2026-12-30 (last 28 days), search type web, data state "all" (Google reports the first incomplete date as 2026-12-30).

**Property totals:** 0 clicks, 16 impressions, CTR 0%, average position 63.3.

**By page** (only pages Search Console returned; page rows add up to more than the property total because Google counts them per page):

| Page | Clicks | Impressions | Avg. position |
|---|---|---|---|
| /guides/student-loan-repayment-options/ | 0 | 9 | 69.7 |
| / | 0 | 4 | 20.8 |
| /high-yield-savings/ | 0 | 4 | 77.8 |
| /best/ | 0 | 2 | 4.5 |
| /guides/ | 0 | 2 | 5.5 |
| /online-banks/ | 0 | 2 | 6.5 |
| /banking-fees/ | 0 | 1 | 6 |
| /calculators/credit-card-payoff/ | 0 | 1 | 9 |
| /cds/ | 0 | 1 | 4 |
| /guides/how-to-avoid-overdraft-fees/ | 0 | 1 | 10 |
| /guides/how-to-remove-pmi/ | 0 | 1 | 10 |
| /guides/sinking-funds/ | 0 | 1 | 7 |

12 pages were returned, up from 3 in the last report.

**By query** (11 of the 16 impressions are attributed to a query, the rest are anonymized by Google):

| Query | Clicks | Impressions | Avg. position |
|---|---|---|---|
| loan repayment | 0 | 3 | 78.7 |
| student repayment | 0 | 2 | 74 |
| student loans repayment | 0 | 1 | 67 |
| payment options for student loans | 0 | 1 | 96 |
| a high yield savings account | 0 | 1 | 97 |
| hy savings | 0 | 1 | 96 |
| hysa account | 0 | 1 | 110 |
| fountain loans | 0 | 1 | 50 |

**Sitemap (read only):** last submitted and downloaded by Google 2026-12-26, 0 errors, 0 warnings, 123 URLs submitted. The API's "indexed" field reads 0, which Google no longer fills in reliably.

**URL inspection (read only, 8 URLs):**

| URL | Google's status |
|---|---|
| / | Submitted and indexed (last crawl 2026-12-14) |
| /guides/student-loan-repayment-options/ | Submitted and indexed (last crawl 2026-12-27) |
| /personal-loans/ | Discovered - currently not indexed |
| /guides/personal-loan-requirements/ | Discovered - currently not indexed |
| /guides/credit-union-personal-loans/ | Discovered - currently not indexed |
| /guides/personal-loans-for-student-loans/ | Discovered - currently not indexed |
| /guides/first-time-home-buyer-guide/ | Discovered - currently not indexed |
| /guides/fixed-rate-personal-loans/ | URL is unknown to Google |

### Google AdSense (accounts/pub-8532224804732263/sites/fountainfinances.com)

- State: `GETTING_READY` (unchanged)
- Auto ads enabled: true
- Nothing was submitted to AdSense.

### Topic chosen

- **Cluster 8, personal loan for a house down payment** (down payment loans, 5,000; personal loan for down payment variants, 500s). New guide: `/guides/personal-loan-for-down-payment/`.
- Why: it has the highest volume of the two clusters still marked "Not targeted" (cluster 7 is 500 plus 500 and is partly covered by the term tables in `/guides/fixed-rate-personal-loans/`). No existing page covers borrowing a down payment. This week's Search Console queries belong to student loans and high-yield savings, both already targeted, so they were used for on-page work.
- Sources: HUD handbooks 4000.1 and 4155.1, HUD's FHA FAQ, CFPB, Fed G.19 (11.90%, August 2026, still the latest quarterly value found), IRS (plan loans, Topic 557), 18 U.S.C. 1014. Fannie Mae's Selling Guide is used for one rule, with no figure. The 7% mortgage rate, 8% plan loan rate, $450 of taxes and insurance and the buyer's income are labeled in the text as assumptions.
- Verification limit: all sources were confirmed through WebSearch, not by opening the pages (network policy). The unsecured-loan wording was seen in HUD's older 4155.1 handbook and in a third-party copy of 4000.1. The search did not return that passage from the current 4000.1 PDF itself.
- Arithmetic uses `src/lib/finance.ts` (`loanSummary`, `principalFromPayment`, `monthsToGoal`).
- Image: fal-ai/flux/schnell, 2 runs at 1600x896 (about 1.43 MP each at the $0.003 per MP rate logged earlier, so roughly $0.009 in total). The first had malformed keys and was discarded. The second is used.

### On-page improvements

- `/guides/student-loan-repayment-options/` (9 impressions): added "payment options for student loans" (a query at position 96) to the keywords in place of the vaguer "student loan options", and used the phrase once in the intro.
- `/guides/first-time-home-buyer-guide/`: contextual link to the new guide where it discusses the source of the down payment, plus `related`.
- `/guides/how-much-house-can-i-afford/`: added the new guide to `related`.
- `/first-time-home-buyers/` (topic): contextual link, and `guides` now also lists the new guide and mortgage-closing-costs.
- `/personal-loans/` (topic): added the new guide to `guides`.

### Issues for the owner

1. **The personal loan pages are not indexed.** Google knows most of them but has not crawled them, and `/guides/fixed-rate-personal-loans/` is unknown to it (table above). New articles in this cluster cannot get search traffic until that changes. Suggested: use Request Indexing in the Search Console UI for `/personal-loans/`, `/guides/personal-loan-requirements/` and `/guides/fixed-rate-personal-loans/`, and work on earning genuine links to the site. I did not request indexing or resubmit the sitemap.
2. **No article on 2026-12-24.** The branch has no weekly article commit for that Thursday. The cause is not visible from the repository.
3. **Sitemap count differs.** Google reports 123 submitted URLs. The build from this branch had 119 before this article. The live sitemap could not be opened from this session, so the difference is unexplained.
4. **Unfamiliar referring pages.** Google lists `uplinke-seo-enhancement.za.com` and `jobsapp.info` as pages that refer to the homepage. They look like link spam. No action was taken.
5. **HUD wording to double-check.** Please confirm the unsecured borrowed funds passage in the current Handbook 4000.1 PDF (see Verification limit above).
6. **Missing original image (carried over).** `/guides/credit-union-personal-loans/` still uses the loans hub photo.
7. **Network policy.** hud.gov, consumerfinance.gov, federalreserve.gov, selling-guide.fanniemae.com, ecfr.gov, freddiemac.com and fountainfinances.com cannot be opened from this session. Allow them for direct source checks and a live page check.
