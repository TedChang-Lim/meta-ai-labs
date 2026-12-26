---
type: concept
status: living-reference
created: 2026-12-21
updated: 2026-12-21
last_reviewed: 2026-12-21
owner: 마스터님(임창식)
source: https://www.youtube.com/watch?v=5FRmMGWnBGI
source_channel: 달비의 작업실 | AI 영상편집
sources: [https://www.youtube.com/watch?v=5FRmMGWnBGI]
---

# 모션그래픽 24개 용어 · 프롬프트 팩 (Living Reference)

> [!WARNING] **Living Reference (갱신 · 폐기) 원칙**
> 이 문서는 **2026-12-21 시점의 최선(Best Practice)**을 모아 둔 참고 서재입니다. 절대 불변의 강제 규칙이 아닙니다.
> - **언제든 업데이트·축소·폐기:** AI 모델이 더 똑똑해져 *"리니어 금지"*, *"12원칙"* 같은 지시가 불필요해지거나, 오히려 최신 모델의 연출·품질에 방해가 되면 **강제 적용하지 않고 즉시 수정하거나 아카이브**합니다.
> - **쓰는 자리:** 영상 생성 AI(Flow·Kling·MAGI-2) 촬영 문법인 [[ai-video-camera-prompts-81]]과 달리, **HyperFrames · Three.js 슬라이드 · Papercraft · CapCut 편집**에서 움직임의 속도·리듬·질감을 다듬을 때 꺼내 쓰는 보조 참고서입니다.
> - **원본 출처:** [모션그래픽 AI에게 시킬 때 필요한 용어 딱 24개](https://www.youtube.com/watch?v=5FRmMGWnBGI) (달비의 작업실, 2026-12-17, 13분 24초)
> - *(설명란 외부 링크 `thedalbee.com/motion-terms`는 이메일 수집·월 6만 원 멤버십 유도 페이지이므로, 영상 본문 핵심 원리만 뽑아 우리 서재용 프롬프트 팩으로 자체 정리했습니다.)*

---

## 1. 바로 써먹는 핵심 프롬프트 치트키 6선 (현 시점 기준)

| # | 치트키 | 그대로 복사해 쓰는 한 줄 프롬프트 | 잘 맞는 작업 |
|:--:|---|---|---|
| **1** | **리니어 금지 + 이즈 인-아웃** | `리니어(등속) 절대 쓰지 마. 시작과 끝은 부드럽고 중간만 빠른 이즈 인-아웃(Ease In-Out)으로 쫀득하게 움직여 줘.` | 거의 모든 UI·자막·카드 모션 |
| **2** | **디즈니 애니메이션 12원칙** | `디즈니 애니메이션 12원칙(예비동작·감속·탄성·팔로스루)을 적용해 자연스럽게 움직이게 해 줘.` | HyperFrames · Three.js · Blender 범용 |
| **3** | **스태거 + 가우시안 블러 해제** | `요소들을 한 번에 띄우지 말고 시차를 두고 스태거(Stagger)로 순차 등장시키며, 가우시안 블러가 부드럽게 풀리게 해 줘.` | **새미새론AI교육원** 강의 영상 · 3D 슬라이드 |
| **4** | **종이 질감 + 프레임 드랍(10fps)** | `종이 인쇄물 질감을 입히고, 30fps가 아니라 10fps 느낌으로 프레임 드랍(Stop-motion feel)을 걸어 줘.` | Papercraft 팝업북 · 펠트 · 볼펜 낙서 애니 |
| **5** | **미키 마우징 + 더킹(Ducking)** | `움직임마다 짧은 효과음을 붙이는 미키 마우징을 적용하고, 내레이션이 나올 때는 BGM을 자동으로 낮추는 더킹(Ducking)을 걸어 줘.` | 유튜브 · 강의 · 쇼츠 오디오 마감 |
| **6** | **정지 화면 살리기 4종** | `정지 사진이 죽어 보이지 않게 5~10% 슬로 드리프트(Slow Drift)와 켄 번스를 걸고, 빠른 구간엔 모션 블러와 가장자리 비네팅을 추가해 줘.` | 무료 스톡·사진 슬라이드·다큐 컷 |

---

## 2. 5개 파트 · 24개 용어 전체 사전 & AI 지시 문장

### PART 1. 모션 기초 & 사운드 (01~04)

**01 키프레임 (Keyframe)**
- 시작점과 끝점의 상태(위치·회전·크기·투명도)를 찍어 움직임을 만드는 기준점.
- 프롬프트: `1초에 시작 키프레임, 3초에 종료 키프레임을 찍어 위치·크기·불투명도가 자연스럽게 변하도록 만들어 줘. (Apply keyframes for position, scale, and opacity.)`

**02 이징 (Easing)**
- 두 키프레임 사이를 어떤 속도 곡선으로 이동할지 정하는 것. "쫀득한" 프로 모션의 핵심.
- 프롬프트: `단순 이동 대신 가속과 감속이 느껴지는 자연스러운 이징(Easing) 곡선을 적용해 줘. (Use expressive easing curves, not flat constant speed.)`

**03 미키 마우징 (Mickey Mousing)**
- 걸음·점프·등장 등 화면의 움직임 하나하나에 효과음(슈슉·톡톡)을 정확히 맞추는 기법.
- 프롬프트: `모든 등장·퇴장·움직임 타이밍에 맞춰 짧은 효과음을 넣는 미키 마우징(Mickey Mousing) 사운드 싱크를 적용해 줘. (Sync playful SFX tightly to every visual motion.)`

**04 더킹 (Ducking)**
- 내레이션이나 대사가 나올 때 배경음악(BGM)을 자동으로 낮추고, 말이 멈추면 다시 올리는 처리.
- 프롬프트: `목소리가 나오는 구간에는 BGM 볼륨을 부드럽게 낮추고 챕터 전환·무음 구간에서 다시 올리는 오디오 더킹(Ducking)을 적용해 줘. (Apply smooth audio ducking on BGM under speech.)`

---

### PART 2. 속도 곡선 조절 (05~11)

**05 리니어 (Linear) — *일반 모션에서는 지양***
- 처음부터 끝까지 속도가 똑같은 등속 운동. 아주 긴 30초 줌인 외에는 보통 밋밋함.
- 프롬프트: `리니어(Linear) 등속 움직임은 절대 쓰지 마. (Avoid linear motion except for very long subtle drifts.)`

**06 이즈 아웃 (Ease Out)**
- 빠르게 출발해서 끝으로 갈수록 천천히 멈추는 곡선. **등장(In)** 장면에 잘 맞음.
- 프롬프트: `요소가 등장할 때 빠르게 들어와 부드럽게 멈추는 이즈 아웃(Ease Out) 곡선을 써 줘. (Use ease-out for arrivals.)`

**07 이즈 인 (Ease In)**
- 천천히 출발해서 끝으로 갈수록 빨라지는 곡선. **퇴장(Out)** 장면에 잘 맞음.
- 프롬프트: `요소가 퇴장할 때 천천히 시작해 빠르게 빠져나가는 이즈 인(Ease In) 곡선을 써 줘. (Use ease-in for exits.)`

**08 이즈 인 아웃 (Ease In-Out) — *기본 추천***
- 시작과 끝은 느리고 가운데만 확실히 빠른 S자 곡선. 가장 세련되고 안정적인 기본값.
- 프롬프트: `시작과 끝은 부드럽고 중간은 경쾌하게 넘어가는 이즈 인 아웃(Ease In-Out) S자 곡선을 기본으로 적용해 줘. (Use smooth ease-in-out S-curve pacing.)`

**09 스프링 (Spring)**
- 용수철처럼 목표 지점을 살짝 지나쳤다가(오버슈트) 안정되는 물리 기반 탄성 모션. 귀엽고 경쾌함.
- 프롬프트: `용수철처럼 살짝 튕겼다가 제자리에 안정되는 스프링(Spring) 물리 모션을 적용해 줘. (Apply damped spring physics with subtle overshoot.)`

**10 바운스 (Bounce)**
- 공이 바닥에 떨어져 통통 튀는 높이가 점점 줄어드는 감쇠 탄성 움직임.
- 프롬프트: `바닥에 떨어진 공처럼 높이가 점점 줄어들며 튀는 바운스(Bounce) 효과를 넣어 줘. (Apply decaying bounce easing.)`

**11 스피드 램프 (Speed Ramp)**
- 정속 → 결정적 순간 슬로모션 → 다시 정속으로 튕겨 나가는 완급 조절. **영상당 1회 이하 절제.**
- 프롬프트: `핵심 순간에만 잠깐 느려졌다가 다시 빨라지는 스피드 램프(Speed Ramp)를 영상 전체에서 딱 한 번만 써 줘. (Use a single dramatic speed ramp at the climax.)`

---

### PART 3. 애니메이션 · 입체 기법 (12~15)

**12 애니메이션 12원칙 (12 Principles of Animation)**
- 디즈니 애니메이터들이 정리한 12가지 움직임 원리. 모션그래픽·3D·웹 어디에나 통하는 만능 키워드.
- 프롬프트: `디즈니 애니메이션 12원칙(스쿼시&스트레치, 예비동작, 타이밍, 팔로스루 등)을 반영해 생동감 있게 만들어 줘. (Follow Disney's 12 principles of animation.)`

**13 스태거와 캐스케이드 (Stagger & Cascade)**
- 여러 요소가 한꺼번에 뜨지 않고, 짧은 시차를 두고 순서대로 *타다다닥* 등장하는 기법.
- 프롬프트: `카드·문장 요소를 한 번에 띄우지 말고 짧은 간격으로 순차 등장하는 스태거(Stagger)에 블러 해제를 결합해 줘. (Stagger entrance animations with cascading delay and gentle blur-to-sharp reveal.)`

**14 켄 번스 (Ken Burns Effect)**
- 정지 사진 한 장을 천천히 줌·이동시켜 영상처럼 숨 쉬게 만드는 다큐멘터리 기법.
- 프롬프트: `정지 이미지에 5초 동안 지루하지 않게 부드러운 줌인과 이동을 섞은 켄 번스(Ken Burns) 효과를 적용해 줘. (Apply a subtle Ken Burns pan-and-zoom with easing.)`

**15 패럴랙스 (Parallax)**
- 앞(전경)·중간·뒤(배경) 레이어를 서로 다른 속도로 움직여 2D에 3D 입체감을 주는 기법.
- 프롬프트: `전경은 빠르게, 중경은 보통, 배경은 아주 느리게 움직이는 패럴랙스(Parallax) 다층 시차 효과를 넣어 줘. (Use multi-layer parallax depth scrolling.)`

---

### PART 4. 카메라 · 컷 · 타이포 (16~20)

**16 슬로 드리프트 (Slow Drift)**
- 화면이 죽어 보이지 않게 5~10% 정도로 아주 미세하게 줌인/줌아웃하거나 흘러가는 움직임.
- 프롬프트: `정적인 토킹헤드·배경 화면이 멈춰 보이지 않게 5~10% 범위의 아주 느린 슬로 드리프트(Slow Drift)를 걸어 줘. (Add a subtle 5-10% slow drift zoom/pan.)`

**17 하드 컷 (Hard Cut / Punch-in)**
- 전환 효과 없이 0.1초 만에 확 확대하거나 컷을 바꿔 말을 시각적으로 강조하는 임팩트 기법.
- 프롬프트: `핵심 강조 대사 타이밍에 전환 없이 즉시 확대되는 하드 컷(Hard Cut punch-in)으로 시선을 잡아 줘. (Use a crisp hard-cut punch-in on the key phrase.)`

**18 돌리 줌 (Dolly Zoom / Vertigo)**
- 카메라는 뒤로 물러나면서 렌즈는 줌인해 인물 크기는 유지되고 배경만 늘어나는 혼란·충격 기법 *(카메라 81 사전 `#42`와 동일)*.
- 프롬프트: `인물 크기는 고정하고 배경만 왜곡되며 늘어나는 돌리 줌(Dolly Zoom / Vertigo effect)을 적용해 줘.`

**19 매치 컷 (Match Cut)**
- 원·반원 등 비슷한 모양의 물체를 같은 위치에 고정한 채 초당 10~20장씩 빠르게 넘기는 전환 기법.
- 프롬프트: `동일한 위치의 원형 오브젝트를 축으로 장면들이 리듬감 있게 교체되는 빠른 매치 컷(Match Cut)을 구성해 줘. (Use rapid centered-shape match cuts.)`

**20 타입라이터 (Typewriter Effect)**
- 타자기로 치는 것처럼 한 글자씩 순차적으로 타이핑되는 텍스트 효과. AI 채팅·코드·핵심 문구 강조용.
- 프롬프트: `핵심 문장이 한 글자씩 타이핑되듯 나타나는 타입라이터(Typewriter) 효과를 적용해 줘. (Reveal text with a crisp typewriter animation.)`

---

### PART 5. 질감 · 마감 효과 (21~24)

**21 모션 블러 (Motion Blur)**
- 빠르게 움직이는 물체 뒤에 자연스러운 잔상을 남겨 부드럽고 사실적으로 보이게 하는 핵심 마감.
- 프롬프트: `빠른 이동·전환 구간에 자연스러운 모션 블러(Motion Blur)를 적용해 끊김 없이 부드럽게 마무리해 줘. (Enable realistic directional motion blur on fast moves.)`

**22 비네팅 (Vignetting)**
- 화면 가장자리를 부드러운 그라데이션으로 살짝 어둡게 눌러 가운데로 시선을 모으는 가장 저렴하고 확실한 집중 장치.
- 프롬프트: `스톡 이미지·주인공의 집중도를 높이기 위해 가장자리에 은은한 비네팅(Vignette) 그라데이션을 깔아 줘. (Apply a subtle soft radial vignette.)`

**23 스톱모션 (Stop Motion)**
- 물체를 조금씩 옮겨 한 장씩 찍어 이어 붙인 듯한 수작업 질감의 움직임.
- 프롬프트: `매끄러운 CG 대신 손으로 한 프레임씩 움직인 듯한 스톱모션(Stop Motion) 질감으로 표현해 줘. (Give it a tactile handcrafted stop-motion feel.)`

**24 프레임 드랍 (Frame Drop / Posterize Time)**
- 30fps 영상을 의도적으로 1/3~1/4(약 8~12fps)로 떨어뜨려 종이·일러스트·인쇄물 감성을 살리는 효과.
- 프롬프트: `종이 인쇄물 느낌을 살리기 위해 30fps가 아닌 10fps 수준의 의도적인 프레임 드랍(Posterize Time)을 걸어 줘. (Drop effective frame rate to ~10fps for a stylized printed motion feel.)`

---

## 3. 업데이트 이력 (Living Reference Changelog)
- **2026-12-21:** 최초 작성 (달비의 작업실 24개 용어 영상 분석 기반 자체 프롬프트 팩화).
- *(향후 모델 발전으로 불필요해진 항목이나 더 나은 대체 기법이 나오면 이 아래에 날짜·사유와 함께 갱신·축소·아카이브 기록)*

---

## 4. 관련 페이지
- [[ai-video-camera-prompts-81]] — 카메라 워킹 81가지 프롬프트 사전 (촬영·영상 AI용, Living Reference)
- [[ai-video-style-swipe-5pack-20261220]] — 스레드 5대 스타일리시 AI 영상 스와이프 파일
- [[semiseron-ai-video-curriculum-master]] — 새미새론AI교육원 AI 영상 강의안 마스터 초안
- [[youtube-content-factory-playbook]] — 유튜브 AI 콘텐츠 공장 플레이북
