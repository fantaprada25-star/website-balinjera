# Balinjera: Monthly SEO Report, December 2026

**Site:** www.balinjera.com, kosher Ethiopian restaurant, Kerem HaTeimanim / Carmel Market, Tel Aviv. Hebrew (RTL, default) / English (`?lang=en`).
**Date:** 2026-12-28. **Follows:** [`SEO-AUDIT-2026-11.md`](SEO-AUDIT-2026-11.md).
**Periods:** A = **2026-11-28 → 12-25**, B = **2026-10-31 → 11-27** (28 days each). V = 2026-12-01 → 12-27 (27 days), used for the baseline verdicts and the 1 December pieces. B overlaps the November report's window A by 27 days, so B is largely last month's "after".
**Calendar:** Sigd (9 Nov) is in B. Hanukkah (4–12 Dec) is in A. No year-over-year reading: Search Console data starts on 2026-06-27.
**Scope:** the website only. The business listing's tagged link (`utm_campaign=gbp_listing`) appears only to correct "organic" and home-page figures.
**Sources:** clicks, impressions, CTR and position = Search Console; sessions, engagement and conversions = GA4. They meet only in §2.3. Raw data and notes are in `seo-data/2026-12/` (local only, git-ignored). Derived numbers are printed by `notes/report_numbers.py`, which also replays the step 4 and step 5 scripts; three step 5 figures were computed by hand, as that note states.
**Cell format:** clicks / impressions / CTR / position. A higher position number is worse.

---

## 1. Executive summary

**The cycle stopped at step 5 (opportunities).** The rule "two consecutive verifier refusals on one step stop the cycle" was applied.
- First refusal: 18 points, a few wrong figures and labels, mostly over-stated conclusions.
- Second refusal: 4 points, wording only; every figure was reproduced. The 4 fixes are applied to the note but **not re-verified**.
- **Consequence: this cycle changed no title, meta description, page text or article, deployed nothing, and made no indexing request.** The last release is that of 2026-12-15, made before this run. The site is healthy and unchanged since.

**Bad news.**
1. **Clicks halved: 531 vs 1,092 (−51.4%).** The Sigd post alone accounts for 320 of the 561 lost clicks (57%).
2. **A smaller decline probably remains once the season is removed.** Without the Sigd post, the site went from 23.3 clicks a day after the holiday to 18.9 in A (−19%). This is not clearly outside day-to-day noise. `/menu` is the firmest case. (Step 5, not formally accepted; figures reproduced by two verifiers.)
3. **Wolt order clicks fell from 236 to 139 (−41.1%)**, and the four conversion events from 287 to 174 (−39.4%). Sessions fell by a similar proportion (−35.4%).
4. **The cause of the remaining decline is not known.** A Google core update (2–18 December) overlaps most of A. It is a plausible contributor, not a demonstrated cause.
5. **The home page now loads about 68 KB more compressed JavaScript** since the 15 December release (R1, §3).

**Good news.**
- **46 / 46 sitemap URLs are indexed**, including the six new URLs of 15 December.
- **No other technical regression of note**: status, canonicals, hreflang and structured data are correct on 46 / 46 pages.
- **The siga wat / tibs post took over its queries** from the glossary, as planned: 91% of that cluster's impressions in V.
- **The brand still ranks first**: "באלינג'רה" is at position 1.1 in both windows.

**Where this month's data contradicts an earlier recommendation.**
- **Injera enrichment:** +14.9 to +28.3 clicks were expected if the cluster reached position 6–8. **It did not**: position 9.6 in November, 9.9 in A, 10.3 in V. Clicks went from 14 to 12 (A) and 14 (V).
- **The November rollback rules could not fire.** Each one required the position to hold. It was worse than the limit on all four posts, so no rule could trigger whatever the titles did. That is a flaw in the rules, not a success of the changes.
- **Sigd off-season volume was over-estimated:** about 2,200 impressions and 12 clicks per 28 days were expected; V gives 1,373 and 1.
- **Glossary and buna titles:** small gains were estimated in November; neither shows a gain in clicks (5 to 3, and 10 to 7).

## What I need from you

