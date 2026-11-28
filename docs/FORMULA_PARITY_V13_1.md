# FORMULA_PARITY_V13_1 — SOTDA 34 formulas × Shorts implementation

- Source: `only-34logic-41126/formulas/FORMULA_MASTER.md` v4.1 Final (2026-04-06, 34 formulas = 21 MUST + 13 KEEP, 116 tests listed in the source). Read via logged-in GitHub page on 2026-11-28.
- Longform reference (read-only): `youtube-longform-revenue` 19 files read 2026-11-28 (lf-metrics.js 16 tests/131 asserts, lf-plus.js 5 tests/31 asserts). Longform implements 2 SOTDA IDs as variants (CH-2, CH-3) and 8 partially.
- Shorts implementation files: `shorts-opp.js` (V13.1 20 indicators, models, channel type, sector stats), `shorts-hero.js` (per-video facts `F()`, cards, panels), `shorts-workspace.js` (existing gallery metrics), `repro-v2.js` (`ShortsEvidence.rpm/stats/actualVPH/recurring`), `shorts-lab.js` (subscriber X, channel age), `shorts-top.js`, `shorts-earn.js`.
- Status legend: **작동** = computed on the public page from available data · **변형** = computed with a documented substitution · **부분** = structure present, input mostly missing · **자료 없음** = input not obtainable from public data (no fake estimate) · **미구현**.
- Shorts test: browser regression on the public page (see runlog). No automated unit test file exists for the shorts repo yet.

