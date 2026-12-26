---
type: source
status: living-reference
created: 2026-12-24
updated: 2026-12-25
last_reviewed: 2026-12-25
owner: 마스터님(임창식)
tags: [muse-video-2, api-pricing, fal, runware, kie, wavespeed, prompts, json-prompt, lip-sync, animation-techniques, ai-astra, designing-ai]
sources:
  - https://www.youtube.com/watch?v=YT4kRSAOUjY
  - https://www.youtube.com/watch?v=62HVt9C7e2E
  - https://www.youtube.com/watch?v=566agSA5ca4
raw: ../raw/ai-astra-muse-video-2-prompts.pdf
---

# Meta Muse Video 2 API 단가 · 5단계 프롬프트 · JSON 연기 · 애니메이션 17대 연출 기법 (2026-12-25 갱신)

> [!IMPORTANT] **핵심 팩트체크 (2026-12-25 기준)**
> - **Higgsfield 출시 할인 종료:** `1초 = 1크레딧` 특가는 **2026-12-22 종료** → 현재 정가 **`2.75크레딧/초`** *(15초 약 41크레딧)*.
> - **해상도/길이 스펙:** 최대 **`720p`**, **`4~30초`** 1회 생성(사운드 동시 생성). 고화질은 별도 업스케일 필요.
> - 제휴 홍보(*"30초 600원"*) 대신 **구독 없이 저렴한 종량제 API(`fal.ai` 등)로 직접 연결하는 편이 훨씬 유리**하다.
>   - **`fal.ai` 프로모션 티어:** `720p` **`$0.04/초`** → **10초 `$0.40` (~550원) · 30초 `$1.20` (~1,650원)**
>   - **표준 API (`Runware` · `OpenRouter` · `WaveSpeed` · `Kie.ai`):** `720p` **`$0.08/초`** → **10초 `$0.80` · 30초 `$2.40` (~3,300원)**
>   - **V2V/연장 주의:** 입력 영상 길이도 **`$0.08/초`** 별도 과금 (`10초 입력 + 10초 출력 = $1.60`).
>   - **동반 이미지 모델 (`Muse Image 2`):** 장당 `$0.01` *(우리 환경은 **Google Flow Nano Banana 3 = `$0`** 우선 사용)*.

---

## 1. 원본 영상 & 자료