| # | Decision | What is blocked | Done meanwhile | Recommended |
|---|---|---|---|---|
| 1 | **Resume the cycle from step 5**: one short recheck of the 4 wording fixes, then steps 6–11 | The doro wat post, the how-to-eat-injera post, the catering post, and one sentence on "סיגה" in the siga post | Diagnosis, figures and candidate list are ready (§4) | **Yes** |
| 2 | **The two-refusals rule.** Same narrow situation as in November (decision 3 of that report, still open). The instructions were never changed, so the rule was applied | Any cycle where a second refusal is about wording only | Rule applied as written | **Let a wording-only refusal, where every figure reproduced, go to one more targeted round.** Keep the stop for wrong figures or facts |
| 3 | **Home page JavaScript regression (R1).** The fix changes components, so it is outside the standing authorization | A saving of about 68 KB compressed on the home page; the file grows with each new post | Fix tested in a scratch copy: type-check, SEO contract and build pass. **Not browser-tested** | **Approve**, with a browser check before release |
| 4 | **`directions_click` fired for the first time** (once, 2026-12-22, on `/events`), so it can now be marked as a key event in GA4 | The browser profile with the right Google account was not connected on the machine. Indexing requests need the same profile: 4 URLs enriched on 15 December are not recrawled (kosher EN, vegan HE + EN, Kerem guide EN) | Nothing changed in GA4 or Search Console | **Connect that profile**, or mark the event by hand |
| 5 | **Owner content questions**, still unanswered (list below) | The teff / gluten post, "where to buy injera", and any text on the points below | The planned texts will avoid these claims | **Ask for the 100% teff answer first**: the site says "gluten-free" in seven places |

**Questions for the owner:** (1) is the injera 100% teff; (2) exact name and description of "Ram injera"; (3) any organic or grass-fed products; (4) arak prices; (5) what is served with the soups; (6) does the kosher certificate also cover catering; (7) the owner's full name, for the About page; (8) is injera sold separately.

## 2. The numbers

### 2.1 Search Console (web)

| Property | A | B | Change |
|---|---|---|---|
| Clicks | **531** | 1,092 | **−51.4%** |
| Impressions | 27,166 | 63,960 | −57.5% |
| CTR | 1.95% | 1.71% | +0.25 pt |
| Average position | 10.4 | 7.3 | 3.1 worse |

**Removing Sigd and the tagged URL** (property clicks minus page rows, the November method, approximate):

| Scope | A | B | Change |
|---|---|---|---|
| Property | 531 | 1,092 | −51.4% |
| Without the Sigd URLs (A 1, B 321) | 530 | 771 | −31.3% |
| Without the tagged URL (A 192, B 227) | 339 | 865 | −60.8% |
| **Without both** | **338** | **544** | **−37.9%** |

- Summing page rows instead gives −32.0% without Sigd and −38.7% without both (`gsc/totals.md`): same reading. The tag was active throughout both windows, so these figures are comparable, unlike in November.

| Segment | A | B | Clicks |
|---|---|---|---|
| Home `/` (exact) | 170 / 6,869 / 2.47% / 7.8 | 283 / 8,665 / 3.27% / 6.2 | −39.9% |
| **Home = exact + tagged** | 362 / 13,542 / 2.67% / 11.2 | 510 / 15,929 / 3.20% / 9.5 | −29.0% |
| `/?lang=en` | 52 / 1,032 / 5.04% / 5.8 | 68 / 1,047 / 6.49% / 4.1 | −23.5% |
| `/menu` (HE) | 48 / 2,533 / 1.89% / 7.0 | 103 / 3,285 / 3.14% / 5.2 | −53.4% |
| `/blog` URLs without Sigd | 63 / 13,972 / 0.45% / 8.1 | 89 / 17,236 / 0.52% / 7.7 | −29.2% |
| All EN URLs | 84 / 7,567 / 1.11% / 8.2 | 116 / 7,945 / 1.46% / 7.1 | −27.6% |

B includes the Sigd week, when other pages also earned more, so these segment changes overstate the underlying decline.

| Query | A | B |
|---|---|---|
| באלינג'רה | 51 / 296 / 17.23% / 1.1 | 102 / 466 / 21.89% / 1.1 |
| balinjera | 35 / 196 / 17.86% / 1.6 | 42 / 219 / 19.18% / 1.5 |
| מסעדה אתיופית תל אביב | 17 / 806 / 2.11% / 4.7 | 41 / 984 / 4.17% / 4.4 |
| מסעדה אתיופית | 6 / 716 / 0.84% / 6.3 | 12 / 900 / 1.33% / 6.0 |
| חג הסיגד 2026 | 0 / 538 / 0% / 6.1 | 158 / 18,155 / 0.87% / 5.3 |

