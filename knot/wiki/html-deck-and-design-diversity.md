---
type: source
created: 2026-11-28
updated: 2026-11-28
sources: [raw/2026-11-28-threads-deck-design.md, https://www.threads.com/@sunsunn_777/post/DgONMswE5T6, https://www.threads.com/@epoko77/post/DgR_tEjE3hH, https://api.github.com/repos/epoko77-ai/design-diversity]
aliases: [HTML 덱, 디자인 다양성, PPT 탈 쓴 HTML]
trust: unreviewed
---

# HTML 덱과 디자인 다양성

"AI로 만든 PPT는 다 비슷하다"는 문제를 두 방향에서 푼 사례. 하나는 **형식을 버리는 것**(PPT 대신 HTML), 다른 하나는 **팩을 갈아 끼우는 것**(디자인 90종).

## 1. PPT의 탈을 쓴 HTML

스레드 작성자(sunsunn_777)가 특진 면접용으로 만든 16장 덱. 댓글에서 밝힌 제작 방식:

- "클로드에 **모션그래픽 스킬** 활용"
- "클로드 스킬 연동과 토큰 태우기" / "수십 번 디테일 요구에 토큰 태웠어요"
- 정체: **"ppt의 탈을 쓴 html"**

화면 구성(영상 프레임 17.8초 실측):

- 16:9, 어두운 네온 — 검정 바탕 + 시안·그린 발광 + 마젠타 포인트
- 왼쪽: 세로 타임라인. **현재 발표 지점만 네온으로 켜고 앞뒤 마일스톤은 흐리게** 깔아 맥락만 남김
- 오른쪽: 발광 파티클 나무. 줄기에서 붉은 데이터 파편이 흩어지고 수관은 청록 입자로 응집
- 하단: 지평 그리드, 우하단 페이지 번호

시사점:

- 발표자는 **한 장에 한 점만** 강조한다. 나머지는 배경으로 물린다.
- "중요한 건 내용"이라는 반응도 함께 붙었다. 화려함이 내용을 못 이기면 역효과다.

우리 쪽 대응: 같은 질감의 5장 시연 덱을 만들어 검증했다(`~/초보프로젝트/outputs/2026-11-28_html-deck-demo/deck.html`). 파티클 나무는 캔버스로 직접 그렸고, 장마다 헤드리스 렌더로 파티클·자바스크립트 동작을 확인했다.

## 2. design-diversity — 디자인 팩 90종

`epoko77-ai/design-diversity` (별 237, 2026-11-28 갱신 확인). 사이트 `design-diversity.vercel.app`.

- 구성: **PPT 60종(편집 가능한 네이티브 .pptx) + 웹 30종(단일 HTML)**
- 목적: AI가 만든 PPT·웹사이트가 매번 같은 얼굴이 되는 문제
- 쓰는 법 3가지: pptx 덱을 그대로 쓰기 / 스킬로 연결 / 프롬프트에 넣기
- 출처 표기하면 동료에게 공유해도 된다고 작성자가 허락(댓글)

## 3. 우리에게 맞는 조합

| 상황 | 도구 |
|:--|:--|
| 강의·발표(화면) | slidesmith(HTML 덱) + 필요하면 design-diversity 팩 |
| 기관 제출(편집 가능) | ppt-master → .pptx |
| 영상·숏폼 | 같은 원고를 hyperframes/slidesmith video로 |
| 디자인이 매번 비슷할 때 | design-diversity 팩을 먼저 갈아 끼운다 |

## 관련

- [[installed-tools]] — 이 맥에 깔린 도구 대장
- [[book-writing-references]] — 원고를 먼저, 디자인은 나중
