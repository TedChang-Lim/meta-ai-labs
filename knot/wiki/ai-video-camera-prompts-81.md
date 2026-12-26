---
type: concept
status: living-reference
created: 2026-12-20
updated: 2026-12-21
last_reviewed: 2026-12-21
owner: 마스터님(임창식)
source: https://www.youtube.com/watch?v=oEincCgz_YY
source_channel: AI 아스트라 (AI Astra, @AIAstra0)
raw: ../raw/ai-astra-camera-prompts-81.pdf
sources: [https://www.youtube.com/watch?v=oEincCgz_YY, raw/ai-astra-camera-prompts-81.pdf]
---

# 카메라 워킹 81가지 프롬프트 사전 (AI 아스트라)

> [!IMPORTANT] **에이전트 활용 규칙**
> 마스터님이 "이런 영상 제작해야 돼", "쇼츠/MV/광고 스토리보드 짜줘", "컷 기획해줘"라고 지시하시면, **이 문서의 「상황·트랙별 빠른 추천 매트릭스」와 「4대 작성 공식」을 먼저 참조해 각 컷에 맞는 카메라 워킹·샷 사이즈·렌즈 프롬프트 조합을 능동적으로 추천·제시한다.**
> - 한 컷에는 카메라 무빙을 **하나만** 넣는다.
> - 모든 프롬프트는 **카메라 지시문 + 장면 묘사를 분리**하고, **끝(End) 지점**까지 명시한다.
> - 원본 PDF 영구 보관본: [ai-astra-camera-prompts-81.pdf](../raw/ai-astra-camera-prompts-81.pdf) (20쪽, AI 아스트라 2026.12.20 정리본)
> - 원본 영상: https://www.youtube.com/watch?v=oEincCgz_YY
> - *(Living Reference: 현 시점 참고 서재이며, 모델 발전에 따라 특정 지시가 불필요해지거나 방해가 될 경우 강제하지 않고 유연하게 갱신·축소·폐기한다.)*

---

## 1. 상황·트랙별 빠른 추천 매트릭스

마스터님의 실제 제작 트랙과 컷 목적에 맞춘 즉시 추천 조합표입니다.

| 트랙 / 컷 목적 | 추천 카메라 기법 (번호·명칭) | 추천 렌즈·효과 | 활용 팁 |
|---|---|---|---|
| **트랙 A: 펠트/장난감/미니어처 힐링 쇼츠** (어른이 토이스토리 · ASMR) | `#17` 고정샷 · `#18` 달리 인 · `#21` 풀백 리빌 · `#31` 팬 · `#33` 틸트 업 | `#54` 틸트 시프트 · `#55` 매크로 · `#56` 프로브 렌즈 · `#58` 빈티지 시네 글래스 | 미니어처 세계관은 **고정/저속 무빙 + 매크로/틸트 시프트**가 질감과 온기를 살림. 손·빗방울·펠트 결은 `#55`, `#60` |
| **트랙 B: 한국 여성 관광지 MV · 지자체 홍보** (원주·평택화성 등) | `#01` 익스트림 롱샷 · `#25` 리버스 트래킹 · `#26` 팔로우 샷 · `#27` 사이드 트래킹 · `#34` 아크샷 · `#36` 크레인 업 · `#38` 드론 풀백 | `#45` 24mm 광각 · `#46` 35mm · `#48` 85mm 인물 · `#51` 아나모픽 · `#59` 망원 압축 | 오프닝 공간 제시는 `#01`+`#45`/`#38`, 걷는 주인공은 `#25`/`#27`, 노을·산맥 배경 압축은 `#59`, 마무리 여운은 `#20`/`#38` |
| **오프닝 훅 / 공간·스케일 설명** (첫 3초) | `#01` 익스트림 롱샷 · `#02` 롱샷 · `#13` 오버헤드 · `#21` 풀백 리빌 · `#29` 푸시 패스트 · `#66` 관통샷 · `#67` FPV 다이브 | `#44` 14mm 초광각 · `#45` 24mm 광각 | 첫 3초 이탈 방지는 `#21`(디테일→반전 공개), `#29`(전경 스치기), `#66`(창·틈 관통)이 강력함 |
| **감정선 / 인물 집중 / 드라마** | `#05` 미디엄샷 · `#06` 미디엄 클로즈업 · `#07` 클로즈업 · `#08` 빅 클로즈업 · `#09` 익스트림 클로즈업 · `#18` 달리 인 · `#43` 랙 포커스 | `#46` 35mm · `#48` 85mm 인물 · `#49` 135mm 망원 · `#57` 스플릿 디옵터 | 눈빛·표정은 `#06`~`#09`+`#48`. 인물 간 시선·관계 전환은 `#43` 랙 포커스 또는 `#57` 스플릿 디옵터 |
| **반전 / 긴장감 / 스릴러** | `#10` 리어 앵글 · `#12` 하이 앵글 · `#14` 더치 앵글 · `#15` 1인칭 시점 · `#16` 주관샷 · `#22` 핸드헬드 푸시인 · `#28` 스노리캠 · `#42` 돌리 줌 (Vertigo) | `#50` 200mm 초망원 · `#53` 어안 · `#57` 스플릿 디옵터 | 불안감은 `#14` 더치 앵글, 충격·깨달음은 `#42` 돌리 줌, 심리적 고립은 `#20` 달리 아웃 또는 `#49`/`#50` |
| **액션 / 역동적 전환 / 광고 임팩트** | `#32` 휩 팬 · `#35` 헬릭스 오빗 · `#40` 크래시 줌 · `#61` 히어로 랜딩 · `#62` 스피드 램프 · `#63` 임팩트 셰이크 · `#68` 릴레이 원테이크 · `#69` 360 히어로 서클 | `#44` 14mm 초광각 · `#51` 아나모픽 · `#53` 어안 | 컷 전환은 `#32` 휩 팬/`#66` 관통샷, 제품·인물 임팩트는 `#61`·`#62`·`#63`·`#76`(소품 드로 응용) |

---

## 2. 카메라 프롬프트 작성 4대 공식 (원본 PDF 부록)

1. **네 가지로 쪼개서 쓴다**
   - **① 무브먼트(Movement):** 카메라가 무엇을 하느냐
   - **② 스피드(Speed):** 어떤 속도로 움직이느냐
   - **③ 프레이밍(Framing):** 움직이는 동안에 무엇을 유지하는가
   - **④ 엔드(End):** 어디서 멈추는가 — **가장 많이 빠뜨리는 항목.** 끝을 정해 주지 않으면 마지막 1초가 어정쩡하게 끝난다.
2. **카메라 지시문과 장면 묘사를 분리한다**
   - 한 덩어리로 뭉쳐 두면 장면이 바뀔 때마다 처음부터 다시 써야 한다. 분리해 두면 첫 프레임만 갈아 끼워 같은 카메라 지시문을 계속 재사용할 수 있다.
3. **한 컷에는 무빙을 하나만**
   - "돌면서 줌인하고 동시에 위로 올라가고"처럼 무브먼트를 2개 이상 넣으면 AI가 어디로 가야 할지 몰라 어정쩡하게 떨기만 한다.
4. **워킹 이름으로 압축 호출한다**
   - 예) 카메라 정보 0개: *"다이나믹한 카메라로 멋지게 착지하는 장면."*
   - 예) 카메라 정보 4개: *"지면 높이, 로우 앵글 고정. 인물이 프레임 위에서 떨어져서 3점 착지. 바닥이 방사형으로 갈라지고, 착지하는 순간 카메라가 한 번 튄다."*
   - 위 네 줄을 한 단어로 줄인 것이 **히어로 랜딩(`#61 Hero Landing`)**이다. 검증된 워킹 이름을 불러 주면 AI 영상 모델이 카메라를 그대로 움직인다.

