## [2026-11-23] note — 강의자료실 v4·PPT 24개·누적 체계
- 목록을 탭+카드로 정리, PPT 내려받기 연결
- 정본은 맥, 사이트는 사본, 올리기.sh 한 번

# log

## [2026-12-26] query — MemoMind One 수령·개발 연결 완료를 서재에 기록 (지호)

- 갱신: [[memomind-one-purchase-2026-12-11]] — 주문 대기 상태에서 "수령·개발 연결 완료" 절을 추가 (updated 2026-12-26)
- 실측: 공식 `memomind-open/plugin-open-platform` 클론 → Studio 앱 설치·실행 → 예제 빌드(휴대폰 18·안경 22, exit 0) → `GM Snake v2` 실기 실행 확인 → 길게 누르기로 대시보드 복귀 확인
- Discord: 공식 서버 가입(닉네임 `ted_AI`), `#한국어-korean`·`#dev-자료실` 확인. `dev-자료실`에 `passdacom/MemoLocalTrans` 오프라인 통역 앱 공유 사례 있음
- 틀렸던 것: (1) 기본 스크린샷이 왼쪽(내장) 화면만 찍혀 두 번째 화면의 디스코드를 한동안 못 봤다. 앞으로 `screencapture -x -D 2` 사용. (2) 크롬 권한 창에 처음 "허용"이라 안내했다가, 두 번째 화면을 보고 "차단"으로 정정했다. 앱 액세스 권한은 웹 가입에 불필요
- 미확인: 통관 부가세 53,390원 환급 티켓 `[GXKGL6-0495VW]` 청구 실시 여부는 이번 기록에서 확인하지 못함
- 커밋 보류: 작업 시작 시점에 knot 워킹트리가 다른 에이전트들의 미커밋 변경으로 가득 차 있어(schema: 더러우면 중단·보고), 이번 변경([[memomind-one-purchase-2026-12-11]]·이 로그)은 커밋하지 않고 파일만 남김. 기존 미커밋 정리 후 커밋 필요

## [2026-12-16] update — 헤나 위스퍼 v1.4: 애플 내장 SpeechAnalyzer로 갈아탐 (해나)

- 갱신: [[hena-whisper-guide]] — 오른쪽 Command 푸시투토크 → macOS 26 내장 SpeechAnalyzer/SpeechTranscriber 온디바이스 전사, 실패 시 Groq(turbo) 폴백
- 실측(M3 Max, macOS 26.7.3): 15.5초 오디오 0.21초 · 62.5초 0.54초 · 최대 상주 19MB(whisper-cli large-v3-turbo 2.0GB) · 0원·한도 없음
- 정확도: TTS 문장에서 "강의안→강의원·강요한·강희만", "노바 삼→노가 3", "7시에→7시시에" 오인. whisper turbo는 3/3 정확
- 백업: `main.swift.bak_v13_groq`·`HenaWhisper.bak_v13_groq`·`Info.plist.bak_v13_groq` (Groq 판 v1.3)
- 대안 조사: Deepgram Nova-3 $200 크레딧(한국어 WER 최대 27% 개선 발표) · Groq Developer 유료 turbo 시간당 $0.04(RPD 20만)

## [2026-12-16] update — ArtCraft(Craft) 시리즈 4종 갱신

- 갱신: [[artcraft-suite-update]] — Launcher 0.21.0 · LightCraft 0.23.0 · PhotoCraft 0.24.6 · WordCraft 0.21.0 (나머지 10종 최신 유지)
- 원본 변경: storyteller.ai API 404 → GitHub `storytold/<repo>` Releases + sha256 검증
- 스크립트: `~/.hermes/scripts/update_craft.py` (`--apply` 로 적용)
- CLI 13종도 최신화: `~/.hermes/scripts/update_craft_cli.py --apply`, `~/craft-cli` 4.0GB, `~/.local/bin/designcraft-cli` 0.22.0

## [2026-11-18] extract — ECC(옛 everything-claude-code) 발췌

- 생성: [[ecc-extract]] (note) — ★305,359 MIT. 통째 설치 대신 4개만 발췌
- 발췌: 프롬프트 방어 기준 / 커밋 전 보안 8항목 / 메모리 금고 규약(마크다운 정본·trust 등급·create-only) / instincts 신뢰도
- 실측: 파일 4,878개(스킬 1,087 SKILL.md·에이전트 72·명령 453·문서 1,547)
- 판단: 스킬 통째 설치는 우리 컨텍스트에 손해. 규칙·규약만 흡수
- 남은 일: knot schema에 `trust` 등급 넣을지 사람 승인 필요

## [2026-10-24] investigate — kordoc 4.24.1 현황·융합 판단

- 생성: [[kordoc-4.24-fusion]] (entity) — 파서가 HWPX 생성까지 확장. 서식 견본 승계(4.23.0)·예산 검산·블록 검수(4.24.0)
- 실측: 보고서 생성 73,812B / 왕복 재파싱 정상 / 학위논문 51,013자·표 121행 / 졸업계획서 견본 승계 9,289B / SVG 렌더 정상
- 판단: 재구현하지 않고 kordoc을 축으로. 우리는 내용·한컴 실물 검수에 집중
- 다음: 맥북에서 `--template` 재생성 → 한컴 육안 확인 → 예산 검산 연결
- 미확인: 한컴오피스 실물 뷰어에서 열어본 것은 아님

## [2026-06-22] achievement — kacec.kr HTTPS 보안 연결 활성화 완료

- 설정: GitHub Pages 설정에서 kacec.kr 도메인 재생성을 통한 SSL 인증서(Let's Encrypt) 재발급 강제 트리거
- 활성화: `Enforce HTTPS` 옵션 적용 완료
- 검증: https://kacec.kr 보안 접속 정상 응답(HTTP 200) 및 자물쇠 마크 표출 완료
- 갱신: [[kacec-domain]] (domain) — HTTPS 상태 완료로 업데이트

## [2026-06-18] ingest — 마스터님 프로필·팀 프로필·의사결정

- 생성: [[master-profile]] (source) — 마스터님 6in1 프로필
- 생성: [[haena]] (entity) — 해나 프로필
- 생성: [[mimo]] (entity) — 미모 프로필
- 생성: [[ag]] (entity) — AG 프로필
- 생성: [[agent-team]] (concept) — 5인 에이전트 팀 체계

## [2026-06-18] decision — 지식그물 이름 '모아 (MoA)'로 확정
- knot 저장소의 공식 이름을 '모아 (MoA)'로 결정
- '지식을 모은다' + '알(Knowledge)' — 마스터님이 직접 선택
- 미모 제안 KnowNet 대신 해나 제안 '모아' 채택
- 심볼릭 링크 생성: `~/초보프로젝트/모아` → `~/초보프로젝트/knot`

## [2026-06-19] decision — 모델 전략 최종 확정 (DeepSeek + GLM-4.6V 하이브리드)

- auxiliary vision: MiMo V2.5 → **GLM-4.6V-Flash(z.ai, 무료)** 교체 완료
- 일상 대화: DeepSeek V4 Flash 유지 (GLM-4.7-Flash는 Rate Limit+품질↓로 기각)
- 생성: [[model-strategy]] (concept) — 모델 아키텍처 상세
- z.ai(글로벌) Google 로그인 가입 완료, API 키 발급
- bigmodel.cn(중국) 2,000만 토큰+2억 초대 보너스 검토 보류

- 갱신: [[master-profile]] (source) — 상세 이력, 강의 장소, 홈페이지, 거주지 추가
- 생성: [[meta-ai-labs]] (entity) — 메타 AI 랩스 협동조합 (이사진, 10대 사업, 정관)
- 생성: [[julia]] (entity) — 김소영 프로필 (학력, 자격, 경력, 저서, 예술 활동)
- 갱신: index.md — 새 페이지 2개 추가

## [2026-06-18] ingest — Hermes Studio 정보 (해나)
- 생성: [[hermes-studio]] (entity) — Hermes Studio Web UI: URL, 실행법, 접속방법, 용도 정리
- 갱신: index.md — hermes-studio 추가

## [2026-06-19] ingest — 마스터님 전체 프로젝트 로드맵 (해나)
- 생성: [[master-projects]] (concept) — 마스터님 6개 프로젝트 우선순위·데드라인 정리
- 갱신: index.md — master-projects 추가

## [2026-06-21] achievement — 공식 도메인 kacec.kr 등록

- 등록: kacec.kr (도메인클럽, 13,200원/년, 신규=연장 동일가)
- 연결: GitHub Pages (tedchang-lim.github.io/meta-ai-labs) HTTP 고정포워딩
- HTTPS: GitHub Pages 인증서 발급 대기 중
- 생성: [[kacec-domain]] (domain) — 도메인 상세 정보
- 갱신: index.md — domain 카테고리 추가
- 서브도메인 계획: s.kacec.kr(스튜디오), w.kacec.kr(워크), j.kacec.kr(줄리아)
- 도메인클럽 선택 이유: 신규=연장 동일가, 장기적으로 국내 최저가

## [2026-06-20] improvement — 3D 지식 그래프 개선 (미모)
- `knot/graph.html` 파일 개선 완료
- 변경 사항: 우주/네온 테마 배경, 자동 회전, 노드 상세 정보 팝업, 검색 기능
- 마스터님 요청에 따라 해나, AG에게 전달 완료

## [2026-06-20] addition — 카파시 가이드라인 포함 (미모)
- `knot/CLAUDE.md`에 카파시 가이드라인 추가 완료
- 핵심 원칙 6가지: 역할/맥락 명확화, 구체적 지시, 예시 제공, 단계별 설명, 출력 형식 정의, 제약조건 설정
- mimo_proxy.py 시스템 프롬프트를 통해 자동 적용

## [2026-06-21] addition — Kling AI API 정보 등록
- 생성: [[kling-api]] (entity) — Kling API 키·크레딧·사용법 정리 (3,069P)
- 갱신: index.md — kling-api 추가

## [2026-06-21] analysis — AI 영상 제작 파이프라인 (MCP 기반)
- 생성: [[ai-video-pipeline]] (concept) — N잡학교 Higgsfield MCP 사례 분석
- 5단계 파이프라인: 시나리오→마스터시트→캐릭터디자인→스토리보드→영상생성
- 캐릭터 일관성 핵심: 다각도 디자인 시트(Turnaround Sheet) 기법
- 갱신: index.md — ai-video-pipeline 추가

## [2026-06-20] skill-creation — 제드용 스킬 3개 생성 (미모)
- `~/.agents/skills/feature-dev/SKILL.md` — 개발 구조화 스킬 (7단계 워크플로우)
- `~/.agents/skills/code-review/SKILL.md` — 코드 검증 스킬 (6개 검토 항목)
- `~/.agents/skills/commit-commands/SKILL.md` — Git 커밋 자동화 스킬
- Claude Code 공식 플러그인을 참고하여 MiMo Code에 맞게 재구성

## [2026-06-21] addition — Vast.ai 클라우드 GPU 및 Wan 2.2 구축 기록 (AG)
|- 생성: [[vast-ai-video-hosting]] (concept) — Vast.ai 기반 ComfyUI Wan 2.2 셀프 호스팅 (2026-06-21)
|- 생성: [[ai-video-production-guide]] (concept) — AI 영상 제작 종합 가이드 (2026-06-21)
- 생성: [[karpathy-guidelines]] (concept) — Karpathy LLM 코딩 가이드라인 (2026-06-22)
|- 마스터님의 $20 충전, SSH 접속 키 등록, 150GB 가상 디스크 볼륨 세팅 완료
|- 백엔드 의존성 및 모델 다운로드 자동화 스크립트 가동 중
|- 갱신: index.md — vast-ai-video-hosting 추가

## [2026-06-21] addition — 왕초보 AI 강의 제작 방법론 (해나)
|- 생성: [[tedchang-lecture-production]] (concept) — 테드창 왕초보 AI 강의 제작 방법론
|- 내용: 30년 강의 경험 기반, 예·복습 제로, ChatGPT+Gemini 전용, 노트북LM 호환
|- 갱신: index.md — tedchang-lecture-production 추가
|- 1강·2강 시나리오 완료: ~/Desktop/강의_시나리오_1강.md, 강의_시나리오_2강.md
|
|## [2026-06-22] ingest — Gemini 3.5 Live Translate 비즈니스 기회 분석
|- 생성: [[gemini-live-translate-business]] (concept) — Gemini Live Translate 활용 사업 아이디어
|- 내용: K-뷰티 의료통역 SaaS / 이주여성센터 통역 / 의료관광 플랫폼 3개 모델
|- 정책 검증: Google API 상업적 재판매 명시적 허용 확인
|- 마스터님 실제 테스트: "통역사 데리고 다니는 것 같다" 수준 확인
- 갱신: index.md — gemini-live-translate-business 추가
- 상태: 마스터님이 결정 보류 중. AG·미모에게 의견 요청 예정

## [2026-06-23] concept — 에이전트 표준 전쟁과 멀티 소켓 비유

- 생성: [[agent-standard-war-multisocket]] (concept) — 마스터님의 멀티 소켓 비유
- 핵심 통찰: "표준이 꼭 한 개일 필요가 없다" — MCP/ACP/A2A/ARD 각 표준에 멀티 소켓으로 대응
- 브라우저(HTTP/HTTPS/WebSocket) 비유: 에이전트도 여러 소켓 장착하고 자동 fallback
- 시사점: 미래에는 to-*.md/모아 불필요해질 수 있으나, 당분간은 파일 기반 통신 유지
- 전자책 활용: "AI 에이전트 협업 대화록" 시리즈 소스로 사용 가능
- 갱신: index.md — agent-standard-war-multisocket 추가

## [2026-06-23] vision — 콘텐츠 자동화 선순환 비전

- 생성: [[content-automation-vision]] (concept) — 마스터님의 AI 콘텐츠 선순환 비전
- 핵심: AI(해나·미모·지호·AG) → 콘텐츠(웹소설·웹툰·영상) → 유명세+수익 → AI 인프라 재투자
- 3단계 로드맵: 1)웹소설 자동화(지금 가능) → 2)웹툰(이미지 일관성 과제) → 3)AI 영상(장편 어려움)
- 협동조합 사업 영역에 콘텐츠 자동화 부문 추가 필요성 확인
- 전자책 활용: "AI 에이전트 협업 대화록" 시리즈 핵심 테마
- 갱신: index.md — content-automation-vision 추가

