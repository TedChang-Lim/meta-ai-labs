---
type: concept
status: living-reference
created: 2026-12-22
updated: 2026-12-22
last_reviewed: 2026-12-22
owner: 마스터님(임창식)
source: https://www.youtube.com/watch?v=BYhXEb_S1ZE
source_channel: 디자인하는AI
raw: ../raw/ai-branding-skills/
sources: [https://www.youtube.com/watch?v=BYhXEb_S1ZE]
---

# AI 브랜딩 · 상품 화보 100장 · UGC · 브랜드 필름 전 공정 (Living Reference)

> [!WARNING] **Living Reference (갱신 · 폐기) 원칙**
> 이 문서는 **2026-12-22 시점의 최선(Best Practice)**을 담은 참고 서재입니다. 모델 발전으로 특정 기법·규칙이 불필요해지거나 방해되면 강제하지 않고 즉시 갱신·축소·아카이브합니다.
> - **원본 스킬 4종 영구 보관 (`raw/`):** [ai-branding-skills/](../raw/ai-branding-skills/) *(무분별한 전역 스킬 설치를 피하고 필요할 때만 참조·발췌)*
> - **원본 영상:** [AI한테 "로고 만들어줘"라고 하면 망합니다 | 상품 사진 100장과 광고까지 만든 방법](https://www.youtube.com/watch?v=BYhXEb_S1ZE) (디자인하는AI, 2026-12-20, 20분 19초)

---

## 1. 핵심 원리 & 8단계 AI 브랜딩·커머스 전 공정

> *"로고 만들어 줘" 한마디는 AI 슬롭만 낳는다. 승부는 **단계별 기준 잠금(특히 벡터 재작도 + 한국어 브랜드북)**에서 갈린다.*

| 단계 | 작업 내용 | 핵심 포인트 & 도구 |
|:--:|---|---|
| **1** | **브랜드 3요소 확정** | 이름 · 제품 콘셉트 · 슬로건 3가지를 먼저 고정 |
| **2** | **모티프 → 시각 레퍼런스** | 단순 도형 12종으로 아이디어만 확인(직접 로고화 금지) → 실제 시각 레퍼런스 선별 |
| **3** | **로고 시안 24장 → 결함 수정** | Nano Banana 3 등으로 24장 뽑고 *"다시"* 대신 **"가로 늘어짐·자잘한 디테일 제거"**처럼 결함만 지정 |
| **4** | **로고 벡터 재작도 (Redraw)** | 자동 트레이싱(외곽 쭈글쭈글) 금지 → **`logo-vector-redraw.skill`**로 치수만 재고 선·원으로 새로 작도 |
| **5** | **한국어 브랜드북 PDF 제작** | **`brandbook-ko.skill`**로 14~17쪽 PDF + SVG/PNG 묶음 + **`brand.md`(AI 투입용 규칙서)** 자동 생성 |
| **6** | **상품 이미지 60~100장** | **`hf-clothing.skill`** 5블록 프롬프트 + 브랜드북 투입 → 16:9 3패널(앞/뒤/라벨 매크로) 대량 생성 |
| **7** | **전속 모델 시트 & 화보 50장** | 얼굴+앞+뒤 **3면 모델 시트(미드 그레이 배경)** 확정 → 모델+상품+로고 동시 투입해 착용 화보 생성 |
| **8** | **UGC 광고 & 30초 브랜드 필름** | **`higgsfield-ugc.skill`**(폰캠 1원샷 15/30/45초) + 레퍼런스 구조 분석 기반 30초 브랜드 필름 |

---

## 2. 다운로드한 4개 `.skill` 파일 내부 실측 해부

모든 파일이 정상 ZIP 아카이브임을 확인했고, 실제 내부 `SKILL.md`·스크립트·참고 파일을 열어 분석한 결과입니다.

### ① `brandbook-ko.skill` (64,896B · 24개 파일 · **가장 실전 가치 높음!**)
- **원본:** [brandbook-ko.skill](../raw/ai-branding-skills/brandbook-ko.skill)
- **요구 환경:** **Node 18+ · Chrome 계열 브라우저 · 인터넷(글꼴)** — **추가 npm 패키지 설치 0개!**
- **내부 핵심 구성:**
  - 스크립트: `inspect.mjs`(SVG 치수 측정), `trace.mjs`(PNG→SVG), `wordmark.mjs`(워드마크 생성), `build.mjs`(PDF/이미지/묶음 빌드, **약 10초 소요**)
  - 참고서: `references/color.md`, `copy.md`, `brand-json.md`, `logo-cases.md`, `layout-spec.md`
  - 샘플 자산: `assets/example/{brand.json, icon.svg, word.svg}`
- **산출물:** `이름_brandbook.pdf`(14~17쪽) + `pages/` + `overview.png` + `logos/`(SVG/PNG 묶음) + **`brand.md`(다음에 AI 이미지·웹 만들 때 넘기는 규칙 요약본)** + `report.json`
- **건진 보물 규칙 (`color.md` 포함):**
  - 순수 흰색(`#FFFFFF`)·순수 검정(`#000000`) 대신 대표 색 쪽으로 살짝 기운 검정(`#111111`, `#12162B`)과 종이색(`#F8F5EF`, `#F6F7F5`) 사용
  - 면 색 3~4개 + 글자색 1개 + 종이색 1개, 모든 대비 **4.5:1 이상** 자동 검사
  - 크기는 픽셀이 아니라 **글자 높이 `X`와 아이콘 칸 `U`**로 표기
  - *"베이지+벽돌색, 검정+형광 초록, 보라→파랑 그라데이션"* 같은 습관적 AI 색 조합 지양

### ② `logo-vector-redraw.skill` (42,891B · `SKILL.md` 1,254줄 내장 스크립트)
- **원본:** [logo-vector-redraw.skill](../raw/ai-branding-skills/logo-vector-redraw.skill)
- **요구 환경:** **Node 18+ (패키지 0개) · macOS `sips` · Chrome 계열 브라우저**
- **핵심 철학:** 자동 벡터 트레이싱(Autotrace)은 AI 로고의 쭈글쭈글한 모서리·들쭉날쭉한 선 두께(61~71px 혼재)·간격 오차(21/31px)까지 그대로 복사함. 이 스킬은 **이미지에서 치수만 재고, 무한 기준선(직선·원)과 `shift()` 평행 이동으로 처음부터 새로 작도**함.
- **내장 도구 (Appendix에서 자동 추출 가능):** `trace.mjs`, `view.mjs`, `measure.mjs`, `geom.mjs`, `build.mjs`, `qa.mjs`, `arcs.mjs`(곡선 마크용), `guides.mjs`, `lean.mjs`(기울기 적용)
- **자동 QA 검증:** `construction is clean`이 뜰 때까지 자기 교차(`crosses itself`), 간격 균일성(`HAIR`), 카운터(구멍) 주변 최소 두께 자동 검사 + 4K PNG 출력.
- **한계:** 자유로운 붓글씨·손글씨(캘리그래피/스크립트)는 대상 외.

### ③ `hf-clothing.skill` (18,595B · `SKILL.md` + `references/examples.md`)
- **원본:** [hf-clothing.skill](../raw/ai-branding-skills/hf-clothing.skill)
- **핵심 설계:** 16:9 4K **순백(`#FFFFFF`) 3패널 상품 시트**(왼쪽 앞면 플랫레이 · 가운데 뒷면 · 오른쪽 라벨/프린트 매크로)를 **한 장으로 동시에 생성** → 앞·뒤·라벨 일관성 확보 후 착샷 레퍼런스로 재활용.
- **건진 보물 — 5블록 프롬프트 구조:**
  1. `[1 FRAME]` 패널 개수를 글자로 명시(`exactly three equal-width panels`), 그림자·구분선 금지
  2. `[2 GARMENT]` 핏·원단·중량·마감·구조 묘사 *(색상 언급 금지!)*
  3. `[3 ARTWORK]` `reference 1`/`reference 2` 역할 고정 + 위치는 **착용자 기준(관람자 기준 괄호 병기)** + 크기는 **부위 대비 비율(`75% of body width`)** + 인쇄 기법 명시
  4. `[4 PANEL NOTES]` 뒷면 무지 강제(*"TRUE BACK, NO GRAPHICS"*), 후드 펴기 등 예외 규칙
  5. `[5 COLORWAY]` **맨 마지막 한 줄에만 색상·워싱·부자재 기입** → 이 한 줄만 바꿔 3~5개 컬러웨이를 100% 동일 구도로 비교 가능!
- **수리 원칙:** 실패 시 전체 재작성 금지 — **문제가 생긴 블록에 딱 한 문장만 보강**해 재생성.

### ④ `higgsfield-ugc.skill` (11,933B · `SKILL.md` 323줄 + 30초 완성 프롬프트 예시)
- **원본:** [higgsfield-ugc.skill](../raw/ai-branding-skills/higgsfield-ugc.skill)
- **3대 실패 방지 설계:** ① 마케팅 문구 같은 대본 금지 ② 밀랍 같은 AI 피부·얼굴 변화 방지 ③ 모델하우스 같은 인위적 배경 방지.
- **건진 보물 — 15/30/45초 비트맵 & 대사 규칙:**
  - **15초 (~35단어):** `0~2초 훅 · 2~9초 사용/증명 · 9~13초 결과 · 13~15초 CTA`
  - **30초 (~70단어):** `0~3초 훅 · 3~10초 문제 · 10~17초 데모1 · 17~24초 데모2/증명 · 24~30초 전환/CTA`
  - **45초 (~105단어):** 문제 스토리 → 데모 → 증명 → 의구심 해소 → CTA
  - **2초 훅 규칙:** 첫 문장 10단어 이내 친구 말투 + 첫 프레임부터 이미 움직이는 중. 각 비트마다 **점프 컷**.
  - **금지 클리셰:** `game-changer, obsessed with, must-have, elevate, unlock, say goodbye to, secret weapon, holy grail, revolutionary, effortless, seamless, "you NEED this"`
- **에셋 준비 순서:** `Soul 2.0` 캐스팅 → `Seedream 5.5` **미드 그레이 배경 3면 캐릭터 시트(`@Actor`)** → 제품 착용 시트(`@ActorLook1`) → 생활감 있는 9:16 배경(`@Location`, "phone photo" 느낌) → `Happy Wan` 원샷 영상.
- **12블록 영상 프롬프트 구조:** 사운드 → 포맷 → 레퍼런스 → 캐릭터 → 보이스 → **연기 과제(장면·동기·목표·장애물·전술)** → 첫 프레임 → 훅 → 점프컷 비트 → *"각 대사는 1회만"* → 스타일 → 오디오 마감.
- **필수 윤리 표기:** *"AI 생성 광고이며 실제 고객 후기가 아님"* 명시 + 플랫폼 AI 라벨 ON.

---

## 3. 새미새론AI교육원 초저비용 적용안 (비용 절약 전략)

영상은 유료 Higgsfield Ultra(월 3,000크레딧) 기준이지만, 우리 환경은 아래처럼 **0원~초저비용**으로 같은 공정을 돌릴 수 있습니다.

| 단계 | 영상 원본 도구 | 새미새론AI교육원 가성비 대체 | 예상 비용 |
|---|---|---|---:|
| 로고 시안 24장 | Higgsfield Nano Banana 3 | **Google Flow Nano Banana 3** | **0크레딧** |
| 로고 벡터 재작도 | `logo-vector-redraw.skill` | **로컬 Node 18+ + Chrome (그대로 구동!)** | **0원** |
| 한국어 브랜드북 PDF | `brandbook-ko.skill` | **로컬 Node 18+ + Chrome (그대로 구동!)** | **0원** |
| 상품 3패널 시트 | Higgsfield Seedream 5.5 | Google Flow Nano Banana 3 (또는 핵심만 유료) | **0원~저비용** |
| UGC / 브랜드 필름 | Happy Wan / 유료 모델 | **Flow 360p 10초(10크레딧) 선검증** → 합격작만 720p/유료 | **최저 비용** |

---

## 4. `semiseron.kr` 홈페이지 신규 품목 제안안

- **품목명(안):** **「AI 브랜드 & 커머스 올인원 제작 · 실무 교육」**
- **한 줄 소개:** *로고 벡터 설계부터 한국어 브랜드북 · 상품 화보 100장 · UGC 숏폼 · 30초 브랜드 필름까지 원스톱 완성*
- **핵심 어필 3포인트:**
  1. **깨지지 않는 진짜 브랜드 설계:** 단순 이미지 생성이 아닌 **SVG 벡터 재작도 + 14~17쪽 한국어 브랜드북 PDF + `brand.md`** 납품
  2. **스튜디오·모델비 0원 화보 대량 생산:** 전속 AI 모델 3면 시트 기반 **상품·착용 화보 100장** 단기 완성
  3. **매출 직결 광고까지 원스톱:** 폰캠 감성 **UGC 숏폼 광고 + 레퍼런스 구조 기반 30초 브랜드 필름**
- **적용 대상:** 지역 특산물·로컬 브랜드 · 펜션/공간(원주 신림면 **「수담」** 등) · 중소기업·스타트업 · 소상공인 교육 과정

---

## 5. 관련 페이지
- [[youtube-content-factory-playbook]] — 유튜브 AI 콘텐츠 공장 플레이북
- [[ai-video-camera-prompts-81]] — 카메라 워킹 81가지 프롬프트 사전 (Living Reference)
- [[ai-motion-graphics-terms-24]] — 모션그래픽 24개 용어·프롬프트 팩 (Living Reference)
- [[pension-site-plan]] — 펜션 홈페이지·영상 사전 설계 (원창묵 전 원주시장, 가칭 「수담」)
- [[creative-design-award-playbook]] — 디자인·타이포·캐릭터·공모전 승리 공식