---

## 3. 카메라 워킹 81 프롬프트 원문 사전 (PART 1 ~ PART 7)

> 번호(`01`–`81`)는 원본 영상 및 PDF 수록 순서입니다. 영문 프롬프트는 원문 그대로이며, 장면 묘사 앞뒤에 그대로 붙여 쓰거나 카메라 지시문 블록으로 분리해 재사용합니다.


### PART 1. 샷 사이즈 (SHOT SIZE · 9개, 01~09)

**01 익스트림 롱샷 Extreme Long Shot (ELS)**
- 인물이 풍경 속 점처럼 작게 들어가는 프레임. 장소와 스케일을 먼저 보여줄 때.
```text
Extreme long shot: the subject is a tiny figure in a vast environment, the location dominates the frame and establishes scale.
```

**02 롱샷 Long Shot (LS)**
- 전신이 작게 보이고 주변 공간이 넉넉한 프레임. 인물이 어디에 있는지 설명.
```text
Long shot: the whole figure is small in frame with generous surroundings, clearly placing the subject within the location.
```

**03 풀샷 Full Shot (FS)**
- 머리부터 발끝까지 화면 높이를 채우는 프레임. 몸짓 전체가 읽힘.
```text
Full shot: the subject is framed head to toe, filling the frame height, full body language readable.
```

