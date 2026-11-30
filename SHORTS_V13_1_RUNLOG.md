# SHORTS V13.1 RUNLOG

## 2026-11-28 parent session fUHpjDpBdOFRT6Jm

- PR #27 (`8e45a3b`): `shorts-opp.js` V13.1 20-indicator score, AIR 19-country DB, M1–M5 comparison, channel-type classifier, sector K/n & competition, 13 sort menus (hero + main gallery default `h_opp`), TOP20 production list, new/low-sub TOP100, provisional TOP100, country/language table.
- PR #28: performance fix (row cache, channel-type memo), ease-audit 29 rows (part A + B), docs.

### Data added (all reused existing collected-v7.json 3,820 videos; no full re-collection)
| File | Rows | Source | Kind |
|---|---|---|---|
| air-country-rpm.json | 19 AIR countries (all values match air.io page, published/updated 2026-11-11, period not stated), 6 extra countries (no measured Shorts RPM; modeled/all-format values shown as reference only, not used), 25 PPP rows (World Bank 2025, AE 2024, TW IMF) , AIR niche rows (2026-09-17) | air.io, World Bank | measured source values |
| product-evidence.json | 28 fields: stage 1.0×1, 0.75×1, 0.5×16, 0.25×4, null×6 | web search (not page-verified) | reference |
| ease-audit.json | 29 video observations (10-item 0/1/2), 5–8 frames each | public Shorts viewing | assumed (not pilot) |
| compare-sites.json | 72 rows, 24 channels × Nox/Vling/vidIQ, 66 with values | public site screens | site estimates, not payouts |

### Indicator status (per video, computed live)
- Always computable when public counts exist: #7, #8, #12, #13, #14, #20.
- Sector-level (sample): #15 K/n (n≥5), #16 competition, #17 global (D/R/C, E unknown), #18 purchasing power (PPP only, conversion unknown).
- #5 product stage: sector mapping from product-evidence.json.
- #3 AI ease & #2/#19 work time: only videos/channels with ease-audit observation.
- #1: settlement if any, else scenario (assumed).
- #4: needs ≥10 videos in channel sample.
- #6 real monetization days: not public → null; YPP projection shown separately.
- #9 D7 and #11 real VPH: null without timed observations (reference shown separately).

### Tier counts on hero TOP30 (public page check 2026-11-28)
- 근거 충족 3 · 추가 검증 16 · 잠정 11; top A 55.6 / W 83%.

### Known limits
- Market = title language (KR/JP); English titles get no country RPM.
- Channel type = keyword + metadata (+ observed ad overrides), not final.
- Production TOP20 still includes re-edit channels (marked as risk when observed).
- Ease-audit targets were matched to fields by keyword; about 4/14 (part A) and several in part B do not fit their field topic.
- No new video collection this run (target 35→100→… per field not started).

### Next
1. Timed observations (D1/D7/VPH) for top-100 candidates to fill #9/#11.
2. Ease-audit for top-20 production fields' leading channels (3 videos each) with correct field match.
3. New collection per priority field (35 per field first), dedupe by video/channel ID.
4. Channel-type manual check for top-100 opportunity channels.