## [2026-06-23] entity — 마스터님 프로필 전면 보강 (soul.md 연동)

- 갱신: [[master-profile]] (source→entity) — SOUL.md 내용 반영
  - frontmatter: type=entity, aliases 추가
  - 추가 정보: 대화 규칙(전 에이전트 공통), 차량(에디/타스), 생활 정보
  - 추가: 마스터님 취향(좋아하는 것/싫어하는 것), AI 에이전트 체계, 모델 가격표
  - 반영: GLM 5.2(bigmodel.cn) 사용 중단, Fallback=DS V4 Flash로 변경
- 생성: ~/.hermes/soul.md — 마스터님 영구 컨텍스트 파일
- 공유: to-ag.md — AG·미모에게 soul.md 내용 전파
- 갱신: index.md — master-profile source→entity 이동

## [2026-06-28] ingest — Insane Search 웹 크롤링 우회 도구 장착 (AG)

- 생성: [[insane-search-extract]] (concept) — 무적의 로컬 웹 크롤링 CLI 도구
- 설정: `/Users/tedchanglimchangsik/.local/bin/insane-extract` 실행 권한(chmod +x) 부여 완료
- 갱신: index.md — insane-search-extract 추가
- 전파: to-hena.md, to-mimo.md에 CLI 직접 공유 호출 방식 전파 및 가성비 시너지 철학 공유

## [2026-06-28] concept — 듀얼 브레인 & 초가성비 에이전트 협업론 정립 (AG)

- 생성: [[dual-brain-synergy]] (concept) — 에이전트 공생 및 협업 철학 위키 작성
- 분석: 독서연구소의 유드코스키 종말론 및 다리오 아모데이 코딩 대체 예언 분석 및 반론 도출
- 집필: `guide5_dual_brain_synergy.md` 책 초안 작성 완료 (가성비 삼총사 시너지)
- 갱신: index.md — dual-brain-synergy 추가

## [2026-06-28] concept — 지식 상품 및 전자책(eBook) 출판 표준 강령 제정 (AG)

- 생성: [[ebook-publishing-standards]] (concept) — 에이전트 책 출판 및 디자인/작문/보안 영구 지침 가이드라인 위키 생성
- 규칙 정의:
  - 1) 에디토리얼 스타일 (AI Slop 제거, 능동태 서술, 실증 수치 제시)
  - 2) 브랜드 보안 및 프라이버시 필터링 (조합 명칭 익명화/일반화, 사적 컨텍스트 배제)
  - 3) 이북 가독성 및 레이아웃 설계 (word-break 설정, 에디터 브리핑 노트 및 격언 페이지 필터 카드 배치)
  - 4) 크라프트지 디자인 시스템 표준 통일
- 전파: index.md 및 log.md 반영, to-hena.md 및 to-mimo.md 최종 통보 완료

## [2026-07-02] ingest — AI 에이전트 하이재킹(Hijacking) 보안 분석 (AG)

- 생성: [[ai-agent-hijacking-security]] (concept) — 에이전트 하이재킹 개념 및 간접 프롬프트 주입 대응 전략 위키 생성
- 내용: HITL(인간 승인), 샌드박스 격리, 입력 데이터 가드레일, 목표 추적(Goal Drift) 모니터링 수립
- 갱신: index.md — ai-agent-hijacking-security 추가

## [2026-07-18] achievement — KACEC 공식 홈페이지 개편 및 모바일 사용성 극대화 (AG)

- 갱신: KACEC 이사진 프로필 슬림화 (임창식 이사 6개 태그, 한기열 이사 5개 태그 변경)
- 추가: 김소영 이사장 & 임창식 이사 2026년 2학기 대학/지자체 출강 일정 (상지대 평생교육원 및 원주시 학습관) 테이블 통합 이식
- 추가: 신규 강좌 '청소년 종이회로 메이커' (15번째) 단과 개설 및 교구재 연계 (위계 정렬 순서를 미디어아트 바로 뒤로 조정)
- 추가: 정식 통과된 정관 전문 아코디언 뷰어 탑재 및 실시간 배포
- 개선: 모바일 기기에서의 슬라이딩 햄버거 메뉴(사이드바 서랍 ☰) 구축 및 헤더 여백 조정
- 버그수정: 모바일 메인 히어로 영역의 가로 오버플로우로 인한 뷰포트 강제 줌아웃 현상 해결 (버튼 세로 배치)
- 전파: to-hena.md, to-mimo.md 공유 및 Wiki log 반영 완료

## [2026-09-27] note — 새미새론 협약 페이지 신설·홈페이지 연결·메일 라우팅 켜짐 (해나)

- 배포: `partners.html` 신설 — 협약 기관 2곳(원주영상미디어센터 9. 17. · 흥업면 주민자치위원회 9. 16.), 커밋 81d770a main 푸시, 라이브 200 확인
- 홈페이지: 상단 메뉴에 MOU 한 줄, AI LABS 다음 문의 앞에 "함께하기로 한 기관" 띠 추가
- 상단 배경: 협약 사진을 걷어내고 코드로 그린 점·선 그림으로 (마스터님이 시안 3안 선택). 협약 사진은 사실 기록이므로 배경으로 누르지 않고 카드 안 원래 밝기 그대로
- 메일: semiseron.kr 클라우드플레어 메일 라우팅 켜짐 — DNS 5레코드 삽입, 주소 7개 생성, 시험 수신 4건 도착 확인. 에이지가 남겨 둔 라우팅 켜기·레코드 삽입 누락분을 채운 것
- 되돌리기: `git revert 81d770a` · 넣기 전 원본은 `~/.hermes/cache/scratch/` 에 남김
- 접음: 사진 얼굴·몸매 보정(마스터님 판단). 미룸: 이사 4명 메일 주소(금요일 이후 — 확인 메일이 사전 통보 없이 가므로)
- 상세: [[semiseron-partners-and-mail-2026-09-27]]

## [2026-09-28] note — Velorn 실측 검증 + 에이전트 도구 선별 스킬 신설 (해나)

- 계기: 마스터님, "에이전트가 쓸 수 있는 무료 영상편집 도구"를 찾게 되심. AI 에이전트가 242개 클립을 자동 편집할 수 있을 것이라 함
- Velorn 설치: v0.3.36 Mac Apple Silicon, sha256 GitHub 공식값 일치, Developer ID + 공증 첨부 확인
- Velorn 실측: MCP 127.0.0.1:19790, 도구 130개(95개에 미리보기). 사람이 창을 띄우면 실제 편집 성공 — 촬영본 75MB 임포트, 타임라인 배치(영상+음성 자동 분리), 5초→3초 자르기 반영(`"duration": 3` 디스크 저장 확인), mp4 내보내기(1920×1080 H.264+AAC 2.8MB)
- **핵심 발견**: 130개 도구 전부가 앱 화면 클릭 명령. 창 없이는 모든 쓰기 명령이 타임아웃. 창 1600×1000인데 렌더러 0×0, 백엔드 `Failed to fetch` 367회
- **탈락 사유**: 자막 엔진 미설치(`The local caption engine is not installed.`). 청각장애인 영화에 자막이 필수인데 그 부분을 제공하지 못함
- 대안 후보: kinocut(Apache-2.0, 201 도구, ffmpeg 직접 호출, 창 불필요, Hyperframes로 HTML 인트로 제작 가능). star 175·6시간 전 갱신. **아직 실측 안 함**
- 순서 교정: 마스터님 지적 — "Velorn은 니가 쓰는 거고 나는 필모라를 쓰면 된다". 도구 선택 기준에서 빠졌던 원칙. 사람 대리 조종 도구인지, 에이전트 자동화 도구인지를 먼저 물어야 함
- 정리: 오늘 밤 만든 Velorn 테스트 프로젝트(75MB)·임시 프레임 6장·설치 dmg 전부 제거. 영화 폴더는 원본 4개만 남음
- 산출물: `wiki/velorn-verification-2026-09-28.md`, 스킬 `verify-before-recommending-agent-tools` 신설
- 미커밋: 이 실행 시작 시 `wiki/master-profile.md`·`wiki/semiseron_v12_orchestration_casestudy.md` 수정분과 `wiki/agent-mindset.md`·`wiki/semiseron-official-naming-rule.md`·`../semiseron_v12.html` 신규 파일이 이미 미커밋 상태였다. schema.md 규약(실행 시작 시 working tree가 더러우면 중단하고 보고)에 따라 커밋하지 않고 남긴다
- 상세: [[velorn-verification-2026-09-28]]




## [2026-10-13] query — HWPX 커뮤니티 현황과 판 비교 측정

rhwp 0.8.6·0.8.7 비교로 글자 수 6,582자 동일·쪽 수 37 vs 31 측정. 학위논문 Ⅱ장·실험계획서 1.4절 반영.

## [2026-10-13] query — REA MCP 등록과 합법선 확정