**04 미디엄 롱샷 Medium Long Shot (MLS)**
- 무릎 위로 자르는 프레임(카우보이 샷). 자세와 바로 옆 공간까지.
```text
Medium long shot (cowboy shot): framed from the knees up, showing posture and the immediate surroundings.
```

**05 미디엄샷 Medium Shot (MS)**
- 허리 위로 자르는 프레임. 표정과 손동작이 균형 있게.
```text
Medium shot: framed from the waist up, balancing facial expression and hand gestures.
```

**06 미디엄 클로즈업 Medium Close-Up (MCU)**
- 가슴 위로 자르는 프레임. 얼굴이 주인공, 어깨선이 맥락.
```text
Medium close-up: framed from the chest up, the face is the focus while the shoulders keep context.
```

**07 클로즈업 Close-Up (CU)**
- 얼굴이 화면 대부분을 채우는 프레임. 감정이 또렷하게 읽힘.
```text
Close-up: the face fills most of the frame, emotion reads clearly.
```

**08 빅 클로즈업 Big Close-Up (BCU)**
- 이마부터 턱까지, 얼굴이 프레임 밖으로 넘치는 프레임. 강한 긴장감.
```text
Big close-up: framed from forehead to chin, the face overflows the frame edges, intense and intimate.
```

**09 익스트림 클로즈업 Extreme Close-Up (ECU)**
- 눈·입술 같은 한 부분만 화면을 꽉 채우는 프레임.
```text
Extreme close-up: a single detail such as the eyes or lips fills the entire frame.
```


### PART 2. 앵글 · 시점 (ANGLE · POV · 7개, 10~16)

**10 리어 앵글 Rear Angle**
- 인물 바로 뒤에서 뒤통수와 인물이 바라보는 것을 함께 담는 앵글.
```text
Rear angle: the camera sits directly behind the subject, we see the back of their head and what they are facing.
```

**11 로우 앵글 Low Angle**
- 눈높이 아래에서 올려다보는 앵글. 인물이 크고 위압적으로 보임.
```text
Low angle: the camera is placed below eye level looking up, the subject appears tall, powerful and dominant.
```

**12 하이 앵글 High Angle**
- 눈높이 위에서 내려다보는 앵글. 인물이 작고 약해 보임.
```text
High angle: the camera looks down on the subject from above eye level, making them appear small and vulnerable.
```

**13 오버헤드 Overhead / Top-down**
- 바로 위에서 수직으로 내려다보는 앵글. 장면이 평면 그래픽처럼 읽힘.
```text
Overhead top-down shot: the camera looks straight down at 90 degrees, the scene reads as a flat graphic composition.
```

**14 더치 앵글 Dutch Angle**
- 수평선을 비스듬히 기울인 앵글. 불안·긴장·뒤틀린 심리.
```text
Dutch angle: the camera is rolled 15 to 25 degrees off horizontal, the tilted horizon creates unease.
```

