# Balinjera — Monthly SEO Report, November 2026

**Site:** www.balinjera.com — kosher Ethiopian restaurant, Kerem HaTeimanim / Carmel Market, Tel Aviv. Hebrew (RTL, default) / English (`?lang=en`).
**Date:** 2026-12-01 (the scheduled run of 28 Nov did not complete, so both windows moved by 3 days). **Supersedes:** [`SEO-AUDIT-2026-10.md`](SEO-AUDIT-2026-10.md).
**Periods:** A = **2026-11-01 → 11-28** vs B = **2026-10-04 → 10-31** (28 days each). B overlaps the October report's window (09-28 → 10-25) by 22 days. C (A − 364 days, 2025-11-02 → 11-29) has **no data**: the Search Console property's first data is 2026-06-27, so no year-over-year reading is possible before late June 2027.
**Calendar:** Sigd = Mon 9 Nov 2026, inside A (peak day 8 Nov). B starts the day after Simchat Torah. Hanukkah (4–12 Dec) is outside A.
**Scope:** the website only. The business listing is not analysed (out of scope since 2026-10-28); its tagged link (`utm_campaign=gbp_listing`) appears below only to correct "organic" and home-page figures.
**Method:**
1. Raw data pulled read-only through two MCP servers on the agency's Google account (Search Console, GA4) into `seo-data/2026-11/` (**local only**, git-ignored: the repo is public). No browser was used for reading. Nothing was changed in GA4 or Search Console.
2. A chain of sub-agents, each followed by an independent verifier: collection (GSC, GA4), technical audit, review of October, opportunities, titles, briefs, articles, integration (§8).
3. Every derived number below is printed by `seo-data/2026-11/notes/report_numbers.py` or comes from a verified note named next to it. **Source of truth: clicks, impressions, CTR and position = Search Console; sessions, engagement and conversions = GA4.** The two are never mixed in one ratio except in §2.3, where the ratio is the point.

---

## 1. Executive summary

**Bad news first.**
1. **The headline +97.4% in clicks (1,082 vs 548) is mostly Sigd and a measurement effect.** Search Console now lists the tagged home URL (`/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing`) as its own page: 227 clicks in A, 31 in B. Without the Sigd URLs and without the tagged URL, clicks are **545 vs 455 = +19.8%**. B still holds about 24 days of untagged listing clicks inside the organic home URL, so +19.8% understates the real growth.
2. **After Sigd the post is nearly silent: 12 clicks in 19 days** (10–28 Nov, 2,405 impressions). Its title carried "2026 (9 בנובמבר)" / "(Nov 9)", a past date, until this cycle.
3. **None of October's plan had shipped before this cycle.** No commit landed between `66ca499` (2026-10-28) and this cycle. The injera and buna enrichments are done now (§6). The technical items (hero `fetchpriority`, font-preload A/B, gtag `lazyOnload`, no GA on localhost) are still open.
4. **English lost share:** 10.4% of property clicks in A vs 16.6% in B (113 vs 91 clicks). The `/en/` trigger (≥ 20% or ≥ 150 clicks, two months running) is not met; it is 37 clicks short.
5. **No year-over-year comparison is possible** (window C is empty).
6. **The process needed many correction rounds** and was stopped once under the "two refusals" rule, then resumed on the site manager's instruction (§8).