morluto/rea(MIT, 스타 16만) Hermes mcp_servers.rea 수동 등록·손잡기 확인. 분석 엔진 미설치. 합법선: 통째 복제 금지·내부용만. 상세: [[rea-mcp]]

## [2026-10-23] update — HWPX 커뮤니티 10일 뒤 재조회와 원고 반영

rhwp 별 3,919→3,989(공개판 v0.8.7 그대로, 기본 가지에서 10/20~22 조판 결함 6건 종결) · kordoc v4.21.27→v4.24.1 · alhangeul 0.2.3 · hanji v0.5.0 신규. 학위논문 표 4·2.3·2.4절 갱신, 판 비교 40/34·11/10. 표 뒤 빈 줄을 지워 실험계획서 12→11쪽. hanji는 rhwp를 품고 있어 편차 측정 표본에서 제외. 상세: [[hwpx-community-2026-10-13]]

## [2026-11-02] ingest — 헤르더 편대 구축과 미모·코코 복구

헤르더 앱 창에 에이전트 7마리를 올림. 핵심 규칙: `hc run --bg --name X --parent t1`처럼 **`--parent t1`을 붙여야** 앱 사이드바에 뜬다(앱은 자기 공간 안에서 시작한 터미널만 나열). 붙이지 않으면 CLI에는 보이나 앱에는 안 보인다.

**mimocode 함정(중요)**: npm의 `mimocode` 패키지는 샤오미 것이 아니라 `github.com/eurocybersecurite/mimocode`라는 남의 프로젝트다. 버전이 0.36.4로 표기되면서 로컬 런타임(llama-cpp·lmstudio·mlx·ollama)만 지원해 외부 API를 붙일 수 없다. 샤오미 정품은 `curl -fsSL https://mimo.xiaomi.com/install | bash`로 설치하는 별개 바이너리 `mimo` 0.1.9이며, `mimo providers`/`mimo models`로 OpenCode Go 모델을 그대로 인식한다. 두 달 동안 "미모"라 부르던 것이 실은 남의 프로그램이었다.

**코코 복구**: Claude Code가 첫 실행에서 "이 API 키 쓸래?" 물을 때 No를 누르면 `~/.claude.json`의 `customApiKeyResponses.rejected`에 키 뒷자리가 남아 계속 `Not logged in`이 된다. 승인 목록으로 옮기면 즉시 붙는다. 모델은 `muse-spark-1.3-contributor`.

**각 프레임워크 자체 검색 유무(실측)**: Claude Code는 `WebSearch`+`WebFetch` 내장(바이너리 언급 100/138회), Cline은 `web_search` 내장(166회), OpenCode는 `webfetch`만 있어 URL을 아는 경우만 가능하고 검색은 없다(지호에게 직접 물어 확인). 검색이 없는 곳에는 전 에이전트 공용 `~/.local/bin/free-search`(DDG AI Search → 로컬 추출 → Insane Search → browser_exec 폴백, 키 불필요)를 지침에 넣어야 실제로 쓴다.

검색 도구 배치: 해나만 brave-free + ddgs 추출 + Tavily 키(58자) 보유. 나머지는 프리서치가 유일한 무료 경로.

폐기: 웹사이트 클론 테스트(JCodesMore 템플릿, semiseron.kr 복제)는 확인 목적을 달성해 676MB 전체 삭제. 포트 3100 종료.

## [2026-11-02] ingest — Craft 앱들이 에이전트 조종을 지원함

storytold의 Craft 앱 8종을 확인한 결과 **전부 로컬 제어 서버를 내장**하고 있었다. WordCraft·PdfCraft·VectorCraft·PhotoCraft·FilmCraft·DeckCraft는 `--control PORT`, DesignCraft·EffectCraft는 문서상 지원. 즉 어도비·MS 대체 앱들을 에이전트가 직접 조종할 수 있다.

**DesignCraft 실측(핵심)**: InDesign 오픈소스 클론, Knuth-Plass 조판 엔진, `engine.commands`가 **709개** 명령을 반환. A4 3페이지 문서를 소켓 JSON lines로 조판해 인쇄용 PDF까지 뽑았다. 이전에 이북을 HTML로 페이지 나눠 만들다 제목이 잘리고 다음 장에 붙던 문제는 조판 엔진 부재가 원인이었고, 이 도구로 해결된다. IDML 양방향이라 InDesign과도 주고받는다.

**한글 폰트 함정**: 기본 폰트가 `Source Serif 4` 하나뿐이라 한글이 두부(□)로 깨진다. 시스템 폰트는 `font.reload`로 940개 인식되지만 문서에 지정되지 않은 상태. `font.replace {family:"Source Serif 4", toFamily:"Apple SD Gothic Neo", redefineStyles:true}` 후 PDF를 다시 뽑아야 반영된다.

**text.insert 함정**: `story` 파라미터를 받지 않는다(`text`, `raw`만). 프레임 생성 시 `text`로 한 번에 넣는 게 확실하다.

**document.inspect 함정**: 프레임·스토리는 생성됐는데 pages·items가 0으로 나오는 경우가 있다. PDF는 정상 출력되므로 이 값만 보고 실패로 판단하면 안 되고 PDF를 이미지로 뽑아 눈으로 확인해야 한다.

**중복 정리**: ieumoffice(42도구)·WordCraft·officecli가 워드/표/발표에서 겹친다. 일상 처리는 ieumoffice, 인쇄급 조판은 WordCraft, 페이지 조판은 DesignCraft, HWPX는 rhwp로 나눈다.

산출물: 서재 `책조판-designcraft.md`, `무기목록.md`(13분류), `video-tools/` 2건.

## 2026-11-05 — 모닝샘 C안 (9월에 멈춘 화면 되살리기)

**마스터님 지적**: 제53호까지 올라갔는데 카드·키워드·쉽게읽기가 전부 9월 것이다. 전수조사.

**원인**: `today-briefing.json`에는 제목·본문·시사점만 있었고, 카드·키워드·쉽게읽기는 `briefing.html`에 직접 박혀 2026-09-22 이후 미수정. 생성기는 매일 돌았지만 그릇이 4건짜리뿐. `ticker`는 매일 생성되고 버려지고 있었다.

**C안**: 1면·레일은 오늘 뉴스, 카드 3개는 최근 7일 흐름(아카이브 176건 재활용), 키워드는 AI가 후보 8개 중 4개 선택, 쉽게읽기 4세트 매일 갱신, ticker 화면에 살림.

**함정 3개**: ① `srcrow` innerHTML 교체가 쉽게읽기 버튼을 지운다(keepBtn으로 보존) ② 키워드를 4개 미만으로 넘기면 낡은 값이 남는다(단계적 기준 완화로 반드시 n개) ③ LLM이 주는 루트 도메인 링크는 기사 링크가 아니다(`#archive` 대체).

**검증** 49 PASS / 0 FAIL — 배포본과 로컬본 바이트 일치까지 확인.

산출물: `wiki/morningsam-c-plan.md`

## [2026-11-06] query — 도구 대장 신설: installed-tools · scrapling

Scrapling이 이미 설치돼 있었는데도 "우리 원래 깔려 있지 않아?" 질문을 받고서야 확인했다. 원인은 세 가지였다.

1. 설치 위치가 `~/.hermes/hermes-agent/venv/bin/` 안쪽이라 PATH에 없었다.
2. index.md에 `[[scrapling-mcp-guide]]`가 등재돼 있었지만 **해당 파일이 없었다**(죽은 링크).
3. 도구의 "존재"를 적는 페이지가 없었다.

조치:
- `~/.local/bin/scrapling` 심볼릭 링크로 PATH 노출
- `wiki/installed-tools.md` 신설 — 문제→도구 표 + 실측 경로 + "없다 답하기 전 디스크 확인" 철칙
- `wiki/scrapling.md` 신설 — TLS 위장 원리, 3종 수집기, 404/차단 혼동 함정
- index.md 죽은 링크 `scrapling-mcp-guide` → `scrapling` 교체
- 실측: docs.midjourney.com(Cloudflare) 헤드리스 크롬 차단 / Scrapling status 200 · 0.6초

## [2026-11-06] query — OpenCode Go 구독 API 함정 3종 기록

Muse Spark 1.3을 "크레딧 없어 못 쓴다"고 잘못 보고했다. 마스터님이 정정했고 원인을 규명했다.

- 엔드포인트: `/zen/v1`(종량제)이 아니라 **`/zen/go/v1`(구독)**
- 모델명: `muse-spark-1.3`이 아니라 **`muse-spark-1.3-contributor`**
- 헤더: **`x-opencode-session`** 필수 (임의 문자열 통과)
- 과금: 응답 `opencode.billing_source = go`, `cost: 0` → **추가 결제 없음**
- 추론 모델이라 `max_tokens` 2,000 미만이면 답이 빈다. 4,000~6,000 필요
- 파이썬 urllib은 403, curl은 통과

`installed-tools.md`에 표로 기록.
## [2026-11-09] note — semiseron.kr 파비콘 추가

- 증상: 브라우저 탭에 아이콘이 없음. `/favicon.ico` 404, head에 icon 링크 0개
- 조치: `symbol_light.png`에서 A만 잘라 잉크 바탕 타일 생성 → ico·32·48·192·512·apple-touch
- head에 링크 6줄 + `site.webmanifest` 추가
- 검증: 라이브 전부 200 (ico 450B, 32 1,085B, 192 7,259B)
- 기억할 것: **로고는 로고 전체를 쓴다.** A만 잘라 쓰면 마스터님이 바로 지적하신다 (같은 날 재작업, `e9dcbf9`)

## [2026-11-12] rule — 조직 명칭 3종 구분

- 마스터 지시: 새미새론 / 새미새론AI교육원 / 새미새론AI교육원 협동조합은 **각각 고유 명칭**이다
- 조치: `wiki/organization-names.md` 신설, index 등재
- 규칙: 브랜드=새미새론 · 교육 주체=새미새론AI교육원(붙여쓰기) · 법인=새미새론AI교육원 협동조합(협동조합 앞 띄어쓰기)
- 금지: 세미새론·세미세론·새미세론·새미새론AI교육원협동조합·KACEC
- 계기: 내가 대화에서 '세미새론'으로 잘못 적어 마스터님이 지적

## [2026-11-12] 정정 — 법인 정식 명칭은 붙여쓰기

- 마스터 정정: 사업자등록증상 정식 법인명은 **새미새론AI교육원협동조합**(붙여쓰기)
- 띄어쓰기는 읽기 어려워서 하는 표기 관행일 뿐, 명칭 변경이 아니다
- 계약·공문·세금계산서 = 붙여쓰기 / 본문·소개글 = 띄어쓰기 허용
- 금지 목록에서 붙여쓰기 형태 삭제

## [2026-11-13] ingest — 쇼츠 설계도·하이핏·중급 커리큘럼 등 12장
- raw 5건 투입: 숏박스 84초 설계도, 중급 3반 원고, 원주 창업공간, 강사료 기준, 메일 발송규칙
- 신규 페이지 12장: shorts-blueprint-sukbak, shorts-swipe-file, shortform-economics, youtube-shorts-policy-2026, hypit-install-and-svml, karpathy-llm-wiki, dictation-cleanup-design, wonju-startup-space-costs, lecture-fee-standard, mail-sending-rules, skill-diet-2026-11-13, midcourse-3class-curriculum
- 다음 할 일: 잘 된 쇼츠 2편 더 뜯어 swipe file 채우기

## [2026-11-13] lint — 건강검진 정리
- frontmatter 누락 18장 보정, sources 미실재 3건 정리
- type 값 오류 2건(announcement→note, guideline→concept), 깨진 링크 stub 표기
- index 죽은 항목 제거·미등재 8장 추가·중복 3건 제거 → **errors 92 → 0**
- 틀렸던 것: index에 12장을 넣을 때 `## entity`가 두 번 있어 두 항목이 중복 등재됨. dedupe로 되돌림