**15 1인칭 시점 First-person POV**
- 카메라가 인물의 눈이 되는 시점. 손이 화면에 들어오고 걸음에 따라 흔들림.
```text
First-person POV: the camera is the character's eyes, their hands enter the frame, natural head-bob as they move.
```

**16 주관샷 Subjective Shot (POV)**
- 인물이 보는 그대로 카메라가 움직이는 주관적 시점.
```text
Subjective POV shot: the camera sees exactly what the character sees and moves as their gaze moves.
```


### PART 3. 카메라 무빙 — 이동 (CAMERA MOVE · TRAVEL · 14개, 17~30)

**17 고정샷 Locked-off Static Shot**
- 삼각대에 고정, 카메라는 전혀 안 움직이고 피사체만 움직임.
```text
Locked-off static shot: the camera is fixed on a tripod and does not move at all, only the subject moves within the frame.
```

**18 달리 인 Dolly In**
- 카메라 자체가 레일 위로 피사체를 향해 전진. 줌이 아니라 원근이 함께 변함.
```text
Dolly in: the camera physically glides forward on a track toward the subject, smooth and steady, perspective shifts naturally (not a zoom).
```

**19 달리 Dolly**
- 레일 위에서 부드럽게 전후로 이동하는 달리 무빙.
```text
Dolly shot: the camera moves smoothly on a dolly track, steady and level, with no shake.
```

**20 달리 아웃 Dolly Out**
- 피사체에서 뒤로 빠지며 주변을 점점 드러냄. 고립감·여운.
```text
Dolly out: the camera glides smoothly backward away from the subject, gradually revealing more of the surroundings.
```

**21 풀백 리빌 Pull-back Reveal**
- 디테일에서 시작해 뒤로 빠지며 더 큰 상황을 공개.
```text
Pull-back reveal: starting tight on a detail, the camera pulls back to reveal the larger, surprising context.
```

**22 핸드헬드 푸시인 Handheld Push-in**
- 손에 든 카메라가 흔들리며 다가감. 급박하고 가까운 느낌.
```text
Handheld push-in: an operator walks the camera toward the subject with organic handheld shake, urgent and intimate.
```

**23 핸드헬드 Handheld**
- 촬영자의 호흡과 미세한 흔들림이 살아 있는 다큐 질감.
```text
Handheld camera: natural operator breathing and micro-shake, documentary realism, the frame drifts slightly.
```

**24 핸드헬드 컴뱃 캠 Handheld Combat Cam**
- 격투 바로 옆에서 손으로 들고 찍듯 흔들리며 따라감. 다큐처럼 날것의 긴장.
```text
Handheld combat cam: a handheld camera stays right in the fight, shaking and reframing with every blow, documentary-style raw and close.
```

**25 리버스 트래킹 Tracking Back**
- 걸어오는 인물 앞에서 같은 속도로 뒷걸음질치며 얼굴을 계속 담음.
```text
Tracking back: the camera moves backward ahead of the walking subject, keeping their face in frame at a constant distance.
```

**26 팔로우 샷 Follow Shot**
- 인물 뒤를 일정한 거리로 따라가는 무빙.
```text
Follow shot: the camera follows behind the subject at a steady distance as they move through the space.
```

**27 사이드 트래킹 Side Tracking (Truck)**
- 인물과 나란히 옆으로 이동. 옆모습은 유지되고 배경이 흘러감.
```text
Side tracking shot: the camera trucks sideways parallel to the moving subject, keeping them in profile while the background slides past.
```

**28 스노리캠 SnorriCam (Body Mount)**
- 카메라를 몸에 고정. 얼굴은 프레임에 붙어 있고 배경만 출렁임.
```text
SnorriCam body-mounted shot: the camera is rigged to the actor facing them, their face stays locked in frame while the background swings and lurches.
```

**29 푸시 패스트 Push Past**
- 전경의 벽·선반 모서리를 스치고 지나가며 안쪽 인물에게 밀고 들어가는 무빙.
```text
Push past: the camera pushes forward past a foreground edge (a wall or shelf corner) and glides down the aisle toward the subject, revealing them.
```