| # | ID | Name | Formula (source) | Shorts inputs | Shorts implementation | Status | Missing data / note |
|---|---|---|---|---|---|---|---|
| 1 | D-1c | gap_score | (demand − supply)/demand | sector demand, supply | — | 자료 없음 | search demand (E-1a) not collected; competition proxy in V13.1 #16 instead |
| 2 | D-3b | modified_z | 0.6745(x−median)/MAD | channel view series | — | 미구현 | needs per-channel time series; sample is popularity-biased |
| 3 | D-4a | alert_level | z thresholds 5/3.5/3/2 | modified_z | — | 미구현 | depends on D-3b |
| 4 | D-2a | surge_z | (today − rolling_mean)/rolling_std | daily keyword/mention counts | — | 자료 없음 | no daily series |
| 5 | E-1a | search_volume | KeywordTool / Google Trends | keyword volume | — | 자료 없음 | external paid source |
| 6 | D-1a | demand | norm(search_vol)×(1+growth_30d) | search volume | `shorts-opp.js sectors()` D = sector median-view percentile per market | 변형 | uses view-demand proxy, not search volume |
| 7 | D-1b | supply | norm(video_count)×avg_optimization | sector upload count | `sectors()` A = 30-day uploads in sample | 변형 | sample only, no optimization factor |
| 8 | A-1 | z-VPH | (current_vph − avg)/std | 2+ observations | `repro-v2.js actualVPH` (existing) + V13.1 #11 percentile | 부분 | only records with two timed observations |
| 9 | A-3 | final_score | z_vph×multiplier×50+50 | z-VPH | — | 미구현 | depends on A-1 coverage |
| 10 | B-3b | shorts_vph | views/hours, decay 48h | timed observations | `repro-v2.js actualVPH`; cards show "누적÷경과일(실제 VPH 아님)" separately | 부분 | single observation for most rows |
| 11 | B-2a | completion_rate | watch_time/(views×duration) | Studio retention | — | 자료 없음 | private analytics; not estimated |
| 12 | C-1b | avg_view_pct | avg_duration/length×100 | Studio | — | 자료 없음 | private |
| 13 | B-4a | shorts_er | (L+2C+3S)/views | likes, comments, shares | `shorts-hero.js` like ratio, comment ratio shown | 부분 | shares not public |
| 14 | B-5 | Shorts/Long branch | is_short → thresholds | duration | collection keeps only `/shorts/` URLs | 작동 | — |
| 15 | C-1a | like_ratio | likes/views | likes, views | `shorts-hero.js` 추가 지표 "좋아요율" | 작동 | likes hidden → 미확인 |
| 16 | C-3a | satisfaction | 0.40ret+0.25like+0.20sent+0.15sub | retention, sentiment | — | 자료 없음 | retention private, sentiment not collected |
| 17 | B-1 | is_short | dur≤60 or (≤180 & #Shorts) | duration, URL | collection filter (URL stays /shorts/) | 변형 | URL test replaces duration rule (YouTube allows up to 180 s) |
| 18 | A-2 | Red Ocean Mult | 1+min(sat×w, cap−1) | saturation | — | 미구현 | could use #16 competition later |
| 19 | C-2a | comment_sentiment | mean NLP score | comment texts | — | 자료 없음 | comments not collected |
| 20 | CH-1 | channel_momentum | (views_30d/prev)×(subs_30d/prev) | 30-day deltas | — | 자료 없음 | needs two monthly snapshots; shown as 미확인 on cards |
| 21 | CH-2 | views_per_subscriber | avg_views/total_subs | views, subs | `shorts-lab.js facts().x`, `shorts-hero.js F().xm` (per-video X) + V13.1 #8 | 변형 | per-video X (longform uses per-video/median too) |
| 22 | CH-3 | outlier_ratio | video_views/channel_avg | channel sample | `F().outl` (median, self excluded, ≤20 recent) and `outlMean` (mean) + ratio of ≥2/3/5/10× | 작동 | current cumulative, not same-age |
| 23 | CH-4 | content_efficiency | views_30d/videos_30d | 30-day views | `F().eff` = sample views/sample count (label: 표본) | 변형 | 30-day window not available |
| 24 | CH-5 | upload_consistency | std(upload_intervals) | upload dates | `F().intStd/intMean` from sample dates | 변형 | sample is not consecutive |
| 25 | CH-6 | audience_credibility | ER vs VPS cross-check | ER, VPS | — | 미구현 | flagged manually only (e.g. X>1000) |
| 26 | C-2b | sub_conversion | subs_gained/views | per-video subs gained | — | 자료 없음 | private |
| 27 | CH-7 | channel_health_score | 7-indicator weighted | ER, consistency, VPS, efficiency, frequency, conversion, credibility | — | 부분 | 3 of 7 inputs available (VPS, efficiency, consistency) |
| 28 | D-4b | growth_trigger | growth_7d>200% | 7-day growth | — | 자료 없음 | needs D7 snapshots |
| 29 | E-2a | opportunity_score | vol25+comp_inv25+trend20+rpm15+gap15 | search vol, competition, trend, rpm, gap | replaced by V13.1 20-indicator score (`shorts-opp.js calc`) | 변형 | user-specified V13.1 weights supersede |
| 30 | E-1b | competition | f(result_count, avg_views, authority) | sector sample | `sectors()` comp = 0.4A+0.3B+0.3C percentiles → V13.1 #16 | 변형 | sample-based, not market census |
| 31 | E-2b | revenue_estimate | (vol/1000)×niche_RPM×rank_prob | views, RPM | `ShortsOpp.models()` M2/M3/M5/AIR; existing `modelAmount` | 작동 | rank_prob not used (views are observed) |
| 32 | B-6 | RPM Proxy | niche×geo×season×music | niche, geo | M3 = USD niche×geo×0.02×fx (`repro-v2.js rpm`, `ShortsOpp.models`) | 변형 | season/music factors not applied |
| 33 | E-2c | rank_probability | max(0, 1−competition/100) | competition | — | 미구현 | not needed with observed views |
| 34 | E-3b | seasonal_adjust | Q4 1.3×, Q1 0.85× | month | — | 미구현 | not applied to avoid unsourced multipliers |

Summary: 작동 5 · 변형 12 · 부분 6 · 자료 없음 11 (incl. private analytics) · 미구현 7 → counted per row above (some rows overlap categories in notes).

## Additional (non-SOTDA) formulas carried over

| Name | Formula | Source | Shorts location | Status |
|---|---|---|---|---|
| business-fit-v1 | S=25P+25C+20H+15T+10X+5N | longform `lf-metrics.js` | unchanged; shorts keeps existing `businessScore` preset | 보존 |
| M1 same-channel RPM | actual revenue ÷ same-period monetized views ×1000 | MASTER | `ShortsOpp.models` M1 row | 자료 없음 |
| M2 similar channels | P25/P50/P75 of ≥2 independent channels | MASTER | `models` M2 (public creator statements, labelled no-proof) | 부분 (JP only) |
| M3 vidIQ | USD×geo×0.02×fx, ×0.6/×1.6 | existing | `repro-v2.js rpm`, `models` | 작동 |
| M4 N3 | 2,000/3,500/6,000 etc. | longform | not applied to Shorts (longform only) | 보존·미적용 |
| M5 P1 | 250 KRW/1000 | existing | `rpm('M5')`, `models` | 작동 |
| AIR country | engaged views ÷1000 × USD × fx; engaged = views × conv% | air.io 2026-11-11 | `ShortsOpp.airKRW`, 19 countries | 작동 |
| breakeven views | cost ÷ RPM × 1000 | MASTER | `models().breakeven` | 작동 |
| hourly net profit | (mid − cost)/(work hours) | MASTER | V13.1 #2 (work = input or observation estimate) | 부분 |
| P25/P75/trimmed mean | quantiles, 10% trim | longform | `F().p25/p75/trim` | 작동 |
| top-video share / TOP3 | max/sum, top3/sum, warn >35% | longform | `F().top1/top3` | 작동 |
| K/n | successful later independent channels / later channels (n≥5) | longform | `sectors()` → #15 | 작동(표본) |
