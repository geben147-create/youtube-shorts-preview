- 2026-11-30 16:5x KST | 캐시 채널 RSS(1078곳 점검) | 2A 반려동물 | 신규 26편/16채널 | collected-v8-part-68.json(collected-v8.json 불변, 2576행) | PR#281 merge a67a765 | 차단 없음 | 다음: 생산성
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
- 2026-11-29 14:5x KST 2A DIY·공예 run: +40 신규 Shorts(40채널, 구독 1M 미만, 이상치 3행), V8 total 1863; PR #91; main 2256c6e; 마지막 분야 DIY·공예; next gaming
- 2026-11-29 15:4x KST 2A 자동차 run: +40 신규 Shorts(40채널, 구독 1M 미만, 이상치 7행), V8 total 1923; PR #97; main 90f1bb1; 마지막 분야 automotive; next music teaching
- 2026-11-29 15:5x KST 2A 음악 교육 run: +40 신규 Shorts(40채널, 구독 1M 미만), V8 total 1963; PR #99; main 1ae592c; 마지막 분야 music teaching; next art/drawing
- 2026-11-29 15:4x KST 2A 미술·드로잉 run: +40 신규 Shorts(40채널, 구독 1M 미만, 이상치 5행), V8 total 2003; PR #102; 병합 main SHA 263216e1f4ec883251756376878c24c56a2e4c37; 마지막 분야 art/drawing; next finance for seniors
- 2026-11-29 15:55 KST 2A 시니어 금융 run: +26 신규 Shorts(26채널, 구독 1M 미만), V8 total 2029; PR #104; main 6a53977; 마지막 분야 senior finance; next travel hacks
- 2026-11-29 2026. 11. 29. KST | 생산성 | 2C(폴백A, 캐시 채널 RSS) | +63행 | 누적 V8 2111 | SHA 1c3d8f7 | 차단: 없음(REPL fetch만 실패, 탭으로 우회) | 다음: 반려동물
- 2026-11-29 19:5x KST | 생산성 | 2C(폴백A, 캐시 채널 RSS) | +38행 | 누적 V8 2149 | 병합 main SHA 24820d7 | PR #121 | 차단: 없음(REPL fetch 실패, 탭 evaluate로 우회) | 다음: 반려동물
- 2026-11-29 19:50 KST | 생산성 | 2C(폴백A, 캐시 채널 RSS) | +40행 | 누적 V8 2189 | 병합 main SHA 8559a0c | PR #123 | 차단: 없음(REPL fetch 실패, 탭 evaluate로 우회) | 다음: 반려동물
- 2026-11-29 20:50 KST run-52oRLM7cGU8m1X7U | 분야: 혼합(캐시 채널) | 2C fallbackA | 신규 52편/17채널 | V8 누적 2241행(검증) | SHA a39ce65 (merge 49ad2ad) | 차단 없음 | 다음: 건강팁/시니어 금융
- 2026-11-29 20:58 KST | 혼합(캐시 채널) | 2C fallbackA(채널 RSS) | 신규 30편/14채널 | V8 누적 2271행(검증) | 병합 main SHA 6cb5aa4 | PR #129 | 차단 없음 | 다음: 건강팁/시니어 금융

