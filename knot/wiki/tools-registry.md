# 에이전트 팀 공용 무기고 목록 (`tools-registry`)

> **공유 원칙 (3단 표준):**
> 새 앱이나 파이프라인을 만들면 아래 3가지를 마감 체크리스트로 적용해 **해나·코코·AG·클로드·코덱스** 전 팀원이 중복 개발 없이 바로 찾아 쓸 수 있게 합니다.
> 1. **공용 스킬 등록:** `~/.agents/skills/<이름>/SKILL.md` 작성 → 해나(`~/.hermes/skills`), 코코(`~/.openclaw/skills`), 클로드(`~/.claude/skills`)에 심볼릭 링크 연결 *(토큰 소모 최소)*
> 2. **핵심 앱만 MCP 일괄 등록:** 매일 쓰는 핵심 도구만 각 에이전트 설정(`~/.gemini/config/mcp_config.json`, `~/.hermes/config.yaml`, `~/.openclaw/openclaw.json`, `~/.claude.json`, `~/.codex/config.toml`)에 등록 *(부하·컨텍스트 낭비 방지)*
> 3. **이 문서에 1줄 등록:** 아래 표에 이름·경로·역할·실행법을 기록해 누구나 즉시 발견 가능하게 유지

---

## 등록된 공용 도구 목록

| # | 이름 | 경로 | 하는 일 | 공유 방식 | 빠른 실행 / 호출 |
|---|---|---|---|---|---|
| 1 | **`semiseron-bidding`** | `/Users/tedchanglimchangsik/초보프로젝트/semiseron-bidding` | 새미새론AI교육원 전용 조달청 나라장터 공식 OpenAPI 입찰 수집·2대 거점(원주/평택화성) 채점(S/A/B)·RFP 파싱·대시보드 (상세 전략: `wiki/semiseron-bidding-strategy.md`) | 공용 스킬 + 전 에이전트 MCP (`semiseron-bidding`) | `uv --directory /Users/tedchanglimchangsik/초보프로젝트/semiseron-bidding run semiseron-bid recommend --grade B` |
| 2 | **`youtube-content-factory`** | `/Users/tedchanglimchangsik/초보프로젝트/meta-ai-labs/knot/wiki/youtube-content-factory-playbook.md` | 유튜브 AI 영상 공장 플레이북 (펠트/장난감 쇼츠·한국 여성 관광지 MV·Three.js 3D 슬라이드, 영상 엔진 비용표·파이프라인·역할분담, 12월 착수 체크리스트) | 공용 스킬 (hermes/openclaw/claude 링크) | 에이전트가 "영상 만들자" 지시 시 스킬 즉시 로드 |
| 3 | **`papercraft-shorts`** | `/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts` | `xikhar/papercraft` (v0.7.0, MIT) 기반 이미지 API 비용 0원 Three.js 종이 팝업북 3D & 9:16 쇼츠(1080×1920 + 펠트 피아노 BGM) 자동 렌더링 파이프라인 (상세: `wiki/papercraft-shorts-pipeline.md`) | 공용 스킬 (`papercraft`) + 서재 정본 | `/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts/render_shorts.sh <폴더> 8 30` |
| 4 | **`semiseron-doc-review`** | `/Users/tedchanglimchangsik/초보프로젝트/semiseron-doc-review` | `5E_공문서` 기반 행정업무운영 편람·요일·금액 한글 병기·사명·예산표 자동 검수(`lint_doc.py`) + 문단별 '마감/코멘트/더블클릭' 브라우저 검토 UI(`review_server.py`) + `새미새론AI교육원.md` (상세: `wiki/semiseron-doc-review-workflow.md`) | 공용 스킬 (`semiseron-doc-review`) + `ieumoffice` 연계 | `python3 /Users/tedchanglimchangsik/초보프로젝트/semiseron-doc-review/lint_doc.py <문서>` |