**Good news.**
- **Sigd title baseline: `confirme`.** Page CTR 0.96% on 32,341 impressions, against a rollback threshold of 0.43% (§5).
- **38 / 38 sitemap URLs indexed**, including both October posts (HE + EN).
- **No technical regression.** Lighthouse SEO 100 on all 8 runs; home median performance 0.96 (0.87 in October).
- **Conversions are up:** Wolt order clicks 236 vs 184 (+28.3%); the four conversion events 287 vs 233 (+23.2%, eventCount).
- **Web vitals are mostly good:** good share 85.4% (LCP), 96.4% (INP), 85.5% (CLS); FCP is the weak one at 68.3%.
- **This cycle shipped content** (commit `4548e5b` on `dev`): injera and buna enriched with sources, a new siga wat / tibs post, an evergreen Sigd title, a glossary repositioned, and stale Sigd dates removed. Status on production: **live since 2026-12-01** (`main` merge `831aa92`); production was checked directly (12 URLs HE + EN: 200, titles, descriptions, Sources blocks, `citation` counts, 40 sitemap URLs, `llms.txt`). **Indexing has not been requested yet**: Search Console answered "Quota exceeded" (the account's daily quota) on the first URL.

**Where this month's data contradicts an earlier recommendation** (`notes/step4-bilan-v2.md` §5, "wrong / not borne out"):
- **The Beta Israel post did not "ride the Sigd audience".** It had 425 impressions against 32,341 for the Sigd post (1.3%), and 9 clicks against 310.
- **"English is the fastest-growing part" no longer holds.** EN clicks rose 24.2%, while the property rose 97.4%.
- **The tracking tag on the listing link had a side effect nobody anticipated.** It created a separate Search Console page worth 21.0% of property clicks. That page inflates A vs B and splits the home page across two rows.
- **October planned nothing for the Sigd title after the date.** The dated title was still live on 1 Dec, 22 days after 9 Nov.

## What I need from you

| # | Decision | Blocked meanwhile | Done meanwhile | Recommended |
|---|---|---|---|---|
| 1 | Indexing request for the 12 new or modified URLs (6 posts, HE + EN) | Search Console's daily quota was already exhausted on 2026-12-01: "Quota exceeded" on the first request, none sent | The changes are live and in the sitemap with `lastmod` 2026-12-01, so Google can discover them without the request | Request indexing on 2026-12-02 (URL Inspection bar, one URL at a time); nothing else is blocked |
| 2 | **"Gluten-free" statements already on the site vs the open teff question.** The site states that its injera is naturally gluten-free, but the owner has still not answered "is the injera 100% teff?". | The teff/gluten article (§4, blocked row) | Nothing changed in the existing statements. The new and enriched posts stay neutral: "מקמח טף" / "from teff flour", and the injera post points to the gluten post | **Ask the owner** in writing. If injera is not 100% teff, the seven places listed below must change |
| 3 | **Process rule "two consecutive refusals stop the cycle".** | — | Applied once at step 5. Overridden at step 7 on your instruction to resume | Keep the rule for refusals where figures or facts are wrong. Allow one more round when the refusal is narrow and every raw figure reproduced |
| 4 | **Owner content questions** (from `seo-data/prochain-cycle.yml`). Unanswered: is the injera 100% teff; the "Ram injera" name and description; organic / grass-fed; arak prices; soup sides; does the kosher certificate also cover catering; the owner's full name for the About page. Plus one from `notes/step5-opportunites-v3.md` #9: is injera sold separately? | Teff/gluten and "where to buy injera" topics | Every new text avoids these claims | Send the list in one message |
| 5 | **Home page reads across two URLs in Search Console.** The tracking tag on the listing link makes Search Console split the home page into two rows. | — | All home figures in this report = exact home + tagged URL | Reporting consequence only: always read home = `/` + tagged URL |

**Where the site already says "gluten-free"** (`src/app/balinjera-content.ts`, HE line / EN line):
- home intro body "…אינג׳רה טרייה שאנחנו מכינים יום יום (ללא גלוטן)" (303 / 1454);
- home FAQ answer "כן. האינג׳רה שלנו מוכנה טרייה מקמח טף, וטבעית ללא גלוטן" (249 / 1399);
- home SEO block "אינג׳רה ללא גלוטן" (332 / 1483);
- About highlight "אינג׳רה טרייה ללא גלוטן מקמח טף" (348 / 1499);
- `kosher-ethiopian-food-carmel-market` body (735 / 1887);
- `ethiopian-dishes-glossary` body (788 / 1940);
- the whole `injera-gluten-free` post: title, excerpt and body (876–894 / 2028–2046).

---

## 2. The numbers

### 2.1 Search Console (web) — `seo-data/2026-11/gsc/`

| | A | B | Δ |
|---|---|---|---|
| Clicks | **1,082** | 548 | **+97.4%** |
| Impressions | 62,412 | 27,112 | +130.2% |
| CTR | 1.73% | 2.02% | −0.29 pt |
| Avg position | 7.4 | 7.4 | = |

Source: `dates_A/B.tsv`, cross-checked with `devices_A/B.tsv` (`totals.md`). C: every call returned no data (`dates_C.tsv` has 0 rows).

**Removing Sigd and the tagged URL** (property minus page rows, approximate; `pages_A/B.tsv`):

| Scope | A clicks | B clicks | Δ |
|---|---|---|---|
| Property | 1,082 | 548 | +97.4% |
| Without the Sigd URLs (A 310, B 62) | 772 | 486 | +58.8% |
| Without the tagged URL (A 227, B 31) | 855 | 517 | +65.4% |
| **Without both** | **545** | **455** | **+19.8%** |

- The Sigd URLs are 28.7% of A's clicks. The tagged URL is 21.0% of A's clicks and 5.7% of B's.
- The tag exists only since 2026-10-28. B therefore still contains about 24 days of untagged listing clicks inside `/`, and +19.8% understates the real growth.

**Before / at / after Sigd** (`dates_A.tsv`, `dates_sigdpages_A.tsv`):

| Days | Property clicks | Per day | Sigd URLs clicks / impr |
|---|---|---|---|
| 1–8 Nov (8 d) | 554 | 69.3 | 273 / 26,408 |
| 9 Nov (Sigd) | 82 | 82.0 | 25 / 3,528 |
| 10–28 Nov (19 d) | 446 | **23.5** | **12 / 2,405** |
| B (28 d) | 548 | 19.6 | 62 / 9,053 |

- Peak day: 8 Nov, with 120 clicks (GSC dates are in Pacific time).
- After the holiday, the property runs 23.5 clicks a day against 19.6 in B.

**Pages and segments** (`pages_A/B.tsv`):

| Segment | A clicks / impr / CTR / pos | B | Δ clicks |
|---|---|---|---|
| Home `/` (exact) | 284 / 8,647 / 3.28% / 6.2 | 268 / 7,581 / 3.54% / 6.2 | +6.0% |
| Tagged home URL | 227 / 7,234 / 3.14% / 13.4 | 31 / 788 / 3.93% / 14.6 | — |
| **Home = exact + tagged** | **511 / 15,881 / 3.22%** | 299 / 8,369 / 3.57% | +70.9% |
| `/menu` (exact) | 104 / 3,258 / 3.19% / 5.2 | 68 / 2,799 / 2.43% / 5.7 | +52.9% |
| `/?lang=en` | 66 / 1,059 / 6.23% / 4.3 | 58 / 951 / 6.10% / 4.1 | +13.8% |
| EN pages (`lang=en`) | 113 / 7,945 / 1.42% / 7.2 | 91 / 6,523 / 1.40% / 7.1 | +24.2% |
| `/blog` URLs | 400 / 49,562 / 0.81% / 6.3 | 112 / 19,670 / 0.57% / 7.0 | +257.1% |
| Sigd post HE + EN | 310 / 32,341 / 0.96% / 5.6 | 62 / 9,053 / 0.68% / 6.3 | — |

- **The exact home URL did not lose clicks when the tagged URL appeared** (268 → 284). The 227 tagged clicks are added to the home and property totals; they did not move over from another row.
- The tagged URL earns about 8 clicks a day. Its main click-earning queries (9 queries with ≥ 4 clicks each, 97 of its 138 query-level clicks) sit at positions 1.8–4.8 (`notes/step4-bilan-v2.md` §4d).
- **EN share of property clicks: 10.4% (A) vs 16.6% (B).**
- **Anonymised queries:** query rows hold 616 of 1,082 clicks in A (43.1% anonymised) and 281 of 548 in B (48.7%). Query tables undercount; page tables do not.
- Israel = 90.9% of A's clicks (`countries_A.tsv`).

**Top queries, A** (`queries_A/B.tsv`, clicks / impr / pos):

| Query | A | B |
|---|---|---|
| חג הסיגד 2026 | 153 / 17,402 / 5.4 | 21 / 2,436 / 4.4 |
| באלינג'רה | 104 / 465 / 1.1 | 57 / 397 / 1.9 |
| balinjera | 43 / 223 / 1.5 | 17 / 172 / 2.1 |
| מסעדה אתיופית תל אביב | 40 / 984 / 4.4 | 24 / 892 / 4.8 |
| באלינגרה | 36 / 145 / 1.2 | 25 / 136 / 1.8 |
| סיגד 2026 | 33 / 3,588 / 5.2 | 6 / 2,733 / 7.2 |
| מסעדה אתיופית | 11 / 898 / 6.0 | 5 / 599 / 6.9 |
| מסעדה אתיופית כשרה | 10 / 113 / 3.4 | 7 / 86 / 3.2 |

"מסעדה אתיופית תל אביב" splits into 23 clicks on `/` and 17 on the tagged URL (`notes/step4-bilan-v2.md` §4d).

**Indexing** (`indexing.md`, URL Inspection 2026-12-01):
- **38 / 38 sitemap URLs "Submitted and indexed"**, verdict PASS. That includes the Beta Israel and doro wat posts, HE and EN.
- `/blog/ethiopian-jewish-beta-israel-food?lang=en` has not been recrawled since 2026-10-28.
- Sitemap: 0 errors, 0 warnings.

### 2.2 GA4 — `seo-data/2026-11/ga4/`

| | A | B | Δ |
|---|---|---|---|
| Sessions | 1,630 | 1,235 | +32.0% |
| Engaged sessions | 1,039 | 820 | +26.7% |
| Engagement rate | 63.7% | 66.4% | −2.7 pt |
| Organic Search (channel) | 1,276 | 890 | +43.4% |
| Direct | 311 | 294 | +5.8% |
| AI Assistant | 25 | 43 | −41.9% |

Sources: `totals.tsv`, `channels.tsv`.
- Direct engagement fell (29.9% vs 45.2%).
- Singapore went from 1 session (B) to 36 (A), with 0 key events. That is consistent with bot traffic landing as Direct; not verified further (`notes.md`, `devices_countries.tsv`).

**Organic, with and without the tagged listing link** (`campaigns.tsv`, google / organic sessions):

| | A | B | Δ |
|---|---|---|---|
| google / organic, as reported | 1,256 | 882 | +42.4% |
| of which `gbp_listing` | 306 | 44 (4 days only) | — |
| **google / organic without `gbp_listing`** | **950** | **838** | **+13.4%** |

B without the tag still contains about 24 days of untagged listing sessions, so +13.4% understates the real growth.

**Conversion events** (`events.tsv`, eventCount):

| Event | A | B |
|---|---|---|
| `order_click` (Wolt) | **236** | 184 (+28.3%) |
| `whatsapp_click` | 49 | 40 |
| `phone_click` | 1 | 7 |
| `generate_lead` | 1 | 2 |
| **Total** | **287** | **233 (+23.2%)** |
| `directions_click` | 0 | 0 |

- **Compare on eventCount, not on keyEvents.** The keyEvents metric reads 287 vs 32, because the four key events were marked on 2026-10-28 and GA4 does not back-fill.
- Phone and lead counts are too small to read.
- `directions_click` has never fired, so it is still not a key event (`key_events_config.md`).

**Conversions by landing page, A** (`landing_pages.tsv`, all channels):
- Home `/`: **205 key events / 711 sessions = 28.8 per 100.**
- Blog articles (`/blog/<slug>`, HE + EN): **43 / 479 = 9.0 per 100.**
- **Blog traffic brings visibility far more than orders.**

**Web vitals, A** (`web_vitals.tsv`, 5,866 events; share of events rated good):

| LCP | INP | CLS | FCP | TTFB |
|---|---|---|---|---|
| 85.4% | 96.4% | 85.5% | **68.3%** | 80.1% |

- **p75 and median are not available from the Data API**, which returns only the sum, average and count of `metric_value`.
- A good share ≥ 75% places the p75 in "good", which is the case for every metric except FCP.
- B only covers 28–31 Oct (the custom metric did not exist before), so there is no A vs B comparison.

### 2.3 GA4 organic vs Search Console clicks

| | A | B |
|---|---|---|
| google / organic sessions ÷ GSC clicks | 1.16 (1,256 / 1,082) | 1.61 (882 / 548) |
| Same, both without the tagged traffic | 1.11 (950 / 855) | 1.62 (838 / 517) |

- All four ratios are under 2×, so there is no suspect-data flag.
- Once the listing traffic is tagged, the gap mostly closes in A. B's ratio stays high because 24 of its 28 days precede the tag.

---

## 3. Production / technical — `seo-data/2026-11/tech/technical-findings.md`

**State measured on 2026-12-01, before this cycle's deploy** (production = `dev` @`66ca499`).

**No regression vs October.**
- 38 / 38 URLs return 200, with title and description in `<head>` and a self-canonical.
- he / en / x-default hreflang is correct, and each page has exactly one H1.
- JSON-LD parses on all pages. `aggregateRating` is absent.
- The sitemap has 38 URLs with 114 alternates, and internal links point only to those 38 URLs (all 200).
- `robots.txt` is unchanged. `verify-seo-contract` and `verify-rendered-seo` pass against production.

**Lighthouse mobile** (12.8.2, simulated throttling):

| Page | SEO Oct → Nov | Perf runs Oct → Nov | LCP median Oct → Nov |
|---|---|---|---|
| `/` | 100 → 100 | 0.69 / 0.96 / 0.87 → 0.76 / 0.96 / 0.99 (median 0.87 → 0.96) | 3.2 s → 2.7 s |
| `/blog/how-to-eat-injera` | 100 → 100 | 1.00 / 0.99 → 1.00 / 1.00 | flat (1.6–1.7 s → 1.4–1.6 s) |
| `/blog/sigd-ethiopian-jewish-holiday` | — → 100 | — → 1.00 / 0.99 / 1.00 | 1.6 s |

- Accessibility and Best Practices are 100 in all 8 runs.
- No home code changed, so the home gain is "no worse", not a proven improvement: the first run is again the outlier.
- The PSI API returned 429 again, so there is no field data from this run.

**Open items (all still open):**

| ID | Sev | Item | Evidence |
|---|---|---|---|
| T-Oct-1 | P2 | Hero image has no `fetchpriority="high"` | `lcp-discovery-insight` fails 3/3 home runs (8/8 over two months) |
| P2 | P2 | Font-preload A/B not run | both woff2 still preloaded |
| P4 | P2 | gtag not `lazyOnload` | gtag still preloaded in `<head>` |
| — | P2 | GA loads on localhost / preview | no environment gate in `layout.tsx` |
| T-Oct-2 | P2 | HTML `no-store` disables bfcache | `bf-cache` fails 8/8 |
| T11 | P2 | `/blog/<unknown>` 404 is unbranded | no H1, nav or footer |
| — | P3 | **`mainEntityOfPage` missing** in BlogPosting | 26 / 26 posts (standing, not a regression) |
| — | P3 | **2 EN titles over 60** (kerem guide, doro wat: 61) and **5 EN descriptions over 155** (157–159) | measured before deploy. This cycle brought the Beta Israel (now 136) and injera (149) descriptions under 155. Still over: doro wat 158, catering 159, vegan 157 (`report_numbers.py`) |
| T-Oct-3 / T-Oct-4 / T-Oct-5 / T6 / C13 / P7 / T14 | P3 | Font cache headers; one shared `hero.jpg`; image weight; favicon; `/about` story rendered twice; AVIF; `@id` graph | unchanged |

Three stale strings were found in production and are fixed in this cycle's commit:
- the Sigd title;
- the `/blog` lastmod (now 2026-12-01);
- the `llms.txt` "Last updated" date (now 2026-12-01).

---

## 4. Content and opportunities — `notes/step5-opportunites-v3.md`

**How the expected gain is computed.** Gain = pool impressions in A × the site's own CTR for the next position bucket up, minus current clicks. The low end uses the bucket without home rows; the high end uses the full bucket.
- Bucket CTRs: positions 4–6 = 1.65–2.16%; 6–8 = 0.54–0.79%; 8–10 = 0.17%.
- Gains are in Search Console clicks per 28 days. **Each gain assumes a one-bucket position move that the data cannot predict.**

| # | Opportunity | Search Console, A | Expected gain | Label | This cycle |
|---|---|---|---|---|---|
| 1 | Injera cluster at pos 9–10 | 84 queries, 14 / 5,349 / pos 9.6 | **+14.9 to +28.3** | by computed gain | ✅ article enriched (5 sections, 6 sources), title kept |
| 2 | Buna / Ethiopian coffee | 66 queries, 4 / 1,134 / pos 8.8 | +2.1 to +5.0 | by computed gain | ✅ ceremony section + new title |
| 3 | "אוכל אתיופי" (generic + Tel Aviv–Jaffa) | 23 queries, 2 / 802 / pos 9.0 | +2.3 to +4.3, only if a new page outranks the home | by computed gain (reserve) | ❌ not written: it would target the home's own queries |
| 4 | Sigd post: past date | after the holiday, 12 / 2,405 in 19 days | close to nil | editorial: hygiene | ✅ evergreen title + Beta Israel meta |
| 5 | Glossary led with doro wat | HE 4 / 410 / pos 7.4; EN 1 / 255 / pos 8.6 | +3.2 to +5.9, not additive with #6 | editorial: coherence | ✅ generic title |
| 6 | Siga wat / tibs / firfir | 0 / 258 / pos 8.2 | +1.4 to +2.0 | editorial: dish coverage | ✅ new post |
| 7 | Kosher near Carmel Market | 1 / 160 / pos 9.8 | about 0 (−0.1 to +0.3) | editorial | ❌ no title change (data supports neither wording) |
| 8 | Gluten / teff | 1 / 581 / pos 10.3 | +0.0 by the rule; +2.1 to +3.6 two buckets up | **blocked** | ⏳ owner answer |
| 9 | Where to buy injera | 1 / 21 | too small | **blocked** | ⏳ owner answer |
| 10 | Home, non-brand restaurant queries | 64 / 3,813 / pos 7.9 | prize +12.7 to +18.8 (+7.1 to +11.9 strict), no identified action | no action | ❌ **no home title change**: every main query is at or above the site's CTR for its position, so the gap is ranking, not title |

**Cannibalisation on injera** (`notes/step5-opportunites-v3.md` §4, V4):
- The article holds 73.9% of the head-term impressions (62.4% in B), at position 9.9.
- `/menu` earns 6 of the 12 non-tagged clicks from position 8.2. The data does not support removing "injera" from the home or menu titles, so the October condition ("only if the data confirms it") is not met.
- Consolidation therefore means strengthening the article, which was done this cycle.

**Hebrew vs English.**
- EN clicks are 113 (10.4% of property clicks). Latin-script, non-brand, non-Sigd queries total 21 clicks.
- Hebrew is written first, and English is the translation of the same piece.

**Conversion by page.** Blog articles convert at 9.0 key events per 100 landing sessions, against 28.8 for the home (§2.2). The articles are for visibility; orders come from the home and `/menu`.

**Seasonality.** The data shows 0 queries for Hanukkah, Genna, Timkat, New Year or Tu BiShvat in A and in B, so no holiday article is planned. Sigd returns in autumn 2027.

**This cycle's three pieces** (`notes/step7-briefs-v4.md`):
- **injera** enrichment. Sources: Ynet, Maariv, ASIF, Exploratorium, The Cultural Atlas, Journal of Ethnic Foods (at abstract level).
- **buna** enrichment. Sources: Time Out Tel Aviv, NPR via NHPR, The Guardian via Yahoo News, The Cultural Atlas, Food Republic, Maariv.
- **siga wat / tibs**, new post. Sources: Eastleigh Voice, SBS Food, The National, Rough Guides, Food Republic.

Editorial rules:
- No "100% teff".
- Tibs is called "meat", never beef, because the menu says only "meat".
- The buna post says explicitly that the restaurant does not hold a coffee ceremony.

Not cited, by decision:
- an ASIF "sega wat" recipe page that belongs to a commemorative project;
- a Time Out list of competing restaurants.

---

## 5. Baseline verdicts — `notes/step4-bilan-v2.md`, `notes/step6-titres-v2.md`

**`sigd-title-2026` → `confirme`.**
- Rule: "CTR of the page ≤ 0.43% on ≥ 1,000 impressions → revert or rework".

| | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| Before (October window, HE + EN) | 16 | 3,698 | 0.43% | 7.8 |
| A (HE + EN) | 310 | 32,341 | **0.96%** | 5.6 |
| "סיגד 2026", Oct → A | 2 → 33 | 1,847 → 3,588 | 0.1% → 0.92% | 8.1 → 5.2 |

- Not triggered, on HE (0.96%) or EN (0.94%) alone either.
- **Caveat: the gain cannot be attributed to the title alone.** Demand (×8.7 impressions) and position (7.8 → 5.6) changed in the same window, and October was off-season.
- The leading query is now "חג הסיגד 2026" (153 clicks), which is word for word the start of the new title.
- Superseded this cycle by an evergreen title (below).

**October posts.**
- **Doro wat:** 12 clicks / 1,999 impressions, pos 7.1. "דורו וואט" moved from position 8.9 (October) to 4.4. The visibility gain is established; the traffic gain is not yet.
- **Beta Israel:** 9 clicks / 425 impressions (2.12%).
- Both are indexed. Neither drew a GA4 key event.

**Vegan post ("teff only" removed):** not measurable. It had 1 click / 70 impressions in A against 0 / 79 in B, and the Hebrew URL had not been recrawled since 2026-10-26.

**Four new baselines** (deploy assumed 2026-12-01; **verdict due 2026-12-28** on 2026-12-01 → 28; shift the window if the deploy is later):

| id | Before (A, HE + EN) | Rollback rule |
|---|---|---|
| `sigd-title-evergreen` | HE 294 / 30,631 / 0.96% / pos 5.6; EN 16 / 1,710 / 0.94%. Reference = post-holiday tail, 12 / 2,405 / 0.50% / pos 7.1 (19 d) | page CTR < 0.25% on ≥ 1,000 impr at pos ≤ 7.1 → rework the title (never back to the dated one). Otherwise no verdict. Do not compare December with the November peak |
| `beta-israel-meta-date` | 9 / 425 / 2.12% / pos 7.1 | ≤ 2 clicks on ≥ 400 impr at pos ≤ 7.1 → rewrite the excerpt (the date is not put back) |
| `glossary-title-generic` | 5 / 665 / 0.75% / pos 7.9. Siga/tibs cluster, all URLs: 242 impr / 0 clicks | ≤ 1 click on ≥ 400 impr at pos ≤ 7.9 → rework the title, **never back to the doro/tibs title** (it would recreate the overlap). Judge the glossary and the new post together on the siga/tibs cluster |
| `buna-title-ceremony` | 10 / 2,017 / 0.50% / pos 8.4; "buna" 317 impr / pos 8.9 | CTR < 0.25% on ≥ 1,500 impr at pos ≤ 8.4 → revert the title and excerpt, keep the section. Title and body changed the same day, so they cannot be split |

The injera enrichment (title unchanged) is measured against:
- the cluster: **14 clicks / 5,349 impr / pos 9.6**;
- the HE page: **10 / 5,656 / pos 9.2**.

The expected gain is +14.9 to +28.3 clicks per 28 days if the cluster reaches position 6–8, and 0 otherwise.

---

## 6. Changes in this cycle (commit `4548e5b` on `dev`, 2026-12-01; HE + EN)

| Change | Old → new | Files |
|---|---|---|
| **Sigd post:** evergreen title | "חג הסיגד 2026 (9 בנובמבר): מה זה ואיך מציינים" → "**חג הסיגד: מה זה, מתי חל ואיך מציינים**"; "Sigd 2026 (Nov 9): the Ethiopian Jewish holiday" → "**Sigd: the Ethiopian Jewish holiday and its date**" | `balinjera-content.ts` |
| Sigd post: excerpt and body | Excerpt: "ב-2026 הוא חל ב-9 בנובמבר." / "In 2026: November 9." removed; "שחל בכ״ט בחשוון" / "on the 29th of Cheshvan" added. One body sentence put in the past tense | `balinjera-content.ts` |
| **Beta Israel post** | Excerpt: "מדריך קצר לקראת הסיגד, 9 בנובמבר 2026." / "Ahead of Sigd, Nov 9." removed; one body sentence loses "this year, 9 Nov" | `balinjera-content.ts` |
| **Glossary**: new title and excerpt | "מה זה דורו וואט וטיבס? מדריך למנות אתיופיות" → "**מילון מנות אתיופיות: וואט, פירפיר, שירו ועוד**"; "What are doro wat and tibs? A dish guide" → "**Ethiopian dishes glossary: wat, firfir, shiro**". New excerpt; "Further reading" → the new post | `balinjera-content.ts` |
| **Buna post**: enriched, 3 → 5 sections, 6 sources | Sections: the word, origins, the ceremony step by step, three rounds, buna at Balinjera. Title "מה זה בונה? הקפה האתיופי, בכוס או בקנקן" → "**בונה: הקפה האתיופי וטקס הקפה המסורתי**"; "What is buna? Ethiopian coffee, explained" → "**Buna: Ethiopian coffee and the coffee ceremony**" | `balinjera-content.ts` |
| **Injera post**: enriched to 5 sections, 6 sources, title unchanged | Sections: what it is, where the sour taste comes from, how it is traditionally made, injera at Balinjera, eating from one platter. New excerpt | `balinjera-content.ts` |
| **New post** `siga-wat-tibs-ethiopian-stew` (5 sections, 5 sources) | "סיגה וואט וטיבס אתיופי: תבשיל בקר מול בשר מוקפץ" / "Siga wat vs tibs: Ethiopian stew or stir-fry" | `balinjera-content.ts` |
| Related-post cycle | 14 posts in one cycle, each with exactly one inbound link: glossary → siga-wat-tibs → buna | `balinjera-content.ts` |
| Sitemap | `/blog` lastmod → 2026-12-01 | `src/app/sitemap.ts` |
| llms.txt | Date → 2026-12-01; 4 article lines updated, 1 added | `public/llms.txt` |
| Home page | **No change** (the data shows a ranking gap, not a title gap) | — |

**Deployment and indexing request:** deployed on 2026-12-01 — commit `4548e5b` on `dev`, merged into `main` as `831aa92`; Vercel served the new pages about one minute after the push. The first push was refused (the machine's active GitHub account had no access to the repository) and was done by the site manager from his terminal. Production checked after deploy: the 6 touched posts in HE and EN return 200 with the new titles and descriptions, `dateModified` 2026-12-01, Sources blocks and `citation` counts of 6 / 6 / 5 (injera, buna, siga wat); the sitemap has 40 URLs with `/blog` at 2026-12-01; `llms.txt` is updated. **Indexing was not requested**: Search Console returned "Quota exceeded" on the first URL (daily quota of the account); the 12 requests are to be made on 2026-12-02.

---

## 7. December plan

- **Verdicts due 2026-12-28** for the four new baselines (§5), on the window 2026-12-01 → 28 (shifted if the deploy is later).
- **Measure the three pieces:**
  - injera, against cluster 14 / 5,349 / pos 9.6;
  - buna, against 10 / 2,017 / pos 8.4;
  - the siga/tibs cluster (242 impressions / 0 clicks), across the glossary and the new post together.
- **Technical, carried again:**
  - hero `fetchPriority="high"`;
  - font-preload A/B plus gtag `lazyOnload`, measured on a preview with at least 5 runs per variant;
  - a GA gate on production only;
  - a branded `/blog/<unknown>` 404;
  - `mainEntityOfPage` and the `@id` graph;
  - trim the 2 EN titles and 3 remaining EN descriptions.
- **`/en/` trigger:** re-check in December. A is 113 clicks / 10.4%, so the two-month count stays at zero.
- **Next content candidates** (`notes/step5-opportunites-v3.md`):
  - the Tel Aviv–Jaffa first-timer's guide stays in reserve until it can be shown not to compete with the home;
  - teff/gluten and "where to buy injera" wait for the owner's answers;
  - no seasonal article.
- **Decisions awaited:** see "What I need from you" (§1).
- Re-check whether `directions_click` ever fires; mark it as a key event when it does.

---

## 8. Verification log

| Step | Result |
|---|---|
| 1. GSC collection | **CONFORME** first pass. A first export through a script reading the Google credentials directly was denied by the harness's safety classifier. The export then went through the MCP only and matches live data |
| 2. GA4 collection | All figures matched live (0 mismatches). Refused once for a missing source-of-truth note, which the orchestrator added |
| 3. Technical | **CONFORME** |
| 4. Review of October | Refused once. The October injera figure was 2,108 → 2,279, because duplicate keys were overwritten in a loader; +115.1% → +99.0%; conclusions on tiny volumes were relabelled "too small". v2 **CONFORME** |
| 5. Opportunities | Refused twice. v1: missing source-of-truth sentence, 4 small figure errors, and over-stated conclusions, including "the home page is under-clicked", which the site's own CTR-by-position buckets contradict. v2: two gain ranges not following the document's formula, list order not matching its logic, one unfigured sentence. **The rule "two consecutive refusals stop the cycle" was applied and the cycle stopped.** The site manager then asked to resume steps 5–11 with Opus 5.5 sub-agents at medium effort. v3 **CONFORME** |
| 6. Titles / meta | Refused once. The glossary rollback said "revert the title", which would recreate the overlap; the cluster figure 241 was not reproducible and became 242 with an explicit filter. v2 **CONFORME** |
| 7. Briefs | Refused three times on narrow points. v1: tibs called "beef" although the menu says "meat"; two excluded sources still relied on; sections repeating existing posts; stale file references. v2: a heading too close to an existing one; two sentences not supported by their sources. v3: a correction misreported the Ynet article on teff colour. v4 **CONFORME**. The orchestrator continued past the two-refusal rule here, on the site manager's instruction to resume, and says so |
| 8/9. Articles | Buna: refused once (a sentence attributed to NPR went beyond the source), corrected, **CONFORME**. Siga wat / tibs: **CONFORME** first pass, with 6 precision tweaks. Injera: refused once, corrected, **CONFORME**. The refusal covered three points: (a) the text called the restaurant's injera "naturally gluten-free", which is an open question to the owner; (b) an "Amharic name" detail was not on the ASIF page; (c) one attribution was ambiguous |
| 10. Integration | **CONFORME**. The content file is identical to the validated objects; 14 posts, HE = EN; one related-post cycle. Type-check, lint (the 3 pre-existing warnings), `verify-seo-contract`, build, and `verify-rendered-seo` on a local production server all pass. The sitemap has 40 URLs |

- Two sub-agents (titles, briefs) were cut by a usage limit mid-cycle and relaunched.
- Nothing was changed in GA4 or Search Console.

Independent number check of this report: first pass refused on 2 of about 580 recomputed figures (the count of "gluten-free" places: seven, not eight, with one place missing from the list; a sentence on the tagged URL's query positions that only held for its 9 main queries); both corrected, second pass CONFORME (the two fixes plus 25 other figures spot-checked against the raw exports). The deployment paragraphs were added afterwards by the orchestrator from the production check.

**Changes to the scheduled-task instructions (`SKILL.md`, local file, not in this repository)** — a "procedure lessons" section was appended on 2026-12-01, and why:
- collect through the MCP tools only (a script reading the Google credentials gets the agent refused);
- skip window C until late June 2027 (no Search Console data before 2026-06-27);
- always give totals with and without the tagged home URL (Search Console lists it as a separate page);
- never store article fragments as `.ts` under `seo-data/` (the build compiled them and failed once);
- a failed `git push` or an exhausted indexing quota is reported, not worked around;
- no first names in the committed report (public repository);
- from the second round on, verifiers check the diff and what changed, with corrections given as find → replace pairs (full re-reviews kept surfacing new details and delayed convergence on steps 5 and 7).
The two-refusal stop rule itself was not changed; it is decision #3 above.