- 2026-11-29 20:5x KST | 2B 저점유 신규채널(생산성) | 신규 46편 | 누적 V8 2,317 | SHA faf121c | 블로커 없음(이전 보류분 반영) | 다음: 건강 팁
- 2026-11-29 21:05 KST | 혼합(캐시 채널) | 2C fallbackA(채널 RSS) | 신규 45편/12채널 | V8 누적 2392행(검증) | 병합 SHA 9e8ff25 | PR #134 | 차단 없음 | 다음: 건강팁/시니어 금융
- 2026-11-29 21:13 KST · 섹터 RSS 교차검증(2C 중심) · 신규 33편/11채널 · 누적 V8 2425 · merge 500e38d · 차단 없음 · 다음 섹터 펫/생산성
- 2026-11-29 21:27 KST | 혼합(캐시 채널) | 2C(채널 RSS) | 신규 35편/15채널 | 누적 V8 2460 | 병합 main SHA dd9b820 | PR #145 | 차단: REPL의 youtube fetch 실패, 탭 evaluate로 우회 | 다음: 건강팁/시니어 금융
- 2026-11-29 21:31 KST | 혼합(캐시 채널) | 2C(채널 RSS) | 신규 65편/22채널 | part 파일 collected-v8-part-01.json(collected-v8.json 2576행 불변) | 병합 SHA 766028b | PR #151 | 차단: REPL fetch 실패, 탭 evaluate로 우회 | 다음: 건강팁/시니어 금융
- 2026-11-29 21:45 KST 2C 혼합(캐시 채널) run: +138 신규 Shorts(19채널, 구독 1M 미만); part file collected-v8-part-02.json; PR #153; main eda02ba; blocker 없음; next 다음 순환 분야
- 2026-11-29 21:41 KST | 혼합(캐시 채널) | 2C | 신규 50편/16채널 | collected-v8-part-03.json | 병합 5f0daa5 | 차단 없음 | 다음: 2A 분야 순환
- 2026-11-29 21:47 KST | 생산성 | 1A | 신규 35편/32채널 | collected-v8-part-04.json | 병합 95ab4c5 | 차단 없음 | 다음: 2A 분야 순환
- 2026-11-29 22:02 KST | 생활·교육·라이프 혼합(RSS 캐시 채널) | 2A | 신규 51편/20채널 | collected-v8-part-07.json | PR #162 병합 dc9b299 | 차단 없음 | 다음: 2B 분야 순환
- 2026-11-29 22:20 KST | 요리·생활 혼합(RSS 캐시 채널) | 2A | 신규 50편/29채널 | collected-v8-part-10.json | PR #168 병합 01848a1 | 차단 없음 | 다음: 2B 분야 순환
- 2026-11-29 22:4x KST | 혼합(캐시 채널) | 2C(채널 RSS) | 신규 40편/15채널 | collected-v8-part-14.json(collected-v8.json 2576행 불변) | PR #176 병합 58e3ce0 | 차단 없음 | 다음: 건강팁/시니어 금융

