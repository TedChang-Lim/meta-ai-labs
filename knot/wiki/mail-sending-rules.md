---
type: concept
created: 2026-11-13
updated: 2026-11-30
sources: [raw/2026-11-13-mail-rules.md]
aliases: []
---

# 메일 발송 규칙

1. 보내기 전 **본문 전문과 첨부 목록**을 그대로 보여주고 "보내" 승인 후에만 발송
2. 승인본에서 문구·첨부를 바꾸지 않는다. 첨부는 지시받은 것만
3. 피클 건은 **첨부 0개** — 1장 요약도 PDF로 만들지 않고 본문 HTML 한 장이 곧 요약
4. 발송 기록은 `~/.hermes/state/mail_ledger.jsonl`에 남긴다
5. **기관·담당자 발송용 메일 초안은 `.md`로 끝내지 말고 반드시 새미새론 표준 HTML로 생성:**
   - 템플릿 정본: `~/초보프로젝트/library/semiseron-mail-template.html` (참조 예: `~/초보프로젝트/nat-lecture/기관안내메일_김유영선임_20261130.html`)
   - 다음 메일(Daum Mail)·Gmail·네이버 메일에 그대로 `Cmd+V`해도 표·서식이 깨지지 않도록 **모든 스타일을 인라인 `style="..."`**로 작성(`<style>` 태그 의존 금지)
   - 상단 도구 바에 **`[제목 복사]` · `[본문(표 포함) 복사]`** 버튼을 달아 브라우저로 바로 띄워(`open`) 제공

사고 사례: 1장 HTML만 보내라는데 10쪽 PDF를 붙여 발송. 회수 불가.

관련: [[semiseron-partners-and-mail-2026-09-27]]