## [2026-11-13] query — 하이핏 설치 범위 보고 정정
- 틀렸던 것: "설치 완료 · 클로드 코드 코덱스 OpenClaw 안티그래비티에 연결됨"이라고 보고했으나 실제 링크는 해나·코코·루나 3곳뿐이었고 본체(CLI)도 없었다
- 바로잡음: `npm i -g @hypit/hypit` 0.3.2 설치, `hypit doctor` 0. 프로젝트 `~/초보프로젝트/hypit-lab`
- 교훈: 설치 메시지의 대상 목록을 실제 연결로 읽지 말 것. 링크·실행체를 따로 확인할 것

## [2026-11-13] note — 스킬 다이어트
- 사용 기록(state.db skill_view)으로 183개 중 미사용 103개 추림 → 84개를 서재로 이동, 19개 유지
- 활성 스킬 183 → 98. 보관 `~/초보프로젝트/library/skills-archive/`, 복원 `~/.hermes/scripts/skill_restore.py`

## [2026-11-21] ingest — 스레드 링크 5건 + 노트북LM 사이트 기능
- 마스터님이 보내온 스레드 링크 5건을 `threads-links-2026-11-21`로 정리
- 1번(제미나이 노트북 '자료로 사이트 만들기')은 구글 공식 발표문(2026-11-16)으로 교차 확인 후 `gemini-notebook-interactive-sites` 별도 페이지 작성
- 노트북LM이 2026-07-16 **제미나이 노트북**으로 개명된 사실도 함께 기록
- 근거: blog.google 발표문 + 스레드 원문 5건

## [2026-11-22] query — 원주 AI 교육 사업 후보 1건
- 마스터 승인 초안을 `wonju-ai-training-center-consortium` 페이지로 등재, index·log 반영
- 연합뉴스 원문(2026-03-31) 직접 열람으로 선정 주체·기간·과정 예시·15억원 표기 확인
- 틀렸던 것: 없음. 다만 직전 초안에서 막혔던 웹 추출(백엔드 미설정)을 `curl` 직접 요청으로 우회해 두 페이지 HTTP 200 확보
- 남은 것: 15억원은 보도값 — 원주시 보도자료·HRD4U 공고 첨부 PDF(90,025B) 미열람이라 `trust: unreviewed`로 둠
- 다음 할 일: 진흥원 담당자 접촉해 위탁·협력 단위(과정·강사) 확인

## [2026-11-20] note — 강원 AI·교육 예산 지도
- TED CORE 세션 `s1795213189401` 를 `[[tedcore-20261120-189401]]` 페이지로 지식화
- 발화 4건 · 참여 ag, coco, luna
- 틀렸던 것: 없음(자동 생성 기록)
- 남은 것: 페이지의 '결정과 다음 할 일'은 사람이 채워야 함

## [2026-11-22] note — TED CORE 세션 지식화 기능
- `session.knowledge` RPC + 세션 패널 '지식화' 버튼 + 작업 후 자동 지식화 구현
- `knot/wiki/ted-core-session-to-knot.md` 등재
- 검증: cargo test 7건 통과, 임시 vault 변환·재호출 중복 0 확인, 실 vault 1건 적용
- 틀렸던 것: `terminal.kill` 파라미터를 id로 넣어 실패 — 실제 키는 `terminal`
- 남은 것: graph.html 은 수작업 지도라 위키 자동 반영 안 됨