- 2026-11-29 22:37 KST | 확장 혼합 | 2C | 신규 40편/24채널 | collected-v8-part-15.json | merge ce5a01e (PR #178) | 차단 없음 | 다음: 건강 팁
- 2026-11-29 22:43 KST | 확장 혼합(RSS 캐시 채널) | 2C | 신규 50편/31채널 | collected-v8-part-16.json(collected-v8.json 2576행 불변) | PR #181 병합 6e0ecfa | 차단 없음 | 다음: 건강팁/시니어 금융
- 2026-11-29 22:50 KST | 확장 혼합(캐시 채널) | 2C(채널 RSS) | 신규 50편/19채널 | collected-v8-part-17.json(collected-v8.json 2576행 불변) | PR #183 병합 97bde39 | 차단 없음 | 다음: 건강 팁
- 2026-11-29 22:52 KST | 확장 혼합(RSS 캐시 채널) | 2C | 신규 50편/19채널 | collected-v8-part-18.json(collected-v8.json 2576행 불변) | PR #184 병합 8977a7f | 차단 없음 | 다음: 건강 팁
- 2026-11-29 23:00 KST | 확장 혼합(RSS 캐시 채널) | 2C | 신규 50편/14채널 | collected-v8-part-19.json(collected-v8.json 2576행 불변) | PR #186 병합 8376346 | 차단 없음 | 다음: 건강 팁
- 2026-11-29 23:07 KST | 혼합(RSS 캐시 채널) | 2A | 신규 73편/13채널 | collected-v8-part-21.json(collected-v8.json 불변) | PR #190 병합 5ecc4b9 | 차단 없음(blocked-until 만료 후 RSS+oEmbed) | 다음: 건강 팁
- 2026-11-29 23:13 KST | 혼합(RSS 캐시 채널) | 2A | 신규 50편/47채널 | collected-v8-part-22.json(collected-v8.json 불변) | PR #192 병합 00c35a5 | 차단 없음(RSS+shorts 페이지 조회) | 다음: 건강 팁
- 2026-11-29 23:27 KST | 혼합(RSS 캐시 채널) | 2C | 신규 50편/21채널 | collected-v8-part-25.json(collected-v8.json 불변) | PR #197 병합 5dfad5e | 차단 없음(shorts 페이지 fetch 실패→oEmbed 113×200 확인, 길이 null) | 다음: 건강 팁
- 2026-11-29 23:33 KST | 혼합(RSS 캐시 채널) | 2C | 신규 50편/23채널 | collected-v8-part-26.json(collected-v8.json 불변 2576행) | PR #199 병합 6ef7f0c | 차단 없음(oEmbed 113×200 확인, 길이 null) | 다음: 건강 팁
- 2026-11-29 23:46 KST | 혼합(RSS 캐시 채널) | 2A | 신규 50편/11채널 | collected-v8-part-29.json(collected-v8.json 불변) | PR #205 병합 2b0b340 | 차단 없음(oEmbed 113×200 확인, 길이 null) | 다음: 건강 팁
- 2026-11-29 23:48 KST | 혼합(RSS 캐시 채널) | 2A | 신규 50편/18채널 | collected-v8-part-30.json(collected-v8.json 불변) | PR #207 병합 bf196c0 | 차단 없음(oEmbed 113×200 확인, 길이 null) | 다음: 건강 팁
- 2026-11-29 23:54 KST | 혼합(RSS 캐시 채널) | 2A | 신규 50편/35채널 | collected-v8-part-31.json(collected-v8.json 불변) | PR #209 병합 eebfb7d | 차단 없음(oEmbed 113×200 확인, 길이 null) | 다음: 건강 팁

- 2026-11-30 00:03 KST | 채널 RSS 재수집(분야 혼합) | 2A | 신규 54편/13채널 | collected-v8-part-32.json | SHA 59edfa9 | 장애 없음 | 다음: 분야 순환 계속
- 2026-11-30 00:20 KST | 채널 RSS 재수집(분야 혼합) | 2A | 신규 50편/19채널 | collected-v8-part-34.json(collected-v8.json 2576행 불변) | PR #215 병합 105ba44 | 장애 없음(oEmbed 113×200 확인, 길이 null) | 다음: 분야 순환 계속
- 2026-11-30 00:2x KST | 채널 RSS 재수집(분야 혼합) | 2A | 신규 45편/22채널 | collected-v8-part-35.json | PR #217 병합 2066d50 | 장애 없음(oEmbed 113×200 확인, 길이 null) | 다음: 분야 순환 계속

- 2026-11-30 00:3x KST RSS 캐시 채널 혼합 2A run: +53 신규 Shorts(16채널), collected-v8-part-37.json, PR #221 merge 2a941e5, 차단 없음; next 건강 팁
- 2026-11-30 00:40 KST | 런 qbeVZNDeo8t5rsa6 | 분야 RSS 캐시 채널 혼합 | 2A | 신규 50편/21채널 | collected-v8-part-38.json | 병합 SHA c1f245a(c1f245a63a456f3a12abdb4c74467beba5dc3697) | 차단 없음(브라우저 컨텍스트 fetch 사용) | 다음: 건강/시니어 금융 순환
- 2026-11-30 00:4x KST | 채널 RSS 재수집(분야 혼합) | 2A | 신규 47편/15채널 | collected-v8-part-39.json | PR#224 278c39f | blocker 없음 | 다음: 건강 팁
- 2026-11-30 12:43 KST | 기존 채널 RSS 혼합 | 2A | 신규 57편/14채널 | collected-v8-part-40.json | merge 1852fce | blocker 없음 | 다음: 건강 팁
- 2026-11-30 12:58 KST | 기존 채널 RSS 혼합 | 2A | 신규 77편/채널 약 40 | collected-v8-part-41.json | 병합 f976177 | 차단 없음(서버 fetch는 막혀 브라우저 내 /shorts 확인) | 다음: 건강 팁
- 2026-11-30 12:5x KST | 채널 RSS 혼합(캐시 채널 교차검증) | 2C | 신규 40편/18채널 | collected-v8-part-43.json | PR#231 merge 93cd970 | 차단 없음(브라우저 내 youtubei player로 길이·조회 확인) | 다음: 건강 팁

- 2026-11-30 13:0x KST | 기존 채널 RSS 혼합(건강 팁 순환) | 2A | 신규 40편/20채널 | collected-v8-part-44.json | PR#232 merge feba11e | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 13:06 KST | 기존 채널 RSS 혼합 | 2A | 신규 50편/17채널 | collected-v8-part-45.json(collected-v8.json 불변) | PR#233 merge c57ce2f | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 13:1x KST | 기존 채널 RSS 혼합 | 2A | 신규 50편/22채널 | collected-v8-part-46.json | PR#235 merge f957366 | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 13:3x KST | 기존 채널 RSS 혼합(캐시 채널 45곳 점검) | 2A | 신규 38편/8채널 | collected-v8-part-48.json(collected-v8.json 불변) | PR#239 merge 19d9faf | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 13:4x KST | 채널 RSS 확장(캐시 채널 70곳 점검) | 2A | 신규 45편/14채널 | collected-v8-part-49.json(collected-v8.json 불변) | PR#241 merge 8b6a62d | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 13:5x KST | 채널 RSS 확장(캐시 채널 400곳 점검) | 2A | 신규 45편/19채널 | collected-v8-part-51.json(collected-v8.json 불변) | PR#245 merge f2519e8 | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)

- 2026-11-30 13:5x KST | 캐시 채널 RSS(30곳 점검) | 2C | 신규 42편/12채널 | collected-v8-part-52.json(collected-v8.json 불변) | PR#247 merge 8bc66f6 | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)

- 2026-11-30 13:5x KST | 캐시 채널 RSS(40곳 점검) | 2C | 신규 47편/17채널 | collected-v8-part-53.json(collected-v8.json 불변, 2,576행 유지) | PR#249 merge d0f82e7 | 차단 없음(브라우저 내 /shorts 확인) | 다음: 금융(시니어)
- 2026-11-30 14:0x KST | 캐시 채널 RSS(80곳 점검) | 2C | 신규 82편/22채널 | collected-v8-part-54.json(collected-v8.json 불변) | PR#251 merge f325796 | 차단 없음 | 다음: 금융(시니어)
- 2026-11-30 14:1x KST | 캐시 채널 RSS(160곳 점검) | 2A(건강 팁 순환) | 신규 73편/23채널 | collected-v8-part-55.json(collected-v8.json 불변, 2576행) | PR#253 merge 939a7ea | 차단 없음 | 다음: 금융(시니어)
- 2026-11-30 14:2x KST | 캐시 채널 RSS(160곳 점검, 금융·시니어 혼합) | 2A | 신규 50편/14채널 | collected-v8-part-56.json(collected-v8.json 불변) | PR#255 merge 742dacf | 차단 없음 | 다음: 여행 꿀팁
- 2026-11-30 15:51 KST | 캐시 채널 RSS(60곳 점검) | 2A | 신규 69편/16채널 | collected-v8-part-58.json(collected-v8.json 불변) | PR#259 merge 1cbb678 | 차단 없음 | 다음: 여행 꿀팁
- 2026-11-30 16:0x KST | 캐시 채널 RSS(400곳 점검, 혼합) | 2B | 신규 50편/25채널 | collected-v8-part-60.json(collected-v8.json 불변) | PR#264 merge dec26ac | 차단 없음 | 다음: 여행 꿀팁
- 2026-11-30 16:2x KST | 캐시 채널 RSS(200곳 점검) | 2A 여행 꿀팁 | 신규 50편/23채널 | collected-v8-part-61.json(collected-v8.json 불변, 2576행) | PR#266 merge 11024fe | 차단 없음 | 다음: AI 도구
- 2026-11-30 16:2x KST | 캐시 채널 RSS(200곳 점검, 혼합) | 2A | 신규 31편/19채널 | collected-v8-part-62.json(collected-v8.json 불변) | PR#268 merge f12b61c | 차단 없음 | 다음: AI 도구
- 2026-11-30 16:3x KST | 캐시 채널 RSS(150곳 점검, 혼합) | 2A | 신규 23편/11채널 | collected-v8-part-63.json(collected-v8.json 불변) | PR#270 merge 359a8da | 차단 없음(셸 fetch 실패→브라우저 탭으로 우회) | 다음: AI 도구
- 2026-11-30 16:26 KST | 캐시 채널 RSS(120곳 점검) | 2A AI 도구 | 신규 34편/20채널 | collected-v8-part-64.json(collected-v8.json 불변) | PR#272 merge 794753b | 차단 없음 | 다음: 어린이 교육
- 2026-11-30 16:36 KST | 캐시 채널 RSS(약 190곳 점검) | 2A AI 도구 | 신규 38편/15채널 | collected-v8-part-65.json(collected-v8.json 불변) | PR#275 merge 0b4f48d | 차단 없음 | 다음: 어린이 교육
- 2026-11-30 16:4x KST | 캐시 채널 RSS(1079곳 점검) | 2A 어린이 교육 | 신규 48편/43채널 | collected-v8-part-66.json(collected-v8.json 불변, 2576행) | PR#277 merge ac61867 | 차단 없음 | 다음: 요리 팁
- 2026-11-30 16:5x KST | 캐시 채널 RSS(120곳 점검) | 2A 요리 팁 | 신규 50편/22채널 | collected-v8-part-67.json(collected-v8.json 불변, 2576행) | PR#279 merge 92ebf86 | 차단 없음 | 다음: 반려동물
- 2026-11-30 17:0x KST | 캐시 채널 RSS(120곳 점검) | 2A 생산성 | 신규 49편/16채널 | collected-v8-part-69.json(collected-v8.json 불변, 2576행) | PR#284 merge c85be78 | 차단 없음 | 다음: 역사/전쟁 그래픽
- 2026-11-30 07:59Z | 혼합(캐시 채널 RSS) | 2A | 신규 37편/18채널 | collected-v8-part-70.json | PR #286 f374253 | 없음 | 다음: 건강 팁
- 2026-11-30T09:57Z | 혼합(캐시 채널 RSS) | 2A | 신규 30편/21채널 | collected-v8-part-71.json | 99a3fa2 | blocker: 없음 | next: 2B
2026-11-30T11:06Z | 혼합(캐시 채널 RSS) | 2A | 신규 45편/29채널 | collected-v8-part-72.json | PR #290 d96f67d | blocker: 없음 | next: 2B
2026-11-30T11:10Z | 혼합(캐시 채널 RSS) | 2A | 신규 50편/34채널 | collected-v8-part-73.json | PR #292 f7d4468 | blocker: 없음 | next: 2B
2026-11-30T11:2xZ | 혼합(캐시 채널 RSS) | 2B | 신규 50편/27채널 | collected-v8-part-74.json | PR #294 e051333 | blocker: 없음 | next: 2C
2026-11-30T11:2xZ | 혼합(캐시 채널 RSS) | 2C | 신규 50편/24채널 | collected-v8-part-75.json | PR #296 5e257ad | blocker: 없음 | next: 1A
2026-11-30T13:51Z | 혼합(캐시 채널 RSS) | 1A | 신규 50편/12채널 | collected-v8-part-76.json | PR #298 c9c1441 | blocker: 없음 | next: 1A