- Search Console hides the query for 52.0% of clicks in A and 42.9% in B.
- Israel: 444 clicks vs 993. Outside Israel: 87 vs 99.
- **`/en/` trigger: not met.** EN has 84 clicks, 15.8% of the total (rule: at least 20% or 150 clicks, two months running). The share rose because Hebrew lost the Sigd traffic, not because English grew.

### 2.2 GA4

| | A | B | Change |
|---|---|---|---|
| Sessions | 1,057 | 1,636 | −35.4% |
| Users | 903 | 1,357 | −33.5% |
| Engagement rate | 54.7% | 64.0% | −9.3 pt |
| Organic Search sessions | 638 | 1,287 | −50.4% |
| Direct sessions | 390 | 306 | +27.5% |
| google / organic without the tagged link | 377 | 962 | −60.8% |

| Event | A | B |
|---|---|---|
| `order_click` (Wolt) | **139** | 236 |
| `whatsapp_click` | 31 | 49 |
| `phone_click` | 3 | 1 |
| `generate_lead` | 1 | 1 |
| **Four key events** | **174** | **287** |

- Key events per 100 sessions: 16.5 vs 17.5. The fall in orders mostly follows the fall in traffic.
- **The engagement drop comes from Direct desktop traffic outside Israel**, part of which looks automated (China, Singapore). Without that segment, engagement is 70.0% vs 69.7%. The segment also contains some real visitors.
- Web vitals, share of good events: LCP 84.5%, INP 96.8%, CLS 80.0%; FCP 63.8% and TTFB 74.6% are the weak ones. All except INP are lower than in B; the cause was not tested. p75 is not available from the API.

### 2.3 GA4 against Search Console

| google / organic sessions ÷ clicks | A | B |
|---|---|---|
| With the tagged link | 1.17 (622 / 531) | 1.16 (1,269 / 1,092) |
| Without it | 1.11 (377 / 339) | 1.11 (962 / 865) |

The ratios are stable and far below 2, so there is no suspect-data flag. Both tools show the same drop.

## 3. Production / technical (`tech/technical-findings.md`)

Checked 2026-12-28 on production. **46 / 46 URLs** return 200, with a self-canonical, correct hreflang, one H1 and valid JSON-LD. There is no rating or review markup. All internal links work. Type-check, lint and both SEO verification scripts pass.

**Regressions**

| ID | Sev | Item |
|---|---|---|
| R1 | P2 | The home page ships the whole bilingual content file as JavaScript: +68 KB compressed (222 KB raw); home JS 347 → 417 KB. The reviews component runs in the browser and imports the full content file. The `/events` form does the same, but already did in November. The extra weight is certain; its effect on speed is not measured |
| R2 | P3 | Six new lengths over the limit (5 titles, 1 description), all on the three posts of 15 December |
| R3 | P3 | `llms.txt` still says "Last updated: 2026-12-01" and gives the past Sigd date |

**Lighthouse mobile, medians of 3 runs (November how-to-eat-injera: 2 runs)**

| Page | Performance | LCP | Runs |
|---|---|---|---|
| `/` | 0.95 (Nov 0.96) | 2.9 s (Nov 2.7 s) | 0.98 / 0.89 / 0.95 |
| `/blog/how-to-eat-injera` | 1.00 (Nov 1.00) | 1.3 s (Nov 1.5 s) | 0.99 / 1.00 / 1.00 |
| `/about` | 0.99 (first measure) | 1.3 s | **0.76** / 1.00 / 0.99 |

- `/about` had one outlier run: performance 0.76, LCP 4,767 ms.
- Home performance is flat within noise. Its median LCP is above the 2.5 s "good" line in both months.
- SEO and accessibility score 1.00 on all runs.

**Still open:**
- P2: hero `fetchpriority`, font-preload test, gtag loading strategy, Analytics on localhost, `no-store` on HTML, unbranded `/blog/<unknown>` 404.
- P3: `mainEntityOfPage`; 5 EN titles over 60 characters and 3 EN descriptions over 155; four short HE descriptions; favicon; image weight.
- To recheck: one source link in the injera post answered 503, apparently a publisher outage.

## 4. Content and opportunities

> **Status of this whole section: step 5, not formally accepted; figures reproduced by two verifiers.** Nothing below has been applied.

### 4.1 Diagnosis of the drop

