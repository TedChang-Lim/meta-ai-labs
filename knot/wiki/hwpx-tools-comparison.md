---
title: 한글 HWPX 도구 네 가지 — python-hwpx 계열 검토
type: note
created: 2026-12-10
tags: [hwpx, hangle, kordoc, python-hwpx, document]
---

# 한글 HWPX 오픈소스 도구 네 가지 — 우리 도구와 대조

2026-12-09 공개된 airmang의 한/글 오픈소스 묶음 네 가지를 우리 도구(kordoc, rhwp, ieumoffice)와 대조하고 실제 파일로 검증한 기록.

## 1. 상대 도구 (모두 Apache-2.0, GitHub airmang)

| 도구 | 정체 | 별 | 우리 판단 |
| --- | --- | --- | --- |
| python-hwpx | 파이썬 엔진. 읽기·고치기·생성·검증 | 128 | **채택(검증 보조)** |
| python-hwpx-automation | 위 엔진의 MCP 서버 | 71 | 보류(kordoc MCP와 겹침) |
| hwpx-school | 학교 문서 도우미(플러그인) | 0 | 강의 소재로만 |
| hwpx-web | 설치 없이 브라우저·Gemini Canvas | 0 | 강의 소재로만 |

핵심 주장 셋: 서식 보존, 저장 전 깨짐 차단(한/글 2024에서 1,352건 열림 검증), 양식 칸 채우기·엑셀 명단 대량 생성.

## 2. 우리가 이미 가진 것

- **kordoc** (MCP 22도구, 4.25.51): 마크다운→HWPX 생성, 조판(표지·목차·프리셋), 렌더(PNG), 파싱, 양식 채우기, 도장.
- **rhwp** (CLI): HWP 생성·변환.
- **ieumoffice** (MCP): hwp_read·hwp_apply·create_hwp.

즉 생성·조판·렌더는 이미 kordoc이 담당. 상대 도구와 겹치는 부분이 크다.

## 3. 실측 (2026-12-10 새벽)

설치: `/opt/homebrew/bin/python3.12 -m venv ~/.venvs/hwpx && ~/.venvs/hwpx/bin/pip install python-hwpx` → **7.3.1**.
주의: 시스템 파이썬이 3.9라 그대로는 설치 불가(요구 >=3.10).

검증 결과:

| 파일 | 오류 | 경고 | 판정 |
| --- | --- | --- | --- |
| 사업아이템정의서_임창식_20261209.hwpx | 0 | 6 | 통과 |
| 컴퓨터안에서끝나는일_강의안_20261208.hwpx | 0 | 5 | 통과 |

나온 경고는 모두 스키마 수준이다. charPr의 bold·italic 속성, secPr id 누락, tbl noShading 등. kordoc이 만드는 파일과 한/글이 만드는 파일 모두에서 나타나는 종류라 실제 개봉 실패와는 직결되지 않는다. 다만 **오류 0**이라는 확인은 지금까지 없던 단계다.

텍스트 추출도 확인했다. `d.text.plain()`은 1,309자를 표 행까지 탭 구분으로 뽑아낸다. 표 구조는 `rows()`로 접근한다.

## 4. 결론

- 주력은 **kordoc 유지**. 조판·렌더·MCP가 우리 작업 흐름에 이미 붙어 있다.
- **python-hwpx는 검증 게이트로 채택**. 문서를 만든 뒤 `hwpx-check <파일>`로 오류 0을 확인하고 넘긴다.
- `python-hwpx-automation` MCP는 지금 붙이지 않는다. kordoc MCP와 도구가 겹치고, 에이전트가 쓰는 도구 수를 늘리는 값이 아직 확인되지 않았다. 양식 대량 발급(수료증·상장) 작업이 실제로 생기면 그때 검토한다.
- `hwpx-school`·`hwpx-web`은 우리 업무 도구가 아니다. 다만 **교육청 계정처럼 설치가 막힌 환경**을 다루는 강의에서 소재 가치가 있다. 왕초보 강의에서 "프로그램 설치 없이 한글 문서 만들기"로 쓸 수 있다.

## 5. 붙인 것

- `~/.local/bin/hwpx-check <파일.hwpx>` — 스키마 오류/경고 요약, 판정 출력
- `hwpx-check <파일.hwpx> --text` — 본문 텍스트 추출
- 엔진: `~/.venvs/hwpx` (python-hwpx 7.3.1, python 3.12)

## 관련
- [[installed-tools]]
- [[rhwp-hwp-generation]]