**30 러시안 암 트래킹 Russian Arm Tracking**
- 차량에 단 크레인 암이 달리는 차 주위를 자유롭게 돌며 하늘 → 바퀴 → 운전자로 이어 감.
```text
Russian arm tracking: a crane arm mounted on a camera car swoops around a moving classic car, from high above the coastal road down to the spinning wheel and around to the driver's window, all at speed.
```


### PART 4. 카메라 무빙 — 회전 · 높이 (CAMERA MOVE · ROTATE · HEIGHT · 8개, 31~38)

**31 팬 Pan**
- 제자리에서 좌우로 회전하며 장면을 훑음.
```text
Pan: the camera stays in place and rotates horizontally, sweeping across the scene.
```

**32 휩 팬 Whip Pan**
- 아주 빠른 팬. 모션블러로 번지며 다음 장면에 착지.
```text
Whip pan: the camera snaps sideways extremely fast, the frame smears into motion blur, then lands on the new subject.
```

**33 틸트 업 Tilt Up**
- 제자리에서 아래에서 위로 고개를 듦. 대상을 아래부터 드러냄.
```text
Tilt up: the camera stays in place and pivots upward, revealing the subject from bottom to top.
```

**34 아크샷 Arc Shot**
- 피사체를 중심에 두고 반원을 그리며 돎. 배경이 회전.
```text
Arc shot: the camera circles around the subject in a smooth half-orbit, keeping them centered as the background rotates behind.
```

**35 헬릭스 오빗 Helix Orbit**
- 피사체 주위를 나선형으로 돌면서 동시에 상승·하강.
```text
Helix orbit: the camera spirals around the subject while rising, combining an orbit with a vertical crane move.
```

**36 크레인 업 Crane Up**
- 카메라 자체가 수직으로 솟아오르며 넓은 장면을 공개.
```text
Crane up: the camera rises vertically on a crane, lifting from eye level to a high vantage point and revealing the wider scene.
```

**37 크레인 업 아웃로 Crane-up Outro**
- 인물 클로즈업에서 시작해 크레인이 하늘 높이 솟으며, 쓰러진 적들과 부두 전체를 보여주고 끝맺음.
```text
Crane-up outro: open on a close-up of the hero, then the camera cranes up and back high into the sky, revealing the defeated attackers around her and the whole pier stretching out to sea.
```

**38 드론 풀백 Drone Pull-back**
- 드론이 뒤로·위로 빠지며 거대한 공간을 드러냄.
```text
Drone pull-back: the drone flies backward and upward away from the subject, revealing the vast environment.
```


### PART 5. 카메라 무빙 — 줌 · 포커스 (CAMERA MOVE · ZOOM · FOCUS · 5개, 39~43)

**39 슬로 줌 인 Slow Zoom In**
- 카메라는 그대로, 렌즈 줌으로 천천히 당김. 원근이 납작해짐.
```text
Slow zoom in: the lens slowly zooms in on the subject while the camera stays put, flattening and tightening the frame.
```

**40 크래시 줌 Crash Zoom**
- 순간적으로 확 당기는 줌. 강조·코믹·충격.
```text
Crash zoom: an abrupt, very fast zoom into the subject's face, punchy and dramatic.
```

**41 크래시 줌 · 액션 Crash Zoom**
- 달리는 인물에서 네온 골목 깊숙이 확 꽂히는 액션용 크래시 줌. *(원본 PDF상 영문 문구가 40번과 동일합니다. 실제 액션 적용 시 배경·피사체 지시문을 함께 붙여 사용하세요.)*
```text
Crash zoom: an abrupt, very fast zoom into the subject's face, punchy and dramatic.
```

**42 돌리 줌 Dolly Zoom (Vertigo)**
- 뒤로 빠지며 줌인. 인물 크기는 그대로, 배경만 늘어나며 뒤틀림.
```text
Dolly zoom (Vertigo effect): the camera dollies backward while zooming in, the subject stays the same size as the background stretches and warps.
```