| Part of the 561 lost clicks | Clicks | Certainty |
|---|---|---|
| Sigd post, end of season | −320 (57%) | measured: 321 to 1 |
| Extra traffic on the other pages during the Sigd period (31 Oct – 9 Nov) | about −119 | inferred from the dates |
| Underlying decline, 23.3 to 18.9 clicks a day | about −122 (−19%) | not clearly outside noise |

- **Brand:** 95 of the 147 visible non-Sigd clicks lost. Brand searches as a group were shown 27% less often and their CTR also fell; the exact name באלינג'רה stayed at position 1.1.
- **Main restaurant query on `/`** (מסעדה אתיופית תל אביב): 24 to 6 clicks at nearly the same position (4.8, then 5.1). The title did not change. The reason is unknown.
- **`/menu` (HE + EN):** 3.3 clicks a day after Sigd, 1.9 in A. No on-page cause was found, and the page was not edited.
- **Average position:** most of the apparent fall on `/` and `/menu` is query mix (irrelevant searches at about position 43). A real slip of about 0.4 to 0.5 remains.
- **Releases:** 16.0 clicks a day before 1 December, 18.4 from 1 to 14 December, 20.5 from 15 to 25 December. No drop follows either release.
- **Hanukkah:** 17.4 clicks a day against 19.7 on the other days of A. A small dip, not the main cause.
- **Google core update, 2–18 December:** plausible contributor only. Competitors, a changed results page or lower dining demand are equally possible. The November core update (10–24 November) also falls inside B.

### 4.2 Pieces ready to be made (candidates, not applied)

| # | Piece | Search Console, A | Planned work | Expected gain, clicks / 28 days |
|---|---|---|---|---|
| 1 | Doro wat post, HE + EN | HE 8 / 1,144 / 0.70% / 7.0; EN 8 / 1,838 / 0.44% / 8.6 | Enrich: spellings, feast tradition, how it is served, link to `/menu` | HE +10.8 to +11.6; EN +4.4 to +6.2, overstated |
| 2 | How to eat injera, EN + HE | EN 6 / 715 / 0.84% / 8.1 | Enrich: step by step, "injera platter", sourced etiquette | Editorial choice: +1.1 to +1.3 on the query cluster, slightly negative on the EN page |
| 3 | Catering post, HE + EN | HE 1 / 429 / 0.23% / 4.5 (B: 10 / 382) | Light enrichment, link to `/events`. No prices; no claim about the kosher certificate | Editorial: tiny demand, but a booking is worth more than a click |
| 4 | Siga post, HE | "סיגה": 0 / 73 / 0% / 8.0 | One sentence explaining the word alone | +1.5 to +1.7 |

- **Each gain assumes a one-step rise in position that nothing guarantees.** The injera result (§1) shows how that can fail.
- **No action on the injera cluster, buna, kosher, the home title or `/menu`**: either their measurement is running or no on-page cause was found.
- **Blocked:** the EN gluten post (2 / 1,090 / 0.18% / 8.0), until the teff answer.
- **No brand-new article and no seasonal article** has data behind it this month.

### 4.3 Recent queries

| Query | A (B impressions) | Candidate action |
|---|---|---|
| doro wat | 0 / 602 / pos 9.5 (161) | Add depth to the doro post |
| dorowat | 0 / 442 / pos 9.9 (9) | Add the spelling once |
| rooster doro wat | 2 / 59 / pos 6.7 (18) | Use it in the feast section |
| סיגה | 0 / 73 / pos 8.0 (1) | One sentence in the siga post |

The EN doro page fell from 97 impressions a day (1–15 December) to 29 (16–27 December): this looks like a burst, not steady demand.

### 4.4 Lessons (candidates, not applied)

1. **The EN how-to-eat post gets about four times the CTR of the EN gluten post** at a similar position (1.06% vs 0.27%, A + B). One pair of pages only. Candidate: deepen the how-to post.
2. **Searches containing "כשרה" click more:** 8.96% for מסעדה אתיופית כשרה against 0.84% for מסעדה אתיופית. Candidate: keep the word in the home title.
3. **Home and menu convert, articles do not:** about 19 key events per 100 landing sessions against 2.4 (Sigd excluded). Candidate: link to `/menu` early in each edited post.
4. **Hypotheses:** posts on one dish do better than the list of dishes (not statistically significant); a new title would do little on `/events`, `/about` and `/blog`, which mostly appear under brand searches.

## 5. Baseline verdicts (`notes/step4-bilan.md`, verified)

