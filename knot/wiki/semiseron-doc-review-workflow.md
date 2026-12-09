---
type: entity
created: 2026-12-04
updated: 2026-12-04
sources: [https://www.threads.com/@iwatpt/post/DghfIMIDKHd, https://paper.5e.ai.kr/, https://github.com/seungyeon980808-pixel/school-gongmun-plugin]
aliases: [semiseron-doc-review, 5E_공문서, 마감 코멘트 검수기]
trust: checked
---

# 새미새론 문서 자동 검수 & 마감/코멘트 검토 UI (`semiseron-doc-review`)

> `5E_공문서` (`seungyeon980808-pixel/school-gongmun-plugin`, MIT 라이선스)의 핵심 워크플로우(**문단별 '마감/코멘트' 브라우저 검토 + 「행정업무운영 편람」 자동 검수**)를 추출해 macOS · `ieumoffice` 환경에 맞게 통합한 공용 파이프라인입니다.

## 1. 경로 및 구성
- **도구 폴더:** `/Users/tedchanglimchangsik/초보프로젝트/semiseron-doc-review/`
- **공용 스킬:** `/Users/tedchanglimchangsik/.agents/skills/semiseron-doc-review/SKILL.md`
- **파일 구성:**
  1. `새미새론AI교육원.md` — 공식 사명(`새미새론AI교육원` 띄어쓰기 금지), 2대 거점(원주·평택화성), `(주)글림시스템즈` 컨소시엄, 편람 표기 및 검토 규칙 정본
  2. `lint_doc.py` — `.hwpx`, `.docx`, `.md`, `.txt`, `.json` 자동 검수 CLI (Python 표준 라이브러리만 사용)
  3. `review_server.py` — 브라우저 기반 문단별 **🔒 마감(빗금 잠금)** · **💬 코멘트** · **더블클릭 직접 수정** 검토 서버 (`review_feedback.json` 출력)

## 2. 빠른 사용법
```bash
# 1) 편람·사명·요일·금액 한글 병기·예산표·잔재물 자동 검수
python3 /Users/tedchanglimchangsik/초보프로젝트/semiseron-doc-review/lint_doc.py "<문서경로>" [--base "<이전양식경로>"]

# 2) 브라우저 '마감/코멘트' 검토 UI 열기
python3 /Users/tedchanglimchangsik/초보프로젝트/semiseron-doc-review/review_server.py "<문서경로>" --suggest "p3,p5"
```

## 3. 실측 검증 및 제한사항 (2026-12-04)
- **검증 통과:** 의도적 오류 7건(사명 띄어쓰기, 날짜 띄어쓰기, 달력 기준 요일 불일치, 24시각제, 금액 한글 병기 불일치, 예산표 곱셈 오류, `끝.` 누락) 전수 탐지 및 `review_server.py` HTTP GET/POST(`review_feedback.json` 저장) 통과.
- **제한사항 (macOS):** 원본 플러그인의 Windows용 한컴오피스 한글 COM(`pywin32`) 기반 실시간 쪽수·자간 미세 맞춤(`hwp_check`/`fit`)은 macOS에서 지원되지 않으므로, HWP/HWPX 실제 편집·조판은 `ieumoffice` MCP(`hwp_read`, `hwp_apply`, `create_hwp`)와 연계합니다.

## 관련
- [[installed-tools]]
- [[kordoc-4.24-fusion]]
- [[hwpx-community-2026-10-13]]
- [[semiseron-official-naming-rule]]