**43 랙 포커스 Rack Focus**
- 카메라는 그대로, 초점만 전경에서 배경으로(또는 반대로) 넘어감.
```text
Rack focus: focus shifts from the foreground subject to the background subject while the camera holds still.
```


### PART 6. 렌즈 · 렌즈 효과 (LENS · LENS EFFECT · 17개, 44~60)


#### 렌즈 (화각)

**44 14mm 초광각 14mm Ultra-wide**
- 공간이 과장되고 가장자리가 늘어남. 압도적인 넓이.
```text
Shot on a 14mm ultra-wide lens: exaggerated depth, stretched edges, a vast sense of space.
```

**45 24mm 광각 24mm Wide**
- 넓은 화각에 자연스러운 원근. 인물과 환경을 함께.
```text
Shot on a 24mm wide lens: a wide field of view with natural depth, subject and environment together.
```

**46 35mm 준광각 35mm**
- 영화 스토리텔링의 기본 화각. 눈으로 보는 것과 가까움.
```text
Shot on a 35mm lens: classic cinematic storytelling field of view, close to how the eye sees a scene.
```

**47 50mm 표준 50mm Standard**
- 왜곡 없는 자연스러운 원근. 담백하고 중립적.
```text
Shot on a 50mm standard lens: natural perspective with no distortion, honest and neutral.
```

**48 85mm 인물 85mm Portrait**
- 얼굴 비율이 예쁘게 잡히고 배경이 크리미하게 날아감.
```text
Shot on an 85mm portrait lens: flattering facial proportions, shallow depth of field with creamy bokeh.
```

**49 135mm 망원 135mm Telephoto**
- 배경이 압축되고 초점면이 얇아 인물이 고립됨.
```text
Shot on a 135mm telephoto lens: compressed background, very shallow focus, the subject isolated.
```

**50 200mm 초망원 200mm Super-telephoto**
- 배경 레이어가 인물 바로 뒤로 겹겹이 당겨짐. 엿보는 거리감.
```text
Shot on a 200mm super-telephoto lens: heavy compression stacks the background layers right behind the subject, a voyeuristic distance.
```


#### 렌즈 효과

**51 아나모픽 Anamorphic**
- 가로로 긴 플레어, 타원 보케, 와이드스크린 질감.
```text
Anamorphic lens: 2.39:1 widescreen feel, horizontal blue streak flares, oval bokeh, slight edge distortion.
```

**52 구면 렌즈 Spherical**
- 둥근 보케와 적은 왜곡. 깔끔하고 현대적인 룩.
```text
Spherical lens: clean round bokeh and minimal distortion, a crisp modern look.
```

**53 어안 Fisheye**
- 직선이 둥글게 휘는 극단적 왜곡. 180도에 가까운 시야.
```text
Fisheye lens: extreme barrel distortion bends straight lines into curves, a near 180-degree view.
```

**54 틸트 시프트 Tilt-shift**
- 초점면을 얇게 비틀어 실제 장면이 미니어처처럼 보임.
```text
Tilt-shift lens: a thin, angled plane of focus with blurred top and bottom, the real scene looks like a miniature model.
```

**55 매크로 Macro**
- 아주 작은 디테일을 초근접으로. 질감이 확대되고 심도는 종이처럼 얇음.
```text
Macro lens: extreme close focus on tiny details, textures magnified, razor-thin depth of field.
```

**56 프로브 렌즈 Probe Lens**
- 가늘고 긴 막대형 렌즈가 사물 사이로 파고드는 벌레 시점.
```text
Probe lens: a long, slim periscope lens snakes in among objects at ground level, macro-close yet wide, a bug's-eye perspective.
```

**57 스플릿 디옵터 Split Diopter**
- 화면 반은 가까운 인물, 반은 먼 인물. 둘 다 동시에 초점.
```text
Split diopter: one half of the frame is focused on a close foreground subject and the other half on a distant subject, both sharp at once, with a soft dividing line.
```