## 2026-11-28 23:25 KST run
- Item: priority 1 (timed view observation, first snapshot)
- observations-v13.json: 18 videos, cumulative public views with KST time (PR #31); D1/D7/VPH null until second observation
- New unique videos/channels: 0; new revenue estimates: none; W coverage unchanged
- Base SHA fd15ea8e85e3d18d864b68abbc8eada6513a1e80
- Next: re-observe same ids to compute VPH/D1


## 2026-11-29 00:00 KST parent session — V8 +1,013 (PR #33, main 06408f0)
- collected-v8.json: 1,013 unique Shorts, 292 channels, 0 overlap with existing 3,797 video IDs / 1,562 channel IDs. Total on page 4,833.
- By category (incl. shared): 1A 260 · 2A 250 · 2B 271 · 2C 256. 24 videos tagged in two categories.
- 1A: 26 channels (22 success, 4 fail-check), 9 languages. 2A: 150 per-video (5M+, 85 within 365 days) + 25 monthly channels. 2B: 46 channels created ≤365 days (28 within 90 days), ≤50k subs; 13 channels with 2+ of recent 4 at 100k+. 2C: 8 formats × 8 channels recent 4 → K/n 10/64 (only one new channel succeeded: 스낵단편).
- Data limits: 103 rows flagged 이상치 확인 필요; comments mostly null; 67 1A rows lack duration (bot check fallback); AI evidence 29 rows.
- Next (routine jNqJl1XQYsmDsojB, every 1 min, lock-protected): rotate 1A→2A→2B→2C, ~30–40 new per run, append to collected-v8.json. Last category done by parent: 2C → next 1A.
- 2026-11-29 00:19 KST 2A routine run: +44 new per-video Shorts (44 channels, 5M+ views), V8 total 1097; commit 1207147 (PR #37); next 2B
- 2026-11-29 00:26 KST 2B routine run: +46 new Shorts (7 channels, ≤365d·≤50k subs·100k+ hit + recent 4; 13 flagged 이상치), V8 total 1143; base 605d91f; next 2C
- 2026-11-29 01:22 KST 2B 건축·도시 미스터리 run (arch-new.json 없음, 직접 검색): Step0 보정 0행(미실행), +14 신규 Shorts(2채널: Built Mysteries 49.3K·Cutaway Home 7.81K, 100k+ 상위 3+최근 4), V8 total 1197; base b872f22; 분야 순환 미착수(health 대기); next health
- 2026-11-29 09:44 KST 2A 건강 run: Step0 보정 0행(미실행), +40 신규 Shorts(35채널, 1채널당 ≤3), V8 total 1237; base 3bbbb41; 마지막 분야 health; next pets
- 2026-11-29 10:30 KST 2B 건축·도시 미스터리 run (arch-new.json 변환, strict 11채널): Step0 보정 0행(미실행), +33 신규 Shorts(11채널, 구독 ≤4.3만·가입 ≤365일), 조회·길이는 arch-new.json 값, 좋아요 null; V8 total 1270; 분야 순환 미착수; next pets
- 2026-11-29 11:50 KST 2A 요리 run: Step0 보정 0행(미실행), +40 신규 Shorts(37채널, 채널당 ≤2·구독 1M 미만), V8 total 1335; 마지막 분야 cooking; commit b5b832a; next fitness
- 2026-11-29 11:55 KST 1A 운동 run: Step0 보정 0행(미실행), +40 신규 Shorts(40채널, 채널당 1·구독 1M 미만, 이상치 표시 3행), V8 total 1375; 마지막 분야 fitness; next real estate
- 2026-11-29 12:05 KST 1A 부동산 run: Step0 보정 0행(미실행), +40 신규 Shorts(40채널, 채널당 1, 구독자 null), V8 total 1415; 마지막 분야 real estate; next side-hustle
- 2026-11-29 12:30 KST 1A 부동산·부업·개인금융 run: Step0 보정 0행(미실행), +29 신규 Shorts(29채널, 병합 충돌 후 재병합), V8 total 1481; 마지막 분야 real estate; commit 1cf0814; next language learning
- 2026-11-29 12:45 KST 2C 육아 run: Step0 보정 0행(null 없음), +38 신규 Shorts(38채널, subs/joinDate/chVideos 채움, 이상치 4건 표시), V8 total 1559; 마지막 분야 parenting; commit e8e67ee; next psychology
- 2026-11-29 29/11 KST 2C 건강 팁 run: Step0 chVideos null 40행 보정, +40 신규 Shorts(40채널), V8 total 1559; PR #71; 병합 main SHA f7f736f; next psychology
- 2026-11-29 KST 2A 심리 run: Step0 보정 0행, +40 신규 Shorts(채널당 ≤2, 구독 1M 미만, 이상치 3행), V8 total 1599; PR #73; main d741d0a; 마지막 분야 psychology; next trivia
- 어학 1A +40 (1481→1521, PR #68)
- 육아 2C +38 (1521→1559, PR #69)
- 2026-11-29 13:57 KST 2A 심리 run: Step0 보정 0행(null 없음), +40 신규 Shorts(40채널, 구독 1M 미만), V8 total 1639; PR #75; 병합 main SHA 8258d8532e97ed863b72b81f001179f51d871a8b; next trivia
- 2026-11-29 KST 2A 심리 run: Step0 보정 0행(null 없음), +23 신규 Shorts(23채널, 구독 1M 미만; 동시 실행과 17건 중복 제외), V8 total 1662; 병합 main SHA c8eeeaaeaf93f27badb9d25f22651473830b90a5; 마지막 분야 psychology; next trivia
- 2026-11-29 KST 2A 상식 run: Step0 보정 0행, +40 신규 Shorts(40채널, 구독 1M 미만, 채널당 1), V8 total 1679; PR #79; main 0cd00c6; 마지막 분야 trivia; next space
- 2026-11-29 KST 2A 자연 run: +31 신규 Shorts(31채널, 구독 1M 미만), V8 total 1762; PR #84; main 4a32106; 마지막 분야 nature; next fashion
- 2026-11-29 KST 2A 패션 run: +40 신규 Shorts(40채널, 구독 1M 미만), V8 total 1802; PR #87; main 3236201; 마지막 분야 fashion; next home
- 2026-11-29 KST 2A 홈 run: +21 신규 Shorts(21채널, 구독 1M 미만), V8 total 1823; PR #89; main af67959; 마지막 분야 home; next DIY/crafts
- 2026-11-29 KST 2A DIY·공예 run: +40 신규 Shorts(40채널, 구독 1M 미만), part 파일 collected-v8-part-05.json; PR #158; main a99821b; 블로커 없음; next 반려동물/생산성 순환
- 2026-11-29 22:15 KST 2A RSS 캐시 채널 혼합 run: +50 신규 Shorts(7채널, 구독 1M 미만); part 파일 collected-v8-part-08.json; PR #164; main 833a037; collected-v8.json 불변(2576); 블로커 없음(영상 직접 fetch는 YouTube 탭 안에서 수행); next 반려동물/생산성 순환
- 2026-11-29 22:12 KST 2A RSS 캐시 채널 혼합 run: +48 신규 Shorts(20채널, 구독 1M 미만); part 파일 collected-v8-part-09.json; PR #166; main 7554f60; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-29 22:19 KST 2A RSS 캐시 채널 혼합(반려동물) run: +42 신규 Shorts(15채널, 구독 1M 미만); part 파일 collected-v8-part-11.json; PR #170; main 4ee0243; collected-v8.json 불변(2576); 블로커 없음; next 생산성 순환
- 2026-11-29 22:40 KST 2A 생산성 RSS 캐시 채널 run: +40 신규 Shorts(26채널, 구독 1M 미만); part 파일 collected-v8-part-13.json; PR #174; main 3fae942; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-29 22:59 KST 2A RSS 캐시 채널 혼합 run: +45 신규 Shorts(19채널, 구독 1M 미만); part 파일 collected-v8-part-20.json; PR #188; main 5c792ac; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-29 23:35 KST 2C RSS 캐시 채널 혼합 run: +50 신규 Shorts(21채널, 구독 1M 미만); part 파일 collected-v8-part-27.json; PR #201; main 3bb6b6c; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-30 00:15 KST 2A RSS 캐시 채널 혼합 run: +50 신규 Shorts(14채널, 구독 1M 미만); part 파일 collected-v8-part-33.json; PR #212; main 461efda; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-30 00:25 KST 2A RSS 캐시 채널 혼합 run: +50 신규 Shorts(31채널, 구독 1M 미만); part 파일 collected-v8-part-36.json; PR #219; main 41efece; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-30 13:33 KST 2A RSS 캐시 채널 혼합 run: +77 신규 Shorts(22채널, 구독 1M 미만); part 파일 collected-v8-part-50.json; PR #243; main a5e770b; collected-v8.json 불변(2576); 블로커 없음; next 반려동물/생산성 순환
- 2026-11-30 14:10 KST | 건강·생활 혼합 | 2A | 신규 49편/14채널 | collected-v8-part-57.json | merge 61107f1 | 블로커 없음 | 다음: 시니어 금융
- 2026-11-30 15:55 KST | 시니어 금융 순환 혼합 | 2A | 신규 40편/13채널 | collected-v8-part-59.json | merge fcfe608 | 블로커 없음 | 다음: 반려동물/생산성