Window V, 27 days (28 December is not published yet; it cannot change any verdict).

| Baseline | V, HE + EN | November, HE + EN | Rule conditions | Verdict |
|---|---|---|---|---|
| `sigd-title-evergreen` | 1 / 1,373 / 0.07% / 8.8 | 310 / 32,341 / 0.96% / 5.6 | Volume met, CTR under the limit, **position not met** | `confirme`, by default |
| `beta-israel-meta-date` | 1 / 196 / 0.51% / 8.9 | 9 / 425 / 2.12% / 7.1 | Volume and position not met | `confirme`, by default |
| `glossary-title-generic` | 3 / 372 / 0.81% / 8.1 | 5 / 665 / 0.75% / 7.9 | Volume and position not met | `confirme`, by default |
| `buna-title-ceremony` | 7 / 956 / 0.73% / 8.9 | 10 / 2,017 / 0.50% / 8.4 | Volume and position not met | `confirme`, by default |

**`confirme` here means "rollback not triggered". None of the four is a demonstrated success.**
- **Sigd is the weak one**: only the position condition blocked the rollback. Off-season demand, position and title cannot be separated.
- **Siga wat / tibs post:** HE 7 / 574 / 1.22% / 6.9, EN 0 / 364 / 0% / 7.5 in V. The transfer of queries is established; the traffic gain is not (one visible click in the cluster).
- **Did the 1 December edits hurt rankings?** Not shown for the first two weeks: pages never edited fell first. Not excluded afterwards: from 16 to 27 December the four edited posts (Sigd apart) lost more position (+2.7) than the pages not edited that day (+1.0 to +1.6).
- **Release of 15 December:** too early. The six new URLs are indexed and have no clicks yet.

## 6. Changes in this cycle

**None on the site.** No code, text, title, meta description or structured data was changed; no deployment or indexing request was made. Nothing was changed in GA4 or Search Console.

Shipped earlier in December, outside this run: the November report's changes (1 December); then, on 15 December, a press section on the About page, three new posts, three enriched posts (kosher, vegan, Kerem guide), guest reviews on the home page, Tripadvisor link.

## 7. January plan

1. **Resume from step 5** if approved (decision 1), then steps 6–11 on the four pieces of §4.2. Record a 28-day baseline and a rollback threshold on the day of each change.
2. **Write rollback rules that can fire:** state what happens when the position worsens, instead of "no verdict".
3. **Settle the decline:** pull query by date and query by device for `/` and `/menu`; recheck מסעדה אתיופית תל אביב.
4. **Read the 15 December release** against its recorded baseline (14 November → 12 December): `/` 187 / 7,077, `/?lang=en` 47 / 1,007, `/about` 9 / 1,091, `/about?lang=en` 2 / 205 (clicks / impressions).
5. **Allow for the January core update**, announced by Google on 16 December and not released on 28 December. It may blur the next reading.
6. **Technical:** R1 if approved; `llms.txt` date and Sigd line; over-long titles and descriptions; then the open P2 items.
7. **With the right browser profile:** mark `directions_click`, and request indexing for the 4 URLs not recrawled.
8. **Recheck:** the `/en/` trigger (count at zero) and the injera cluster.

## 8. Verification log

| Step | Skill loaded | Verdict | What was refused |
|---|---|---|---|
| 1. Search Console collection | search-console-data-review | **CONFORME** | – |
| 2. GA4 collection | seo-performance | **CONFORME** | – |
| 3. Technical | seo-technical, seo-hreflang, seo-schema | **CONFORME** | – (the `/about` outlier run was added in this report) |
| 4. Review of November | seo-performance | **CONFORME** after 10 corrections | First version: 10 points to correct |
| 5. Opportunities | seo-research, seo-geo | **REFUSED twice, cycle stopped** | First: 18 points (a few wrong figures and labels, mostly over-stated conclusions). Second: 4 points, wording only, all figures reproduced. Fixes applied, not re-verified |
| 6–11 | – | **Not run** | – |
| 12. This report | seo-performance | **CONFORME** on the second pass | First pass: one sentence mixed the brand-query group with the exact brand name (§4.1). Every recomputed figure matched |
| 12. Owner's message | – | **CONFORME** on the second pass | First pass: it said new texts were being prepared, while no draft exists |

**Changes to the scheduled-task instructions:** none. The two-refusals rule was applied as written; changing it is decision 2 above.