**58 빈티지 시네 글래스 Vintage Cine Glass**
- 부드러운 해상, 낮은 대비, 따뜻한 플레어와 소용돌이 보케.
```text
Vintage cine glass: soft lower-contrast rendering, gentle halation, warm flares and imperfect swirling bokeh.
```

**59 망원 압축 Telephoto Compression**
- 먼 배경(해·달·도시)을 인물 뒤로 거대하게 끌어당김.
```text
Telephoto compression: a long lens pulls a distant background huge and close behind the subject.
```

**60 확대 Magnification**
- 손·반지처럼 작은 디테일을 화면 가득 확대하는 초근접 표현.
```text
Extreme magnification: the lens isolates a small detail, such as a hand on a doorknob, until it fills the frame with razor-thin focus.
```


### PART 7. 액션 카메라 워킹 (ACTION CAMERA · 21개, 61~81)

**61 히어로 랜딩 Hero Landing**
- 높은 곳에서 떨어져 카메라 쪽으로 착지. 로우 앵글 + 먼지 폭발.
```text
Hero landing: the character drops from above and lands in a crouch toward camera, low angle, dust and debris burst on impact.
```

**62 스피드 램프 Speed Ramp**
- 정속 → 결정적 순간 슬로모션 → 다시 정속으로 튕겨 나감.
```text
Speed ramp: the action plays at normal speed, drops into extreme slow motion at the key moment, then snaps back to full speed.
```

**63 임팩트 셰이크 Impact Shake**
- 타격 순간 몇 프레임 동안 화면이 강하게 흔들린 뒤 안정.
```text
Impact shake: at the moment of impact the camera jolts violently for a few frames, then settles.
```

**64 블래스트 푸시백 Blast Push-back**
- 폭발 충격파에 카메라가 뒤로 밀려나며 파편이 렌즈로 날아옴.
```text
Blast push-back: an explosion's shockwave hits and the camera is thrown backward, shaking, debris flying toward the lens.
```

**65 웨폰 캠 Weapon Cam**
- 카메라를 무기에 부착. 무기는 화면에 고정되고 세상이 휘돎.
```text
Weapon cam: the camera is mounted on the weapon itself, the weapon stays fixed in frame while the world whips around it.
```

**66 관통샷 Pass-through Shot**
- 카메라가 틈·창·사물을 뚫고 지나가 컷 없이 다음 공간으로.
```text
Pass-through shot: the camera flies straight through a gap, window or object and continues into the next space without a cut.
```

**67 FPV 다이브 FPV Drone Dive**
- 1인칭 레이싱 드론이 수직으로 급강하하며 기울고 휘감음.
```text
FPV drone dive: a fast first-person drone plunges down, banking and weaving at high speed.
```

**68 릴레이 원테이크 Relay One-take**
- 컷 없이 카메라가 인물에서 인물로 바통을 넘기듯 이어감.
```text
Relay one-take: a single unbroken shot where the camera hands off from one character to the next, following each in turn.
```

**69 360 히어로 서클 360° Hero Circle**
- 주인공 주위를 한 바퀴 완전히 도는 히어로 컷.
```text
360-degree hero circle: the camera makes a full, fast orbit around the hero at a low angle, the world spinning behind them.
```

**70 워크어웨이 홀드 Walk-away Hold**
- 폭발을 등지고 걸어오는 두 인물. 돌아보지 않고 걷고, 카메라는 같은 거리를 유지하며 버팀.
```text
Walk-away hold: two heroes walk toward camera as a huge explosion erupts behind them, they never look back, the camera holds at a constant distance as dust rolls past.
```

**71 인투 렌즈 Into the Lens**
- 창끝 같은 공격이 렌즈를 향해 곧장 찔러 들어와 화면을 채움. 관객이 직접 공격받는 듯한 순간.
```text
Into the lens: a spear thrust drives straight toward the camera, the tip filling the frame for a split second as the hero dodges past it.
```

**72 슬라이드 언더 Slide-under**
- 닫히는 셔터 밑으로 미끄러져 통과하는 인물을 바닥 높이에서 그대로 따라 들어감.
```text
Slide-under: the camera follows low behind the runner who drops into a slide beneath a closing shutter door, skims the floor under the gap with them and rises on the other side.
```