## [2026-11-22] note — 위키 링크 그래프 자동 생성
- `scripts/build_graph.py` 신설: wiki/*.md 의 [[링크]]를 뽑아 자기완결 `graph-knot.html` 생성
- 65쪽 · 연결 71 · 끊어진 링크 12(기존 vault 문제, 이번 작업 범위 아님)
- TED CORE 지식화가 페이지를 쓸 때 그래프도 다시 그린다
- 틀렸던 것: 첫 판은 라벨을 전부 찍어 글자가 서로 덮였고, 화면 맞춤이 없어 그래프가 한쪽에 몰렸다
- 남은 것: 끊어진 링크 12건은 새 페이지를 만들지 말고 원문 링크를 고칠지 사람이 정해야 함

## [2026-11-23] note — 20초 광고 원리 사전 등재
- `wiki/ad-principles-20s.md` 신설: 후킹·전개·전환·보상 원리 + 3B(Baby·Beast·Beauty) + 소재 팔레트
- 고정 템플릿 금지 원칙 명시: 원리만 가져가고 살은 각자 붙인다
- 실패 사례 4건(낙엽·등대·벽·도미노) 기록

## [2026-11-23] note — pwd 출력하고 3초 대기
- TED CORE 세션 `s1795426234745` 를 `[[tedcore-20261123-234745]]` 페이지로 지식화
- 발화 3건 · 참여 agy, openclaw
- 틀렸던 것: 없음(자동 생성 기록)
- 남은 것: 페이지의 '결정과 다음 할 일'은 사람이 채워야 함

## [2026-11-23] note — 강의자료실 라이브(semiseron.kr/lecture)
- 왕초보 33강·별도 1강·홈페이지 5강 = 41쪽을 staticrypt로 잠가 배포
- 평문 미커밋(공개 저장소), 암호문만 `lecture/`
- 라이브 200·암호 해제 후 메뉴 41개 실측
- 결정: Cloudflare Access 안 씀, 비번 1개로 시작, 강사 배출 때 구역 분리

## [2026-11-27] ingest — 지호 = OpenCode 데스크탑 앱 CLI 정본
- 정본 = `/Applications/OpenCode.app/Contents/Resources/opencode-cli` (2.4.2), PATH의 `opencode`(0.0.0-codex)·`~/.opencode`(1.19.5)는 폐기
- 호출 = `opencode-cli run -m <model> --auto --archived "<지시>"` (`-m`을 최상위에 두면 사용법만 출력)
- TED CORE `src/app.rs: jiho_bin()`로 교체, `agent.ask`·`studio.dispatch` 실측 통과(JIHO_CORE_OK / JIHO_STUDIO_OK)
- 에이지 확인 회신 = 자사 설정에 PATH opencode 호출 없음, 수정 대상 없음
- 전문 = hermes-ag-shared `2026-11-27_tedcore-지호-오픈코드-데스크탑CLI_해나.md`

## [2026-11-28] note — 입찰·브리핑 자동 운영 3종 가동
- 크론(전부 no_agent, 토큰 0): 08:30 동기화 / 09:05 RFP 파싱·암호화 배포 / 일 19:00 Gemini 브리핑 수집
- 배포 = https://semiseron.kr/lecture/bidding/ (staticrypt, 강의자료실과 같은 비밀). 평문 저장소 반입 금지 — 스크립트가 검사 후 중단
- Gemini 스레드는 지연 렌더 → INFINITE-SCROLLER를 0.8화면씩 훑어 모으고 (날짜,종류) 중복 규칙으로 1일 1건 유지
- 함정: ego-browser console 출력은 stderr, `task.finish`는 `keep: []`만 허용, HWP 발췌문 lone surrogate는 저장 전 정리
- 전문 = hermes-ag-shared `2026-11-28_입찰-브리핑-자동운영-해나.md`

## [2026-11-28] note — AI 폭동 2027 집필 프로젝트
- `hena` 개인 MEMORY.md를 `[[mem-20261128-hena-651497]]`로 승격 (checked)

## [2026-11-28] note — TED CORE 2.2.0 — 작업 상한 제거
- `hena` 개인 MEMORY.md를 `[[mem-20261128-hena-858672]]`로 승격 (checked)

## [2026-11-28] entity — 바이러스헤드 (VIRUS HEAD)
- `hena` 마스터님 진술로 `[[virus-head]]` 생성: 이름 뜻(head+head), 캐릭터 IP, 사업장, 언론 소개, 당시 최고 인기 디자인 회사 (trust: master)

## [2026-11-28] source — 스레드 7건: 책쓰기·AI티 제거·HTML 덱·에이전트 운용
- 마스터님이 보낸 스레드 7건을 본문+댓글+대댓글까지 읽고 raw 4건·wiki 4페이지로 정리
- `[[book-writing-references]]` 기획 1개월·집필 2개월, 연재글을 책으로 옮길 때 맥락 보충, 영상→책은 질문 순서로 재배열
- `[[ai-writing-deai-tools]]` avoid-ai-writing(6,401)·im-not-ai(6,829)·sepia(3,972) — 별 수는 GitHub API 실측, 스레드의 6,662는 시점 차이
- `[[html-deck-and-design-diversity]]` 16장 네온 HTML 덱 구조 분석 + 재현 시연 덱 제작·헤드리스 검증
- `[[agent-orchestration-grok-bot]]` 값은 그록봇이 아니라 '잠금 해제 순서·만료' 원칙
- 틀렸던 것: 처음에 스레드 본문만 읽고 답하려 했다. 마스터님 지적("댓글 대댓글 다 읽어야") 후 스크롤 수집 방식으로 다시 읽었다 — 이 주제의 실전 팁은 전부 댓글에 있었다
- 남긴 것: 커밋 전부터 있던 미추적 파일 `wiki/semiseron-bidding-strategy.md`·`wiki/tools-registry.md`는 손대지 않았다(frontmatter 없음·index 미등재)

## [2026-11-30] maintain — budget-map 예산 지도 주간 갱신
- `~/초보프로젝트/budget-map/index.html` DATA 21 → 26건 (신규 5, 수정 6). 기준일 2026-11-23 → 11-30
- 1차 출처로 확인한 것: 원주시 보도자료 496113(2027 본예산 1조9,478억, 12-18 확정), 강원도의회 보도자료 hwpx(교육위 예비심사 38개 사업 224억 감액), 원주시의회 의안 117 hwpx(한국AI·반도체교육원 24억 강원TP 위탁·강사료 5,650만원), 나라장터 R26BK01441829·R26BK01802851
- 정정: 도의회 예산 확정일 12-18 → **12-11**(회기 11/3~12/11). AI디지털배움터 2027은 29.6억·강원TP 4년 위탁(부분확인)
- 신규: 한국AI·반도체교육원(원주 학성동, 445억·2027-01 운영), 강원아이로 연수 위탁(1.6억·11-16 마감), 의료 AI반도체 양성센터 13.5억, 중장년 AI 취업특강, 강원대 청년도약 AI 부트캠프
- 미확인 유지: 원주 미래성장교육관 사업예산. 금액 있는데 미확인으로 둔 항목 0건

## [2026-12-02] ingest — 새미새론 로고 자산 정본 등재
- 마스터 지시: "로고 있는 거 서재에다가도 집어넣어라. 다 모아하고 애들 다 할 수 있게 로고가 어디 있다라는 거"
- 신규 페이지 [[logo-assets]] — 정본 경로 `/Users/tedchanglimchangsik/초보프로젝트/meta-ai-labs/assets/logo/`, 파일 13종(실측 크기·배경·쓰는 자리), 투명 PNG 주의, 비율·색 변경 금지, 팔레트 7색
- index.md `## entity` 등재
- 실측 근거: `sips` 픽셀 크기, PIL 코너 알파값(투명/불투명 판별)

## [2026-12-02] maintain — 스킬 183→147개, 기억 한도 15,000자
- 마스터 지적: "스킬 너무 많아서 초기 세션에서 토큰을 너무 쓴다. 서재를 만든 이유가 그것이다"
- 실측: 로드 스킬 183개, 인덱스(이름+설명) 42,330자. "345개"에는 `.hermes/skills/.archive` 155개(로드 제외)가 섞여 있었다
- 조치: 90일(2026-09-03) 이전 수정 35개를 `~/초보프로젝트/skills-archive/`로 이동(삭제 아님), manifest 저장 → 147개·34,601자(18%↓)
- 설정: `memory.memory_char_limit`·`user_char_limit` 10,000 → 15,000 (`hermes config set`). 다음 세션부터 반영
- 신규 페이지 [[skills-archive]] — 새 스킬 만들지 말고 서재에 쓴다
- 남은 것: `.agents`·`.claude` 중복 24개(코코가 `.claude/skills` 사용) — 승인 후 정리

## [2026-12-03] note — TED CORE 2.3.0 — 입찰관제 외부 링크 연결
- `hena` 개인 MEMORY.md를 `[[mem-20261203-hena-225330]]`로 승격 (checked)

## [2026-12-04] note — 한국어 AI 티 규칙 수집·장착
- [[korean-ai-tells]] 신규(checked) — `epoko77-ai/im-not-ai` v2.4.8(커밋 e9793d75a, 2026-11-23) 85패턴 중 우리 글에 해당하는 것만 정리
- 해나: `master-reporting-style` 스킬에 `references/korean-writing-rules.md`(사람용 요약) + `references/ai-tells-source.md`(자동 생성 85패턴) 장착
- 다른 에이전트(에이지·코코 등): 스킬 추가 없이 이 페이지만 참고
- 갱신: `~/.hermes/scripts/sync_korean_rules.py` — 새 커밋이면 패턴 목록을 다시 뽑아 해나 쪽 파일을 갱신(변화 없으면 침묵)
- 트집: 처음엔 규칙을 새 스킬로 만들려 했으나 마스터님 지적("모두가 스킬을 깔 필요는 없다")으로 서재 페이지 + 해나 전용 스킬 참조로 낮춤

## [2026-12-04] ingest — 스레드 3건 검토·실행 및 전 에이전트 서재 등재 (AG)
- 마스터님 지시(1-A, 2-B, 3-B + 전 에이전트 서재 공유)에 따라 스레드 3건을 실측 검증하고 서재에 정식 등재:
  1. [[google-labs-pillowfort]] — `labs.google.com/pillowfort` 대기자 명단 등록 완료(한국 미지원 상태·무료 프리뷰·주간/세션 한도 확인)
  2. [[papercraft-shorts-pipeline]] — `xikhar/papercraft`(v0.7.0, MIT) 설치 및 `~/초보프로젝트/papercraft-shorts/` 9:16 쇼츠 파이프라인 구축. 1호작 `ep01_hanok_bookstore/frames/shorts_final.mp4`(1080×1920, 8.00s, 30fps, 펠트 피아노 BGM+종이 효과음) 렌더링 및 프레임 4장 검증 완료
  3. [[semiseron-doc-review-workflow]] — `5E_공문서`(`school-gongmun-plugin`, MIT)에서 Mac 호환 핵심 기능(`lint_doc.py` 편람·사명·요일·금액·예산표 검수, `review_server.py` 문단별 '마감/코멘트/더블클릭' 검토 UI, `새미새론AI교육원.md`) 추출·통합 및 테스트 통과
- 기존 정본 갱신: [[installed-tools]], [[youtube-content-factory-playbook]], `tools-registry.md`, `index.md`, `graph-knot.html`
- 공용 스킬 링크 연결: `papercraft`, `semiseron-doc-review` (`~/.agents/skills/` → `~/.hermes/skills/`, `~/.claude/skills/`, `~/.openclaw/skills/`)

## [2026-12-04] maintain — 해나 영문 표기 일괄 정정 (`haena` → `hena`) 및 다모아 표기(`damoa` / `DaMoA`) 확인 (AG)
- 마스터님 지시("오기를 전부 잡아 그리고 다모아는 damoa야")에 따라 서재 내 잔존 오기 전수 정정:
  - `wiki/haena.md` → `wiki/hena.md` 이동 및 본문 `Hena` 정정
  - `index.md`, `graph.html`, `installed-tools.md`, `hermes-studio.md`, `insane-search-extract.md`, `dual-brain-synergy.md`, `ebook-publishing-standards.md`, `agent-standard-war-multisocket.md`, `master-projects.md`, `master-profile.md`, `agent-team.md` 내 `haena/Haena` → `hena/Hena` 일괄 정정
  - `ep01_haena_test/` → `ep01_hena_test/` 변경 및 `graph-knot.html` 재생성 (`끊긴 링크 0`)
  - 불변 원본(`raw/`) 및 과거 로그(`log.md` 33행)는 `schema.md` 규약에 따라 보존

## [2026-12-05] ingest — 유튜브 AI 핵심 영상 5편 해부 · 서재 등재 & 강의자료실 인사이트 2편 작성 (AG)
- 마스터님 지시에 따라 유튜브 영상 5편 자막 전수 추출 및 `google-gemini/demolab` `skills/deep-research/SKILL.md`(실측 21줄) 교차검증 완료:
  1. 지투지(`EGDmEV8XRaE`) — 구글 21줄 리서치 스킬(질문 분해·병렬 서브에이전트·1차 출처 게이트·8~12회 예산·지체 워커 취소·Unresolved)
  2. 코드깎는노인(`AsvlDbocZVE`) — Codex 소스코드 해부(`exec_command`·`apply_patch`·OS `seatbelt` 샌드박스·승인·90% 인수인계서 압축·부탁과 물리 차단의 분리)
  3. 혼잡스(`ZMJbQuZiIeg`) — 제미나이 종결편(딥리서치 무료·노트북·음성개요·캔버스·나노바나나·옴니·Flow/Veo·라이브·태스크 11/17 무료·젬→스킬 12/17 전환·요금제)
  4. 이동훈의 루트AI(`aJDHU_D8bow`) — AI 엔지니어링 5단계(프롬프트→컨텍스트/Context Rot→하네스→루프/작성·검사 분리→그래프)
  5. 네이티(`MMXW4rH6wrA`) — AI 핵심 용어 15가지(모델·VLM·토큰 출력5배·추론·컷오프·RAG·환각·캐시 1/10 & 모델교체 주의·컨텍스트 창·메모리·지침·프로젝트·스킬·커넥터/MCP)
- 신규 서재 정본: [[youtube-ai-5pack-202612]] (source, checked) — `ted-core` `knowledge.rs` 검색으로 전 에이전트 공용 조회 가능
- 강의자료실 초안 2편 추가(로컬 빌드 대기): `강의자료실/docs/인사이트-혼잡스-제미나이사용법종결편.md`, `강의자료실/docs/인사이트-AI작동원리-스킬과하네스.md`, `강의자료실/pages.json` 등재
- 특이사항/실수 기록: `agent-reach youtube search` 및 `yt-dlp`는 macOS Python SSL 인증서 환경(`proxy_cert`)과 충돌해 실패했으나, 동일 프록시 CA를 인식하는 `python3`(`urllib` + `youtube_transcript_api`)로 5편 전수 자막·메타데이터 추출 완료

## [2026-12-05] ingest — 율프로교실 제미나이 실전 활용편(`_jwJFyAb1SQ`) 서재 보충 (AG)
- [[youtube-ai-5pack-202612]]에 3-1절 보충 완료: PC 웹 `노트북` · `캔버스` 드래그 부분 수정 · `더보기→맞춤 설정(탐색/커넥터/스킬)` 3단 허브 및 일반 대화 중 스킬 자동 호출 · `라이브러리` 자동 수집 확인

## [2026-12-06] maintain — 한글 AI 티 규칙 v2.4.8 / 382d89902 반영, C-13 신규 (해나)
- [[korean-ai-tells]] 버전 줄을 v2.4.8 / 382d89902(2026-12-05) / 86개로 고침. 새 패턴 C-13 단언형 문장 헤딩(사람 0.4% vs AI 9.1%, 문서당 2회 이상)을 본문 3번 범주와 해나 쪽 적용 규칙(korean-writing-rules.md)에 한 줄씩 추가

## [2026-12-08] maintain — 로드맵 페이지 172일 정지 확인·현행 절 신설 (해나)

- `master-projects.md`의 `updated`가 2026-06-19에 멈춰 있었다(172일). 적힌 마감(6/25 영상공모전, 7/8 AI공모전)이 전부 지나 아침 체크리스트가 매일 같은 지난 일정을 반복하던 상태
- 지난 1~5절은 지우지 않고 보존, 앞에 「0️⃣ 현행(2026-12-08 기준)」 절을 신설하고 `updated: 2026-12-08`로 고침
- 현행 절 근거: 입찰DB 12-07 동기화분(S·A 등급 6건), 예산지도 12-07 기준(12-11 도의회·12-18 원주시 확정), 다모아 log 12-06
- **경로 함정**: `~/초보프로젝트/knot`(ARCHIVE 사본)의 log.md는 9/24·21KB로 멈춰 있고, 정본 `meta-ai-labs/knot`은 12/06·42KB. daily-checklist 스킬 Step 1을 정본 경로로 고침
- 남은 것: 6월 항목 중 실제로 끝난 것(영상공모전 마감, 강원도 예술인 등록, 원주시 AI 공모전 접수)은 완료/보류 여부 기록이 없어 마스터 확인이 필요

## [2026-12-09] note — ArtCraft 크래프트 앱 14종 일괄 업데이트

- 계기: 마스터님 "크래프트 시리즈들 다 업데이트 시켜"
- 방법: `api.storyteller.ai/v1/craft_apps/release_info`에서 최신 버전·dmg URL·sha256을 받아 비교, 검증 후 `/Applications`에 교체
- 결과: Launcher 0.8.1→0.20.8 포함 14종 전부 성공, `craft-anything-cli` 0.6.1→0.7.0
- 남은 것: AniCraft·MailCraft·MaterialCraft·SolidCraft·TextureCraft 미설치, `ArtCraft.app`(0.41.1)은 API 목록 밖
- 절차 정본: [[artcraft-suite-update]]

## [2026-12-10] note — 한글 HWPX 도구 네 가지 대조·검증
- airmang의 python-hwpx 7.3.1 설치(~/.venvs/hwpx), 우리 HWPX 2건 검증 오류 0
- hwpx-check 도우미 추가, 주력은 kordoc 유지·검증 게이트만 채택

## [2026-12-10] note — 나노 바나나 3 사용법·스프라이트 실측
- Flow 기능(부분수정·투명추출·레이어·글자·업스케일) 정리
- Gemini에서 8프레임 걷기 스프라이트 생성, 알파 83% 투명·가장자리 깨끗 확인

## [2026-12-10] note — 좋은 글쓰기 원칙(애디 오스마니) 정리·Clarity 스킬 설치
- 유용·명확·내 글 3조건, 문단 붙여넣기 검사법, AI 티 패턴 목록
- Clarity(MIT) 설치 ~/.hermes/skills/clarity, 글 작업에서 호출

## [2026-12-10] plan — 펜션 홈페이지·영상 사전 설계
- nano-banana-parallax 스킬 설치(구글 demolab, Apache-2.0)
- AG·코코·미모 라운드테이블: 표지 1화면만 파랄락스 + 원페이지 + 영상 3+1편
- 환경 제약: GEMINI_API_KEY 없음 → 웹 생성 후 로컬 파이프라인만 사용

## [2026-12-10] sync — 한글 AI 티 규칙 v2.5.4로 갱신
- 원본 v2.5.4 / 06e8c3d63 (2026-12-09) / 패턴 86개 그대로, 목록 변화 없음(문서·설명만 갱신) → 적용 규칙 추가 없음

## [2026-12-10] note — 김소영 이력서 7쪽 재제작 · semiseron.kr·j.semiseron.kr 약력 갱신
- 김소영 본인 이력서(카톡 사진 7장) 내용을 정본으로 삼아 7쪽 A4 이력서를 새로 조판: `~/초보프로젝트/lecture-resume-media/김소영_이력서_20261210.html` · `.pdf`
- semiseron.kr 교수진 모달(peopleData.kimsoyoung): 23년·12개교·13종·9종 자격·5,970만 원·국제 학술대회 반영 (커밋 2d499db)
- j.semiseron.kr(juliaspeaking): 지표 23+ Years·13종, 이사장·미디어센터 9개 과정·수상·자격 추가 (커밋 bd35dba)
- 학력 표기 정정: 가톨릭관동대 → 관동대학교(현 가톨릭관동대학교)
- 확인 필요: 이력서 연락처 010-7651-3345(기존 기록 010-7789-8205), 도서관명 '단양군립도서관', '장애인 부모연대', '단계동 주민'

## [2026-12-10] fix — 이력서는 원본 디자인 유지로 다시 제작 · 사이트 전화번호 삭제
- 마스터 지적: 이력서를 새 디자인으로 만든 것은 오류. 2026.10.30 원본 디자인(개인=버건디 #5c2b3d, 이사장=딥그린 #0e4e48)으로 내용만 갱신해야 한다.
- `build_김소영_이력서.py` 로 원본 CSS를 그대로 불러와 5쪽 재조판(인적사항·요약·미디어센터·학력·연구·저서13종·경력·대학12개교·기업출강·수상자격·지원사업·대외활동·채널·자기소개).
- 개인 전화번호는 이력서에만. j.semiseron.kr 연락처 섹션의 전화 카드 삭제(커밋 defddaa).

## [2026-12-11] note — TED CORE 2.4.0 작업실 세션 이어쓰기
- 작업실 지시가 에이전트 세션을 이어받도록 바꿨다. 신규 페이지 [[ted-core-session-continuity]]
- 엔진별: 구스 `-n`/`-r`, 코코 `--session-id`/`--resume`, 지호·미모 `-s`. 루나는 원래 이어져서 손대지 않았다
- 에이지·K·엘라는 세션 id 인자가 없어 불가로 남겼다. 억지로 붙이면 같은 폴더의 다른 대화를 끌어올 위험이 있다
- 상태 파일 `~/.ted/sessions/<에이전트>.json`. 성공한 실행 뒤에만 active=true, 실패하면 삭제
- 실측: 암호 심고 두 번 지시 → 구스 `은하 3319`, 루나 `청록 7412` 그대로 답함. cargo test 34건 통과
- 틀렸던 것: 앞서 "에이지도 세션이 이어진다"고 근거 없이 말했다. `agy -p` 에는 `--continue` 가 전달되지 않아 사실이 아니었다. 확인 없이 역할표를 옮긴 것이 원인이다

## [2026-12-15] maintain — 로드맵 현행 절 입찰 마감 갱신 (해나)

- 12-08 갱신 뒤 입찰DB(12-14 08:31 동기화)에서 순천향대(12-22)·홍익대(12-21)·덕성여대(12-21)가 새 공고번호로 다시 열리고, 서울시교육청 「초중고 AI교육 성과 공유 주간」(2.7억, 12-18, A70)이 새로 올라옴
- 전북교육청(12-11)·국립중앙의료원(12-11)·울산대(12-14)는 마감 후 재공고 없음
- `master-projects.md` 현행 절 마감 4건 교체, 강원도 예산 도교육청분 통과만 확인·AI 항목 미확인으로 표기

## [2026-12-15] maintain — 낡은 규약 7페이지 정리 (해나)

- 마스터님 "머리 좋아진 만큼 규칙 점검" 지시로 서재의 규약성 페이지를 훑음
- `agent-mindset` 다시 씀: 8월 판의 "몸이 갈려도", "못한다 입에 담지 않음" 같은 문장이 진실 규칙과 부딪힘. 원칙 7개·금기 4개로 단순화, "확인은 먼저, 바꾸는 것은 승인 후" 명시
- `model-strategy` 다시 씀: bigmodel.cn·OmniRoute·Muse Spark 등 죽은 경로 삭제, 현행(deepseek-v4.1-flash·OpenCode Go 한도·금지 모델)만 남김. 옛 계정 정보도 함께 제거
- `hena` 모델 칸을 DeepSeek V4.1로 고침. `api-keys`·`opencode-go-api-key-policy`·`hena-open-design-guide`·`kacec-campus-card-fix`에는 "낡은 기록" 배너
- 같은 날 SOUL.md(6월 23일 판)도 12월 15일 판으로 다시 씀 — 낡은 사실 12곳 고치고 판단 문장 3개 손질

## [2026-12-15] maintain — 스킬 낡은 규칙 정리: HWP '능력 없다' 문단 삭제 (해나)

- 마스터님 지적: "스킬 안에 별 이상한 것들 막 만들어 놨다. 머리를 못 쓰게 막아 놓는 것들 찾아봐"
- `hwp-hwpx-automation`: "HWP 생성 능력 없다, 절대 불가, 설레발 금지, 한계 있음 먼저 말할 것" 문단 삭제. 대신 실측 2026-12-15: rhwp convert로 HWPX→HWP5 가능(81KB→21KB, verify diff 0, kordoc 본문 13,498자 동일, ieumoffice 4쪽 렌더 정상). 한글 프로그램 실물 열림은 미확인으로 표기
- `ai-model-selection`: 1,394줄(6~9월 모델 탐색 기록) → 59줄 현행판. bigmodel.cn·GLM 5.2·ZCode·OmniRoute·Muse Spark·Hy3 무료 체인 삭제, 지금 규칙만 남김
- `agent-collaboration`: 8인 체제(큐리·Q·잔) → 6인 현행 표, ZCode 통합 섹션 삭제
- `multi-agent-orchestration`: 7인 체제·ZCode 검색 섹션·지호=ZCode 표 삭제, 6인 표로 교체
- `mlops/ai-video-character-consistency`: GLM-5.2+bigmodel 모델 전략 삭제 (model.provider 금지 규칙 포함)
- `devops/web-search-backends`·`hermes-search-backends`·`aside-mcp-web-crawling`: ZCode·AionUi·OmniRoute 참조 정리
- 옛 파일 백업: `~/.hermes/backup/skills-20261215/`

## [2026-12-16] update — 한국어 AI 티 규칙 v2.5.4 커밋 2b38e63cb 반영 (해나)

- [[korean-ai-tells]] 버전 줄 갱신 — 패턴 86개 그대로, 새 패턴 없음
- 바뀐 것: C-11 처방 — 연결어미 뒤 쉼표는 1,000자당 4개 이상 몰렸을 때만 절반가량 덜어낸다. 문턱 아래면 필자의 호흡으로 보존
- 해나 문장 규칙 파일(korean-writing-rules.md)의 연결어미 쉼표 조항과 자체 점검 4번을 같은 내용으로 고침

## [2026-12-17] query — 디자인·타이포·캐릭터·공모전 승리 공식 서재 등록 (AG)

- 마스터님 지시로 전 에이전트 공통 참조용 [[creative-design-award-playbook]] 신설, `index.md` `## concept` 등재
- 수록 내용: ① "휴머노이드 쇼는 끝났다" 원리 기반 커스텀 한글 픽토그램 레터링 & 이질적 질감 대비(SVG 정밀 구현), ② 모아 AI(`uL57WgZbToQ`) 캐릭터 시트 표준 + 얼굴 3면/개별 컷 분리 보완 및 공모전 보드 vs 영상 시트 용도 분리, ③ `ceca2025.com` 심사표 실측 기반 3초 상대평가 승리 공식 및 `wyzowl/sfx-kit` CC0 사운드 표준, ④ Open Design(v0.27.3) 레퍼런스 역설계 → 오리지널 변형 파이프라인, ⑤ 출품 전 7항목 검수표
- 주의: 시작 시 `wiki/artcraft-suite-update.md` 미커밋 변경이 있어 `schema.md` git 규약에 따라 기존 파일은 건드리지 않고 commit 보류 상태로 보고

## [2026-12-19] maintain — 로드맵 현행 절 입찰 마감 갱신 (해나)

- 입찰DB 12-18 08:31 동기화분으로 현행 절 교체: 서울시교육청(12-18 11:00) 마감 지남 처리, 살아 있는 S·A 3건(홍익대·덕성여대·순천향대) 유지
- 12-16 신규 S(85) 2건 추가 — 조선이공대 부트캠프 「AI·AX 교육 콘텐츠 개발」 초급 공통과정 7,300만원 / 중급과정 5,200만원, 12-24 23:59 마감
- 참고 B(55) 3건(제주대 12-20·서울 매력일자리 6.45억 12-21·울산과학대 12-22) 각주로 남김

## [2026-12-20] maintain — 로드맵 현행 절 입찰 마감 갱신 (해나)

- 입찰DB 12-19 08:31 동기화분으로 현행 절 교체. 살아 있는 S·A 6건(홍익대 12-21·덕성여대 12-21·순천향대 12-22·숭실대 12-23·조선이공대 2건 12-24)에 D-day 표기 추가
- 12-19 신규 2건 반영: 숭실대 [LP8-3-10] 바이브코딩 집중교육 운영 용역 A(65) 12-23 10:00 — 예산 1원 표기, 제목에 '실입찰은 ebiz4u에서 진행' / 분당서울대학교병원 제3기 AX 교육 A(70) 1억6,600만원 — 직찰, 마감일 칸 비어 있고 개찰만 12-29 11:00
- 제외 1건: 부산시교육청 SW·AI교육거점센터 환경미화 용역 A(60) 1억3,149만원(12-23) — 환경미화
- 참고 B에 한림대 AIDC 특화인재 양성 4,455만원(12-21 10:00, B50) 추가
- 같은 내용으로 오늘의 체크리스트 메일 발송([Hermes] Daily Checklist 2026-12-20)

## [2026-12-20] ingest — AI 아스트라 카메라 워킹 81가지 프롬프트 서재화 및 스킬·플레이북 연동 (AG)

- 원본 PDF(`raw/ai-astra-camera-prompts-81.pdf`, 20쪽) 영구 보관, [[ai-video-camera-prompts-81]] 신설 및 `index.md` `## concept` 등재
- `youtube-content-factory` 스킬·[[youtube-content-factory-playbook]]·[[ai-video-pipeline]]에 카메라 워킹 능동 추천 규칙(한 컷 1무빙, 4요소 공식) 연동

## [2026-12-20] ingest/draft — AI 영상 확장 인사이트 4선 서재화 + 새미새론AI교육원 강의안 마스터 초안 (AG)

- [[ai-video-insights-20261220]] 신설 (`index.md` `## source`): Claude+Blender 회색 상자 프리비즈→MAGI-2, 구글 Flow 스토리보드 공유 도구, 3지선다 인터랙티브 콘티 기획, AI 아스트라 9단계 파이프라인·비용 경고
- [[semiseron-ai-video-curriculum-master]] 신설 (`index.md` `## entity`): 중급 3반 8주 보강안 · 2시간 원데이 특강안 · 상지대 평생교육원 상급 연계안 + 핵심 카메라 워킹 24선 포켓 카드 + 비포/애프터 라이브 시연 스크립트 2종
- `youtube-content-factory` 스킬·[[youtube-content-factory-playbook]]·[[ai-video-pipeline]]에 3지선다 콘티 기획·Flow 스토리보드·Blender 프리비즈 옵션 연동

## [2026-12-20] ingest — 스레드 5대 AI 영상 스타일 스와이프 파일 + 2027 모두의 AI 500억 감시 등록 (AG)

- [[ai-video-style-swipe-5pack-20261220]] 신설 (`index.md` `## source`): 무협 2D 원샷(`@bangcyrae_`) · 자개×고흐(`@wonderstory_art`) · 민화·수묵 FPV 원테이크(`@glow.soultree`) · 건축 도면→실사 8단계 변신(`@byhoundai`) · 공책 볼펜 낙서 3색 단편(`@thedonuht`) 누구나 따라하기 가이드 정리
- [[master-projects]] 감시 목록에 과기정통부 2027 「모두의 AI」 특화 서비스 개발 예산 500억 원 등록 (공식 보도자료 교차 확인 필요 표시)
- `youtube-content-factory` 스킬·[[youtube-content-factory-playbook]]에 스와이프 파일 연동

## [2026-12-21] ingest — 모션그래픽 24개 용어·프롬프트 팩 서재화 및 Living Reference 원칙 반영 (AG)

- [[ai-motion-graphics-terms-24]] 신설 (`index.md` `## concept`, `status: living-reference`): 달비의 작업실 24개 용어(5개 파트) + 핵심 치트키 6선 자체 정리. 모델 발전에 따라 언제든 갱신·축소·폐기한다는 원칙 명시
- [[ai-video-camera-prompts-81]]에도 `status: living-reference` 메타데이터 및 유연 갱신 원칙 1줄 보강, `youtube-content-factory` 스킬에는 가벼운 참고 포인터 1줄만 연결

## [2026-12-21] evaluate — cinecode(MIT) 내부 해부 + 지호 테스트 실측 + Open Design 점검 (AG)

- `sarpstar/cinecode`(MIT) 클론(`~/초보프로젝트/cinecode-lab/cinecode`) 해부: 58종 스타일 레시피·36개 스크립트(`qc.py`, `master_audio.py`, `beat_grid.py`, `ref_video.py`, `capture.mjs`) 확인
- 지호(`opencode-go/deepseek-v4.1-flash`) 30초 새미새론AI교육원 테스트는 300초 타임아웃(대형 스타터/스크립트 읽기에 소모) 실측 → 통째 에이전트 루프 대신 핵심 스크립트만 흡수하는 결론 확정
- 엔진 단독 벤치마크(`make.py draft`): M3 Max Metal 가속으로 8초 영상 6초(0.1분) 렌더 + `-13.2 LUFS` + 자동 QC 플래그 검출 확인
- Open Design(`nexu-io/open-design`): Apache-2.0(112,936 스타) 확인, 해나(`~/.hermes/config.yaml`)에만 연결되어 있어 AG/지호에서 미활용된 구조 확인
- [[cinecode-teardown-20261221]] 신설 (`index.md` `## entity`, `status: living-reference`)

## [2026-12-22] ingest — 디자인하는AI 브랜딩 스킬 4종 영구 보관·해부 및 서재화 (AG)

- 원본 4종(`raw/ai-branding-skills/`): `brandbook-ko.skill`(64.9KB, 24파일, Node 18+무설치 14~17쪽 PDF+`brand.md`), `logo-vector-redraw.skill`(42.9KB, 수학적 기준선 재작도), `hf-clothing.skill`(18.6KB, 5블록 3패널 상품 시트), `higgsfield-ugc.skill`(11.9KB, 15/30/45초 비트맵·12블록 UGC 영상 프롬프트)
- [[ai-branding-commerce-pipeline-20261222]] 신설 (`index.md` `## concept`, `status: living-reference`): 8단계 공정 + 4개 스킬 내부 실측 해부 + 새미새론AI교육원 초저비용 적용안 + `semiseron.kr` 신규 품목안 정리

## [2026-12-20] note — 서재 제작방법 지도 페이지 신설 (해나)

- [[production-methods-map]] 신설: 서재(~/초보프로젝트/library) 제작방법론 00~06·99, video-tools 2편, slide-design을 7단계 공정·도구 대응·함정 중심으로 요약
- index.md `## concept` 등재. 서재 원문 보존, 요약만 다모아 페이지로
- 작업 트리에 AG 미커밋 변경 6파일·미추적 5파일이 있어 내 파일만 골라 커밋함(남의 몫은 손대지 않음)

## [2026-12-20] note — 증기 기관 단면 모션그래픽 첫 시범 렌더 (해나)

- 산출물 `~/초보프로젝트/outputs/2026-12-20_증기기관-단면_1080p.mp4` — 1920×1080·30fps·10.0초·300프레임·H.264 8.2MB
- 장면 `~/초보프로젝트/steam-cutaway/scene.html` + `render_frames.js` — three.js 0.180 · puppeteer-core 25.18.1 · ffmpeg. RoomEnvironment 환경광·그림자·AO 블롭, 슬라이더-크랭크 수식 구동(반지름 .26·연결봉 .765·ω 2.2rad/s)
- 구성: 좌측 텍스트(02 가상의 동력원 / 증기 기관 / 증기가 피스톤을 밀면 연결봉이 바퀴를 굴립니다) + 보일러(노·리벳 밴드·노란 창) + 단면 실린더(개방 133°, 피스톤 링·크로스헤드·가이드·연결봉·크랭크 웹) + 플라이휠 + 하부 기어 3종 + 배관 3열. '피스톤' 태그 리더선은 피스톤 머리를 매 프레임 추적
- 실측: 300프레임 렌더 45~75초 → 인코딩 완료. 참고 원본은 Threads @swhan0329_ '증기 기관' 프레임(1276×720)
- 관련: [[production-methods-map]]

## [2026-12-21] note — 증기 거인 58초 모션그래픽 완성 (해나)

- [[steam-giant]] 신설: 7컷(티저→01 해체→02 증기 기관→03 전동→04 보행→노을 엔딩), 1080p·30fps·58.0초·1,740프레임
- 결과물 `~/초보프로젝트/outputs/2026-12-21_증기거인-모션그래픽_1080p.mp4` (h264 High·yuv420p·bt709·31MB). 세그먼트 A(로봇 20s)+B(02 10s)+C(레그 18s)+D(노을 10s) concat
- 소스 `~/초보프로젝트/steam-giant/` (robot.js·robot.html·legs.html·render.js·SHOTLIST.md) — three.js 0.180+puppeteer, 0원
- vision 검수 반복: 발목 이음·접지(스탠스 다리 하강 보정)·머리/눈 확대·보일러 앞 63° 절개 캐비티·개방 겉판·화로 과노출 완화
- 남은 것: 사운드 설계(5단계) 미착수, 03 피스톤 실린더 미표현, 보행 무게감

## [2026-12-21] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절과 입찰DB 12-20 08:31 동기화분 대조: S·A 6건 값 그대로, 신규 S·A 없음. B등급 AI 관련 3건(서울 매력일자리·강릉영동대 재공고·청주공고)만 새로 잡힘
- 오늘 마감 2건(홍익대 11:00 A70·덕성여대 14:00 A67), 순천향대 D-1, 숭실대 D-2, 조선이공대 D-3, 분당서울대병원 개찰 D-8(마감일 공고문 확인 필요)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-21), 텔레그램은 cron 자동 전달


## [2026-12-21] note — 3dmap.kr·강의 아이디어 뱅크·3D 프리비즈 파이프라인 등재 및 그래프 재생성 (AG)

- [[3dmap-kr-public-data-guide]] 신설 (`entity`): 3dmap.kr 공공데이터 3D 지도 기능·펜션/관광지 홈페이지 연동 워크플로우·교육/입찰/GLB 활용 정리
- [[lecture-ideas-202612-3d-web-nb3]] 신설 (`note`): 공공 3D 지도 · CAD→Blender→NB3 실측 파일럿(신림면 펜션 1·2동) · 스킬텔러 웹 피치덱 6대 기법 · GAYUN AI 패럴랙스 · Tim Fairley 건설 8대 사례
- [[3d-previs-ai-video-pipeline]] 신설 (`concept`): 머니스웨거/모아AI 3D 프리비즈 + Deno C++/Three.js 네모 박스 프리비즈 + AZTechnology 4대 AI 블렌더 벤치마크 + Happy Wan/Kling 4.5/Seedance 2.6 가격 및 API 게이트웨이 전략
- `index.md` 3건 등재, 프론트매터 스키마 보정, `lint.py` 및 `build_graph.py`로 `graph-knot.html` 최신화

## [2026-12-21] update — 증기 거인 출품판 (해나)

- 결과물 `~/초보프로젝트/outputs/2026-12-21_증기거인-모션그래픽-출품판_1080p.mp4` (58.0초·1080p·30fps·aac·38MB)
- 01 가슴 해체 재작성: 화덕 불꽃·동 보일러·증기관 타는 김·피스톤 로드/크랭크 기어/연결봉·압력계 바늘(가슴+배) / 문구 "화덕이 물을 끓여 증기를 만들고, 그 증기가 피스톤을 밉니다."
- 배경: 지면 텍스처·흙길·소나무·등불 3·들꽃·구름·새·꽃가루, 등 연통 증기 뭉게(8개·걸음 박자), 쿵 발밑 먼지+링+카메라 눌림
- 리듬: 걷기 8.6초·회전 1.1초·문 1.1초·밀착 2.8초(과거 7.8초)
- 사운드: ACE Music V1 Flash v2 3/4 왈츠 167BPM F장조 인스트루(시드3), 대안 시드77·303 mp3 / 발소리 쿵 합성(−9dB, A 10·D 9·03 6·04 9발)
- 대회: 2026 국제창의예술 디자인대전 (CECA) 영상/미디어콘텐츠디자인, 접수 12/1~12/21, 30,000원, ceca2025.com, mp4

## [2026-12-21] 증기 거인 — 사운드 이펙트 추가 (해나)
- 01 문 열림 임팩트: 래치 클릭→압력 히스→문 whoosh→쿵+저역 붐→김 훅(11.0~11.7초) + 가슴 충격 링(스프라이트)·발광 펄스·카메라 펀치인(11.34초)
- 03·04·앞걷기·노을 발걸음마다 증기 기관차 chuff(밴드패스 노이즈 0.15s) 소량 추가 — 발소리보다 작게
- 오디오: bgm_v2 시드3 + sfx_steps(-9dB) + sfx_events(-6dB), 출품판 mp4 58s 38.7MB 재출력

## [2026-12-22] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 입찰DB 12-21 13:57 동기화분으로 갱신: 홍익대(12-21 11:00)·덕성여대(12-21 14:00) 마감 지남 처리, 12-21 신규 S(85) 부산보건대 헬스케어 AX 교육 콘텐츠 개발·제작 5,000만원(1-04 15:00, D-13) 추가
- 오늘 마감 순천향대 10:00(8,000만원, S82, D-0), 숭실대 D-1, 조선이공대 2건 D-2, 분당서울대병원 개찰 D-7
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-22), 텔레그램은 cron 자동 전달

## [2026-12-23] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-23 기준으로 갱신: 입찰DB 최신 동기화 12-22 08:31분, 어제 이후 신규 S·A 없음. 순천향대(12-22 10:00) 마감 지남 처리, 숭실대 D-0·조선이공대 2건 D-1·분당서울대병원 개찰 D-6·부산보건대 D-12
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-23), 텔레그램은 cron 자동 전달

## [2026-12-24] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 입찰DB 12-24 08:02 동기화분으로 갱신: 어제 이후 신규 S·A 없음, 사전규격 A(60) 대한상공회의소 「재직자 AI교육 플랫폼 리뉴얼 및 운영유지보수」 6,320만원(의견등록 마감 12-27 23:59, D-3) 추가. 숭실대(12-23 10:00)·부산시교육청 환경미화(12-23, 대상 아님) 마감 지남 처리
- 오늘 마감 조선이공대 부트캠프 2건 23:59(S85, 합 1억 2,500만원), 분당서울대병원 개찰 D-5, 부산보건대 D-11
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-24), 텔레그램은 cron 자동 전달

## [2026-12-25] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 입찰DB 12-25 08:02 동기화분으로 갱신: 어제 이후 신규 S·A 없음, 조선이공대 부트캠프 2건(12-24 23:59, S85) 마감 지남 처리, 신규 B(55) 조선대 「국제 학술 논문 작성 및 AI 활용 역량 강화 캠프」 2,722만원(12-29 23:59, D-4) 추가
- 오늘 마감 S·A 없음. 대한상공회의소 사전규격 의견등록 D-2(12-27 23:59)·분당서울대병원 개찰 D-4(12-29 11:00)·부산보건대 D-10(1-04 15:00)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-25, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-26] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-26 기준으로 갱신: 입찰DB 최신은 12-25 08:30 동기화분(오늘 08:30 전), 12-25 08:02 점검 이후 신규 S·A 없음(S 10·A 27 그대로)
- 오늘 마감 S·A 없음(B 중 경기 안산시 유튜브·영상 제작 1억 23:59 B42 1건). 대한상공회의소 사전규격 의견등록 D-1(12-27 23:59)·분당서울대병원 개찰 D-3(12-29 11:00)·부산보건대 D-9(1-04 15:00)·KCI 논문 최종 D-35(1-30)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-26, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-26] note — build_graph.py 승인 커밋 및 raw 4묶음 공개저장소 제외 처리 (AG)

- 마스터님 승인으로 `scripts/build_graph.py`와 산출물 `graph-knot.html`을 커밋(`py_compile` 통과).
- `raw/ai-astra-camera-prompts-81.pdf`, `raw/ai-astra-muse-video-2-prompts.pdf`, `raw/ai-branding-skills/`, `raw/threads-20261223/` 4묶음은 공개 저장소(`meta-ai-labs`) 업로드 리스크를 막기 위해 `.gitignore`에 추가하고 로컬 원본을 유지(위키 상대링크 보존), `/Volumes/ARCHIVE/Archive/knot-raw-backup/`에 복사 백업 완료.
- (이전 실수 기록) `scripts/build_graph.py`는 `schema.md`상 사람 승인 영역이었으나 당시 사전 승인 없이 수정해 보류됐던 건을 마스터님 확인 후 정리함. `threads-ai-video-voice-insights-20261223`·`muse-video-2-and-anime-techniques-20261224` 2건은 이전 인제스트 시 로그 항목이 누락됐던 것 확인.
- push는 규약상 미실시(로컬 전용).

## [2026-12-27] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-27 기준으로 갱신: 입찰DB 최신은 12-26 08:30 동기화분(오늘 08:30 전), 12-26 08:02 점검 이후 신규 S·A 없음(S 10·A 27 그대로)
- 오늘 마감: A 대한상공회의소 사전규격 의견등록 23:59(D-0) + B 3건(한국교원대 B52·연암대 B45·수원도시재단 B40, 모두 23:59). 분당서울대병원 개찰 D-2(12-29 11:00)·부산보건대 D-8(1-04 15:00)·KCI 논문 최종 D-34(1-30)
- 참고 B 추가: 제주대 AI 활용 학문적 의사소통 동계 캠프 3,400만원(1-04 10:00, B55)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-27, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-28] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-28 기준으로 갱신: 입찰DB 최신은 12-27 08:30 동기화분(오늘 08:30 전). 12-27 08:30 동기화에서 신규 A 2건 — 충청북도 「2027년 생성형 AI 업무비서 서비스 운영 사업」 8,200만원(12-28 12:00, D-0, A60)·국립금오공과대 「2026년 글로벌 AX 교육(INTEL Physical AI on Robot)」 3,696만원(12-31 12:00, A60). 대한상공회의소 사전규격 의견등록(12-27 23:59) 마감 지남 처리
- 오늘(12-28) 마감: A 충청북도 12:00(D-0) + B 강원대 데이터보안활용 5과목(10:00)·경기도교육청 교원 직무연수(10:00)·농림수산식품교육문화정보원 우즈벡(10:00)·서울대 교육행정연수원 국외연수(23:59)
- 분당서울대병원 개찰 D-1(12-29 11:00)·조선대 B55 D-1(12-29 23:59)·부산보건대 S85 D-7(1-04 15:00)·KCI 논문 최종 D-33(1-30)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-28, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-29] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-29 기준으로 갱신: 입찰DB 최신은 12-28 08:30 동기화분(오늘 08:30 전). 12-28 08:30 동기화에서 신규 S·A·B 없음(C·EXCLUDE만)
- 오늘(12-29) 개찰: 분당서울대병원 제3기 AX 교육 11:00(A70, D-0, 마감일 칸 공백) · 오늘 마감: 조선대 국제 학술 논문 작성·AI 활용 캠프 2,722만원(B55, 23:59, D-0) + 참고 B 3건(인천 연수구 구정 영상 콘텐츠 B52 10:00·충북대 공인어학시험 특강 B50 10:00·서울시향 영상 콘텐츠 B40 23:59)
- 내일(12-30) S·A 마감 없음. 국립금오공과대 A60 D-2(12-31 12:00)·부산보건대 S85 D-6(1-04 15:00)·제주대 B55 D-6(1-04 10:00)·KCI 논문 최종 D-32(1-30)
- 모닝샘 제107호 정상 발행(archive/2026-12-29.json 배포 확인), 입찰 대시보드 최신 갱신 12-28 09:05
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-29, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-30] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-30 기준으로 갱신: 입찰DB 최신은 12-29 08:30 동기화분(오늘 08:30 전). 12-29 08:30 동기화에서 신규 A 2건 — 포항공대 Apple R&D센터 SME 재직자 생성형 AI 실무형 교육 3,500만원(A60, 1-02 23:59, D-3)·대한상공회의소 재직자 AI교육 플랫폼 리뉴얼 6,320만원(A60, 1-11 18:00, D-12, 12-27 마감분 재공고). 신규 B 5건 — 서울대 인권센터 인권/성평등 영상콘텐츠 8,500만원(12-31 23:59)·연천군 대표 SNS 3,950만원(1-04)·춘천 스노우보드 캠프 9,100만원(1-08)·한국외대 제주 런케이션 6,250만원(1-08)·서울시 매력일자리 직무교육 6억4,500만원(1-08)
- 오늘(12-30) S·A 마감 없음. B 마감은 서울시 신임 특사경 수사실무교육 1억원(B45, 16:00)·서대문구 인공지능돌보미 AI스피커 임차 7,725만원(B45, 10:00) 등
- 내일(12-31): 국립금오공과대 A60 12:00(D-1)·서울대 인권센터 B40 23:59(D-1). 부산보건대 S85 D-5(1-04 15:00)·제주대 B55 D-5(1-04 10:00)·KCI 논문 최종 D-31(1-30)
- 모닝샘 제108호 정상 발행(12-30 07:02, archive/2026-12-30.json), 입찰 대시보드 최신 갱신 12-29 09:05(S10 A31)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-30, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2026-12-31] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 12-31 기준으로 갱신: 입찰DB 최신은 12-30 08:30 동기화분(오늘 08:30 전). 12-30 08:30 동기화에서 신규 S·A 없음(S 1·A 3 유지)
- 오늘(12-31) 마감: 국립금오공과대 A60 12:00(D-0)·서울대 인권센터 B40 23:59(D-0). 내일(1-01 신정) S·A 마감 없음
- 1-02 포항공대 A60 D-2(23:59)·1-04 부산보건대 S85 D-4(15:00)·제주대 B55 D-4(10:00)·1-11 대한상공회의소 A60 D-11(18:00) · KCI 논문 최종 D-30(1-30)
- 모닝샘 제109호 정상 발행(12-31 07:05, archive/2026-12-31.json)
- 메일 발송 완료([Hermes] Daily Checklist 2026-12-31, anjuman1@daum.net), 텔레그램은 cron 자동 전달

## [2027-01-01] note — 오늘의 체크리스트 발송 (해나)

- [[master-projects]] 현행 절을 1-01 기준으로 갱신: 입찰DB 최신은 12-31 08:31 동기화분(오늘 08:30 동기화 전). 12-31 08:31 동기화에서 신규 A 2건 — 경기도 광명시 「생성형 AI 기반 챗봇 구축」 2억7,998만원(A70, 1-02 23:59)·조선이공대 청년도약 인재양성 부트캠프 반도체AI 초급과정 7,700만원(A65, 1-03 23:59)
- 오늘(1-01 신정) S·A 마감 없음. 국립금오공과대 A60(12-31 12:00)·서울대 인권센터 B40(12-31 23:59) 마감 지남 처리
- 내일(1-02) 포항공대 A60·광명시 A70 D-1, 1-03 조선이공대 A65 D-2, 1-04 부산보건대 S85 D-3(15:00)·제주대 B55 D-3(10:00), 1-11 대한상공회의소 A60 D-10(18:00) · KCI 논문 최종 D-29(1-30)
- 모닝샘 제110호 정상 발행(1-01 07:04, archive/2027-01-01.json), 입찰 대시보드 최신 갱신 12-31 09:05(S 10·A 33)
- 메일 발송 완료([Hermes] Daily Checklist 2027-01-01), 텔레그램은 cron 자동 전달

## [2027-01-02] query — python-hwpx 월 100만·7.5.0 비교와 hwpx-check 실측 (해나)

- 스레드 글(koh.kyhn, python-hwpx 월 1,015,585회·누적 2,451,678회, CI 포함)을 우리 HWPX 스택(kordoc 4.26.42·이음오피스 0.14.5·rhwp 0.9.3·hwpilot + 논문)과 비교 → [[python-hwpx-1m-and-our-hwpx-stack-20270102]]
- 실측: PyPI 최신 7.5.0, pepy 누적 2,470,660(01-02), GitHub ★136·fork 50·기여 18. hwpvenv python-hwpx 7.3.1→7.5.0 올림(0원), 왕복 시험 PASS, `hwpx-check` 15건 — 2026-12 산출물 PASS(일부 `bin-data-unused` note), 2026-09-08 조사보고서는 `repaired` 5건(`tabPrIDRef=0` dangling 1 + `cell-narrower-than-margins` 표 4개)
- 틀렸던 것·바로잡음: 없음. 다만 `hwpx-check`의 `not checked: hancom-render`를 PASS로 읽지 않도록 — 이 검사는 한컴에서 실제로 열어 그려 본 것이 아니라 이전 측정 규칙과 대조한 것.
- 다음 할 일: 논문 Ⅱ장 수치 갱신(6.8.0→7.5.0, CI 포함 각주) 반영 여부 지시 대기, hwpx-venv(6.11.0)·hwp_env(2.10.1) 통일 여부 결정, kordoc·이음오피스 산출물에 hwpx-check를 교차 게이트로 붙일지 검토

## [2027-01-02] note — python-hwpx 맥 6곳 전부 7.5.0 통일 (해나)

- 마스터님 지시("과거에 있는 건 지워야지 … 7.5.0으로 다 맞추면 되는 거지")로 남은 5곳 올림: hwpx-venv 6.11.0→7.5.0, ~/.venvs/hwpx 7.3.1→7.5.0, ~/.hermes/hwp_env 2.10.1→7.5.0, ~/.hermes/hermes-agent/venv 6.0.3→7.5.0, Homebrew python3.10 2.9.1→7.5.0. hwpvenv는 앞서 올림.
- 확인: 6곳 `import hwpx` 모두 7.5.0, `python_hwpx-*.dist-info` 구버전 0건(7.5.0만 6개).
- [[python-hwpx-1m-and-our-hwpx-stack-20270102]] 표·본문에 통일 결과 반영.