| 영상 | 채널 · 길이 · 게시일 | 핵심 내용 |
|---|---|---|
| [1편 600원 뮤즈비디오 2](https://www.youtube.com/watch?v=YT4kRSAOUjY) | AI 아스트라 · `13:59` · 2026-12-23 | 5단계 초보자 워크플로(아이디어→캐릭터→배경·소품→샷리스트→6블록 프롬프트) + **8쪽 명령어 PDF 공개** |
| [메타 뮤즈 비디오2 공개](https://www.youtube.com/watch?v=62HVt9C7e2E) | AI 아스트라 · `17:32` · 2026-12-18 | **애니메이션 10대 기법** + **액션/코미디 7대 기법** + 실사 한계점·실패 컷 수정 프롬프트 |
| [역대급으로 리얼한 AI에게 연기를 시켜봤습니다](https://www.youtube.com/watch?v=566agSA5ca4) | 디자인하는AI · `21:09` · 2026-12-21 *(Higgsfield 협찬)* | **JSON 구조화 연기 프롬프트(`Why?`)**, `Seedance 2.6` 비교, UGC/액션캠, 9클립 분할 노래 립싱크, `Dark Butterfly` 공수 공개 |

- **영구 보관 PDF (8쪽):** [ai-astra-muse-video-2-prompts.pdf](../raw/ai-astra-muse-video-2-prompts.pdf)
- **참고 외부 링크 (미설치·참조만):** 디자인하는AI 공개 [마켓 리서치 스킬](https://drive.google.com/drive/folders/1ziiyrSDy7qlbvcSyPKRbcxT3aXHK9iKe) (`market-research-skill.zip` — *전역 설치 금지 원칙 유지*)

---

## 2. 냉정한 장단점 평가 (영상 실측 + 댓글 후기)

- **강점:**
  1. 최대 **30초 1회 생성** + 자동 멀티컷 분할 + 네이티브 동시 오디오(최대 3인 보이스) + **정적인 2D/3D 애니메이션·일상 브이로그** 가성비 압도적 (`Seedance 2.6`의 1/6~1/7 가격).
  2. **얼굴 클로즈업 감정 연기·미세 안면근육·상체 제스처·숨소리 완급** — `Seedance 2.6` 대비 확실히 우세 (*"슬픈데 괜찮은 척 밝게 말하기"* 같은 이중 감정 표현 가능).
  3. **날것(UGC) 카메라 연출** — 스마트폰 핸드헬드, 조수석 사고 충격 흔들림, 셀카 팔 떨림, 1인칭 액션캠·어안렌즈·물보라 렌즈 덮임, 대사 후 한 박자 늦게 따라가는 카메라 패닝.
  4. **제품 클로즈업·먹방·동물 리액션** — 작은 로고/글자 유지 + 면 집어먹기·씹기 질감, 원본 사진/영상 없는 JSON 기반 반려동물 쇼츠.
- **단점 (반드시 보완 필수):**
  1. **중복 컷 / 같은 대사 2회 반복** *(편집 필수)*
  2. **컷 순서 꼬임·일관성·공간 인지 부족** (댓글: *"1-2-3이 2-1-3으로 섞임"*, 차량 장면 **운전석/조수석 위치 반전** 지적)
  3. **빠른 액션·댄스·모션 블러 뭉개짐** (춤이 율동화됨, 칼 휘두르기 전 기차가 반으로 갈라지는 물리 인과 오류, 과장 점프)
  4. **한국어 음색·울림 이질감** (AI 아스트라 댓글: *"목소리가 안습"*, 디자인하는AI 댓글: *"시댄스 대비 음성이 약간 울림/탁함"*) → **완성본 광고·강의는 필요 시 `VoiceStudio` / 별도 TTS 믹싱 권장**
  5. **홍보 쇼케이스의 숨은 공수 주의:** `Dark Butterfly` 가상 영화 예고편도 원클릭이 아닌 **생성 4시간 + 후반 작업 6시간 + 사람 최종 편집** 투입 결과물.
- **수정 프롬프트 원칙:** 소품이 2개 생기거나 인물이 겹치면 **"타자·포수 샷 분리", "방망이는 딱 하나(`one bat only`)"**처럼 수량과 프레임을 명시해 재발주.

---

## 3. 바로 재사용 가능한 5단계 황금 프롬프트 (Claude·Higgsfield 불필요 → AG/OpenCode Go + Flow + 저렴한 API 대체)

### 1단계: 아이디어와 계획 (비용 방어선!)
```text
아이디어: [핵심 상황 한 줄]
길이와 비율: [30초], [16:9]
분위기: [예: 집에서 직접 찍은 듯한 웃긴 언박싱 영상]
먼저 궁금한 점을 3개만 물어봐줘.
내가 답하면 아래 내용으로 계획을 짜줘.
1. 주인공  2. 장소  3. 중요한 소품  4. 초 단위 샷리스트  5. 대사
아직 이미지나 영상은 만들지 마.
```
> **포인트:** `"아직 이미지나 영상은 만들지 마"`가 크레딧/API 낭비를 막는 핵심 안전장치.

### 2단계: 캐릭터 시트 (중간 회색 배경 규칙!)
```text
계획에 나온 주인공의 캐릭터 시트를 만들어줘.
인물: [외형 묘사]
의상: [의상 묘사]
스타일: [실사 / 2D 팝아트 / 셀애니]
한 장 안에 전신 앞모습, 전신 뒷모습, 얼굴 클로즈업을 나란히 넣어줘.
배경은 무늬 없는 중간 회색, 조명은 밝고 고르게.
글자, 로고, 작은 액세서리는 넣지 마.
서로 다른 느낌으로 2장 만들어줘. 내가 하나를 고를게.
```
> **꿀팁:** **흰 배경은 영상 색을 날려버릴 수 있어 중간 회색(mid-gray) 추천**, 작은 로고·얇은 장신구는 움직이면 뭉개져 제거. *(우리 환경은 **Google Flow Nano Banana 3, 0크레딧**으로 생성!)*

### 3단계: 배경 시트 & 소품 시트
```text
고른 캐릭터는 그대로 두고, 장소 이미지를 1장 만들어줘.
장소: [장소 묘사]
시간과 빛: [낮, 부드러운 자연광 등]
방 모서리에서 비스듬히 바라본 넓은 화면으로, 공간 구조가 잘 보이게 해줘.
사람은 없어야 하고, 글자, 강한 빛줄기, 안개도 넣지 마.
그다음 중요한 소품인 [소품명]도 회색 배경에 여러 각도로 1장씩 만들어줘.
```

### 4단계: 샷리스트 (5대 제약 조건!)
```text
지금까지 정한 캐릭터, 장소, 소품으로 샷리스트를 짜줘.
전체 길이: [30초] / 컷 길이: [1~1.5초]마다 전환 / 대사: [없음 또는 대사]
마지막 장면: [엔딩 컷 묘사]
표 칸: 번호 | 시간 | 앵글 | 동작 | 대사와 소리
지켜줘:
- 한 컷에는 동작 하나만
- 앞뒤 컷은 앵글과 화면 크기를 서로 다르게
- 인물은 화면 정중앙 말고 왼쪽이나 오른쪽에
- 시간을 모두 더하면 전체 길이와 같게
- 마지막 대사가 있으면 그 뒤에 1초 이상 여유 두기
아직 프롬프트나 영상은 만들지 마. 내가 먼저 확인할게.
```

### 5단계: 영상 프롬프트 (6블록 구조!)
```text
확정한 샷리스트와 캐릭터, 장소, 소품으로 영상 프롬프트를 써줘.
아래 6가지로 나눠 정리해줘.
1. 목표: 어떤 영상인지 한 줄
2. 레퍼런스: 각 이미지가 인물, 장소, 소품 중 무엇인지
3. 장면: 어디서 무슨 일이 일어나는지
4. 샷: 확정한 샷리스트의 순서와 시간 그대로
5. 화면 느낌: [밝고 선명한 색, 자연스러운 카메라 등]
6. 소리: 효과음, [BGM], 대사 (대사가 있으면 한국어로 한 번만)
움직임은 자연스러운 속도로, 슬로모션은 쓰지 마.
마지막 줄에는 끝까지 바뀌면 안 되는 것(얼굴, 옷, 소품 크기)을 적어줘.
프롬프트는 영어로 쓰고, 한국어 해석도 같이 보여줘. 확인 전 생성 금지.
```

---

## 4. 전 모델 공통 — 애니메이션 10대 + 액션/코미디 7대 연출 기법 사전

*※ Muse Video 2뿐 아니라 **Google Flow · Kling 4.5 · Happy Wan**에 그대로 넣어도 체감 퀄리티가 2배 이상 뜁니다.*

### A. 애니메이션 핵심 10대 기법 (`〈공 하나〉` 야구 사례)
| # | 기법명 (영문 프롬프트 키워드) | 효과 및 적용 위치 |
|:-:|---|---|
| 1 | **예비 동작** (`Anticipation`) | 큰 동작 직전 반대로 웅크리기 (투구 와인드업, 점프 직전) |
| 2 | **압축과 신장** (`Squash and stretch`) | 찌그러졌다 쭉 뻗으며 탄력감 생성 (헛스윙, 착지) |
| 3 | **동작선** (`Line of action`) | 머리~발끝을 하나의 굵은 곡선으로 휘어 힘의 방향 강조 |
| 4 | **행 타임** (`Hang time`) | 동작 정점에서 잠깐 멈춘 듯 길게 버텨 긴장감 극대화 |
| 5 | **홀드 앤 스냅** (`Hold and snap`) | 멈칫 정지했다가 순식간에 확 움직이는 감정/타격 대비 |
| 6 | **불릿 타임** (`Bullet time`) | 공·피사체는 공중 정지, 카메라만 주위를 회전 |
| 7 | **폭발 전의 정적** (`Beat of silence before impact`) | 결정적 순간 직후 1박자 완전 정지 → 환호/폭발 |
| 8 | **과장된 원근** (`Exaggerated foreshortening / perspective`) | 렌즈 앞 물체(주먹·미트·부츠)를 실제보다 몇 배 크게 |
| 9 | **임팩트 프레임** (`Impact frame, 3-frame black-and-white flash`) | 충돌 순간 딱 3프레임 흑백 반전 플래시로 타격감 폭발 |
| 10 | **배경 단순화 스피드** (`Background melts into speed lines`) | 고속 순간 배경을 색 줄기/스피드 라인으로 날려 피사체 집중 |

### B. 액션 · 코미디 · 실사 추가 7대 기법
- **더블 테이크 & 트리거** (`Double take & small trigger`): 굳어 있다가 사소한 사건(김치 툭 떨어짐 등)을 신호로 폭발적 리액션
- **팔로스루** (`Follow-through & recoil`): 타격·동작 후 관성으로 몸이 한참 밀려남
- **3연타 리듬** (`Three-beat attack rhythm, equal cut length`): 손바닥→무릎→어깨 3연속을 같은 컷 길이로 비트감 있게 배치
- **빌드업 → 정지 → 페이오프** (`Build-up, pause, payoff`): 긴장 축적 → 숨 멈춤 → 폭발
- **지연 폭발** (`Delayed reaction payoff`): 결과 직후 잠깐 잠잠하다가 1박자 뒤 폭발
- **실루엣 액션** (`Silhouette action in steam/backlighting`): 연기·역광 속 검은 그림자만으로 동작 모양 선명화
- **버티고 탑다운** (`Vertigo top-down angle`): 건물 외벽·계단을 수직으로 내려다보는 아찔한 높이감

---

## 5. 디자인하는AI 실전 JSON 프롬프트 & 립싱크·연결 기법 (2026-12-25 추가)

### A. 실제 화면 공개 `"Why?"` JSON 프롬프트 원문 (`06:51~06:55`)
레퍼런스 영상을 Omni 레퍼런스로 통째로 넣지 않고, **프레임 단위로 분석 → JSON으로 추출 → 배우만 교체**하는 구조.

```json
{
  "shot": "9:16 vertical, locked-off tight close-up of the woman from the reference image, same face, hair and sage green t-shirt, head and shoulders, one continuous 30 second take",
  "set": "plain pale grey studio backdrop, soft frontal light, shallow depth of field",
  "dialogue": "an unseen calm man off camera calls one emotion word; she does not repeat it, she listens, lets the feeling build, then says only 'Why?' in English",
  "timeline": [
    "0s man off camera: 'Curious.' 1-4s head tilts, brows lift, small half smile; 4s she says a light rising 'Why?'",
    "7.5s man: 'Amused.' 8-12s a real laugh grows, eyes crinkle; 12.5s 'Why?' through the laugh",
    "15s man: 'Confused.' 16-19s brows knit, head cocks, eyes squint; 20s puzzled 'Why?'",
    "22.5s man: 'Suspicious.' 23-27s smile gone, slow side glance, eyes slide back to camera, one brow up; 28s low slow 'Why?'"
  ],
  "audio": "only her voice and the off-camera man, breaths and laugh audible, quiet room",
  "exclude": "no text, subtitles, music, other people on screen, cuts"
}
```

### B. 6블록 텍스트(AI 아스트라) vs JSON(디자인하는AI) 비교

| 비교 항목 | AI 아스트라 (6블록 텍스트) | 디자인하는AI (JSON 구조화) | 결합 팁 |
|---|---|---|---|
| **최적 용도** | 30초 멀티컷 스토리·애니·일상 브이로그 | **원테이크 감정 연기·레퍼런스 재현·동물 쇼츠** | 멀티컷은 6블록, 감정·리액션은 JSON |
| **배경 규칙** | 무늬 없는 **중간 회색(mid-gray)** | `plain pale grey studio backdrop` | **양쪽 일치** — 회색 무배경으로 색 날림 방지 |
| **연기 타이밍** | "한 컷에 동작 하나만" | **신호(`0s`) → 감정 빌드업(`1-4s`) → 대사(`4s`)** | 감정 씬은 대사 전 1~4초 미세근육 구간 필수 명시 |
| **사운드/립싱크** | 한국어 최소화, 별도 믹싱 권장 | `breaths and laugh audible`(숨소리·웃음) / **노래는 음절 타임스탬프 + 9클립 분할** | 통짜 노래 립싱크 금지 → 짧게 쪼개기 |
| **제약·금지** | 마지막 줄 불변 요소(`keep`) 명시 | `exclude` 필드(`no text, subtitles, music...`) | **`keep` + `exclude` 동시 작성** |
| **30초 초과 연결** | V2V/연장은 입력초 과금 주의 | 1편 끝 **얼굴 1프레임 추출 → 다음 30초 레퍼런스 이미지** | 추가 입력초 과금 없이 인물 일관성 유지 |

### C. 이럴 때 쓰고 / 이럴 때는 피하라 (실전 의사결정표)

| 구분 | 추천 시나리오 |
|---|---|
| **⭕ 적극 추천** | ① 얼굴 클로즈업 감정·이중 감정 연기 ② 스마트폰 핸드헬드/셀카/액션캠/어안렌즈 UGC ③ 제품 클로즈업·먹방·로고 유지 광고 ④ 동물 리액션 쇼츠 ⑤ 저비용 30초 초안·정적 2D/3D 애니 |
| **❌ 회피·타 모델 권장** | ① 댄스 챌린지·검술·비행 등 대동작 액션(`Kling 4.5` / `Seedance 2.6`) ② 운전석 등 좌우 공간 연속성이 엄격한 장면 ③ 원테이크 긴 노래 립싱크 ④ 울림/이질감에 민감한 완성본 한국어 내레이션 |

---

## 관련 페이지
- [[threads-ai-video-voice-insights-20261223]] — Threads 엄선 AI 영상/음성/저작권·도구 총정리
- [[3d-previs-ai-video-pipeline]] — 3D 프리비즈 + Happy Wan / Kling 4.5 / Seedance 단가 비교
- [[ai-video-camera-prompts-81]] — 카메라 워킹 81가지 프롬프트 사전
- [[youtube-content-factory-playbook]] — 유튜브 AI 콘텐츠 공장 플레이북