**73 카 롤 사이드 트랙 Car Roll Side Track**
- 나란히 달리는 차를 옆에서 트래킹하다, 상대 차가 가드레일을 들이받고 구르는 순간까지 그대로 따라감.
```text
Car roll side track: the camera tracks alongside two cars racing on a mountain road, one clips the barrier and flips, and the camera keeps pace as it rolls down the grassy slope.
```

**74 그래플 라이드 Grapple Ride**
- 그래플링 훅이 꽂히고, 카메라가 팽팽한 줄을 따라 인물과 함께 댐 벽 위로 끌려 올라감.
```text
Grapple ride: a grappling hook fires and catches the top of a dam, the camera rides along the taut line with the hero as they are yanked upward, the wall rushing past.
```

**75 숄더 스왑 Shoulder Swap (OTS Flip)**
- 격투 중 카메라가 한 사람 어깨 너머에서 상대 어깨 너머로 돌아 넘어가며 시점이 뒤바뀜.
```text
Shoulder swap: a fight framed over one fighter's shoulder, mid-exchange the camera swings around them to land over the opponent's shoulder, flipping the point of view without a cut.
```

**76 블레이드 드로 Blade Draw**
- 칼을 뽑는 손·칼날 익스트림 클로즈업에서 시작해, 뒤로 빠지며 검을 겨눈 인물 전신으로.
```text
Blade draw: extreme close-up on the hilt as the sword slides out of its scabbard, steel catching the light, then the camera pulls back to reveal the swordswoman in full stance, blade raised.
```

**77 복도 사이드 스크롤 Corridor Side-scroll**
- 좁은 복도 격투를 횡스크롤 게임처럼 정측면에서 옆으로 쭉 따라감.
```text
Corridor side-scroll: a flat side-on camera trucks laterally along a narrow corridor like a 2D beat-'em-up, following the hero as they fight through attackers one after another.
```

**78 월 슬램 푸시 인 Wall Slam Push-in**
- 상대를 벽에 내리꽂는 순간 카메라가 확 밀고 들어감. 벽에 금이 가며 충격 강조.
```text
Wall slam push-in: as the hero slams the attacker into the wall the camera pushes in hard on the impact, plaster cracking and dust bursting around them.
```

**79 리코셰 스로우 Ricochet Throw**
- 던진 공구가 날아가 적을 맞히고 튕겨 나와 바닥에 떨어지기까지, 궤적을 카메라가 따라감.
```text
Ricochet throw: the hero hurls a wrench, the camera follows its flight down the catwalk as it strikes the attacker, ricochets off and clatters onto the metal grating in close-up.
```

**80 글라스 버스트 Glass Burst**
- 유리벽을 뚫고 카메라 쪽으로 튀어나와 구르며 착지. 유리 파편이 렌즈 쪽으로 쏟아짐.
```text
Glass burst: the hero crashes through a glass wall toward the camera, shards exploding outward, tumbles across the floor and rises into a crouch close to the lens.
```

**81 크랙 레이스 Crack Race**
- 주먹으로 바닥을 내리찍자 갈라진 금이 질주. 카메라가 바닥 높이에서 금보다 한발 앞서 뒤로 달림.
```text
Crack race: the hero punches the ground, a fissure tears across the stone floor toward the camera, the camera races backward at ground level just ahead of the crack.
```


---

## 4. 관련 페이지
- [[ai-motion-graphics-terms-24]] — 모션그래픽 24개 용어·프롬프트 팩 (편집·모션·리듬용, Living Reference)
- [[youtube-content-factory-playbook]] — 유튜브 AI 콘텐츠 공장 플레이북 (트랙 A~D · 비용표 · 역할 분담)
- [[ai-video-pipeline]] — 5단계 AI 영상 제작 파이프라인 (마스터 시트 · 캐릭터 시트 · I2V)
- [[creative-design-award-playbook]] — 디자인·타이포·캐릭터·공모전 승리 공식

