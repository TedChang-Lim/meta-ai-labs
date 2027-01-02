---
type: source
created: 2027-01-02
updated: 2027-01-02
sources: [https://www.threads.com/share/BouCsJy-gP, https://pypi.org/pypi/python-hwpx/json, https://api.github.com/repos/airmang/python-hwpx, https://pepy.tech/api/v2/projects/python-hwpx, https://github.com/airmang/python-hwpx/blob/main/CHANGELOG.md]
aliases: [python-hwpx 월 100만, python-hwpx 7.5.0, hwpx-check 실측]
trust: checked
---

# python-hwpx 월 100만 다운로드 — 우리 HWPX 작업과 비교, 7.5.0 올림·hwpx-check 실측 (2027-01-02)

2027-01-02 마스터님이 보낸 스레드 글(작성자 `koh.kyhn` = GitHub `airmang`)을 우리 HWPX 파이프라인(kordoc·이음오피스·rhwp·hwpilot + 논문 작업)과 비교하고, 그 결과로 공용 가상환경의 python-hwpx를 7.3.1 → 7.5.0으로 올려 검사기를 돌린 기록.

## 1. 스레드 원문 (2026-12-31 기준, 작성자 본인 명시)

- 오픈소스 **python-hwpx** 최근 30일 **1,015,585회 다운로드**(전월 대비 **+86.9%**), 누적 **2,451,678회**. PyPI pepy.tech 집계이며 **CI·자동화 설치 포함**.
- 학교 한/글 문서 업무 자동화에서 시작. 목표는 "윈도나 한컴오피스 없이도 Python과 AI 에이전트가 한/글(.hwpx) 문서를 안 깨지게 다루기".
- "**문서 호환성과 기존 양식 보존은 지금도 계속 고치고 있습니다**" — 문제의 난제를 저자가 직접 인정.
- 댓글 실무자(`yslee7207`): "양식은 그대로 두고 값만 바꿔 넣는 방식을 쓴다. 실무의 절반이 양식 보존".

## 2. 오늘(2027-01-02) 실측 대조

| 항목 | 실측값 | 출처 |
|:--|:--|:--|
| PyPI 최신 | **7.5.0** (2026-12-30 배포), 배포 이력 92개, Apache-2.0, Python ≥3.10 | PyPI JSON |
| 누적 다운로드 | 글 2,451,678(12-31) → **2,470,660**(01-02) | pepy API |
| GitHub | `airmang/python-hwpx` ★136 · fork 50 · 기여 계정 18(주 개발자 1명 1,751커밋, 나머지 1~12건) · 생성 2025-09-17 · 01-02에도 push | GitHub API |
| 같은 저자 다른 도구 | `airmang/python-hwpx-automation`(MCP 서버) ★74, Apache-2.0 | GitHub API |

우리 쪽(같은 날 실측) — **주력은 python-hwpx가 아니다**:

| 도구 | 버전 | 별 | 하는 일 |
|:--|:--|:--|:--|
| kordoc | 4.26.42 | ★3,443 (MIT) | 공문서 생성·양식치환·검산, 온갖 포맷→마크다운 |
| 이음오피스 | 0.14.5 | — | HWP/HWPX 편집·읽기·렌더 |
| rhwp | 0.9.3 | ★4,277 (MIT) | HWP 뷰어·편집기(Rust/WASM) |
| hwpilot | 설치됨 | — | 기존 HWP 셀·문단 수정 |
| python-hwpx | **6곳 전부 7.5.0** (2027-01-02 통일: hwpvenv·hwpx-venv·~/.venvs/hwpx·~/.hermes/hwp_env·~/.hermes/hermes-agent/venv·Homebrew python3.10) | — | 검증 보조 ([[hwpx-tools-comparison]]) |

## 3. 7.4·7.5에서 새로 생긴 것 (CHANGELOG 원문 대조)

한컴 2024에서 **직접 재서** 규칙으로 굳힌 것들이 늘었다 — 우리가 표 조판에서 겪던 문제 그대로.

- `hwpx-check` 규칙 추가(7.4): `border-width-unlisted`(목록에 없는 테두리 굵기는 0.1mm로 그려지고 저장), `cell-narrower-than-margins`(좌우 여백 빼고 1mm도 안 남는 칸은 한글이 넓히고 표도 함께 넓어짐), `cell-centre-shifted`(좁은 칸 가운데 글자가 오른쪽으로 밀림).
- `table-taller-than-page` 경고(7.5): 고친 구역에 한글이 쪽 끝에서 잘라 그릴 표가 있으면 `UserWarning`. `doc.to_bytes()`에도 붙음.
- `doc.tables.check_column_widths()`(7.5): 표 만들기 전 열 너비·병합 유지 여부를 한컴 실측 최솟값으로 검사.
- `hwpx.write_only.WriteOnlyDocument`(7.5): 표 1,858개·칸 32,440개 보고서를 약 0.4초에 씀(검사 별도).
- 스레드 안전 수정(7.5, 병렬 문서 처리), 표 칸 쓰기·저장 속도 개선, 구버전이면 import 때 새 버전 알림(7.4).
- `.hwp`를 열 때 변환 손실 보고·차단 옵션(7.4).

## 4. 오늘 한 일 — 업그레이드와 검사

1. `~/초보프로젝트/tools/hwpvenv` python-hwpx **7.3.1 → 7.5.0** (`pip install -U`, 0원, Apache-2.0). 이어서 마스터님 지시("다 맞추면 되는 거지")로 맥에 깔려 있던 **6곳 전부 7.5.0으로 통일** — hwpx-venv 6.11.0, ~/.hermes/hwp_env 2.10.1, ~/.venvs/hwpx 7.3.1, ~/.hermes/hermes-agent/venv 6.0.3, Homebrew python3.10 2.9.1. 남은 구버전 dist-info 0건 확인.
2. 왕복 시험: 새 문서 생성 → 문장 넣기 → 저장(7,409B) → 다시 열기 → `validate()` issues 없음. `import hwpx` 7.5.0 정상.
3. `hwpx-check`로 최근 산출 HWPX **15개** 검사(원주시_동부_2027_강사지원 묶음·gyeongbok-portrait-lecture·새미새론_입주지원_조사보고서):
   - 2026-12 산출물(이음오피스 경로)은 **PASS**, 일부 `[note] bin-data-unused`(참조 안 하는 BinData 사진 1장 남음 — 01·02·04·06·07·08·09 등). `B02_참고_상지대_강사이력서.hwpx`는 `schema-deviation` note(남이 만든 원본).
   - 2026-09-08 `새미새론_입주지원_조사보고서.hwpx`(초기 python-hwpx 산출)는 **`[repaired]` 5건** — header.xml `tabPrIDRef='0'` 정의 없음 1건 + `cell-narrower-than-margins` 표 4개(칸마다 1칸) + note 9건.

## 5. 인사이트

- **논문 Ⅱ장 수치 갱신**: python-hwpx 6.8.0(2026-10-07 조사) → 7.5.0, 월 100만 다운로드. 생태계 급증 절의 가장 강한 근거. 단 CI·자동화 설치 포함이라 "사용자 100만 명"으로 쓰면 안 되고 각주로 밝힌다.
- **시의성·문제 정의 인용**: 저자 "양식 보존 계속 고침" + 실무자 댓글 "양식은 그대로 값만" — 우리 논문([[hwpx-community-2026-10-13]])의 문제 정의와 같은 방향.
- **차별점 유지**: python-hwpx는 한컴 실측값을 규칙으로 굳힌 **규칙 기반 사전 검사**까지 왔지만, "구현체 간(한컴 뷰어·RHWP·HOP) 조판 편차 정량 측정"은 여전히 비어 있다. 둘은 경쟁이 아니라 보완(사전 규칙 검사 ↔ 실제 뷰어 렌더 대조).
- **실무**: python-hwpx는 kordoc·이음오피스 밖 보조 경로다. hwpx-check를 산출물 교차 검증 게이트로 붙일 값어치 확인. **버전 통일 완료** — 맥에 있던 6곳 전부 7.5.0(2027-01-02 마스터님 지시).
- 같은 저자의 에이전트용 MCP(`python-hwpx-automation`, ★74)가 이미 있어 같은 걸 새로 만들 이유는 없다.

## 관련

- [[threads-insights-and-tools-20270102]]
- [[hwpx-tools-comparison]]
- [[hwpx-community-2026-10-13]]
- [[kordoc-4.24-fusion]]
- [[installed-tools]]
