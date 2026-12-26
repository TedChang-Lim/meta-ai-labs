---
type: entity
status: living-reference
created: 2026-12-21
updated: 2026-12-21
last_reviewed: 2026-12-21
owner: 마스터님(임창식)
source: https://github.com/sarpstar/cinecode
sources: [https://github.com/sarpstar/cinecode]
---

# `sarpstar/cinecode` 내부 해부 및 실측 보고서 (Living Reference)

> [!IMPORTANT] **한 줄 결론 (실측 판정)**
> **`cinecode`를 통째로 설치해 에이전트에게 맡기지 말고, 「렌더·QC·마스터링·비트 분석 스크립트 + 58개 스타일 레시피」만 뜯어다 우리 `HyperFrames`·영상 파이프라인에 붙이는 것이 훨씬 싸고 빠르다.**
> - 이유: 에이전트 전체 루프는 파일이 너무 커서(115KB `film.html` + 1,856줄 `make.py` 등) 지호(`deepseek-v4.1-flash`)가 **5분 내내 코드 읽기만 하다 타임아웃**됨. 반면 **자체 렌더·QC·`-14 LUFS` 마스터링 엔진**은 Apple M3 Max에서 **8초 영상 기준 단 6초(0.1분)** 만에 끝나는 보물급 도구임.

---

## 1. 기본 정보
- **저장소:** https://github.com/sarpstar/cinecode (MIT 라이선스 · 2026-11-03 생성 · 스타 3,560 / 포크 579 · 커밋 41)
- **로컬 클론 경로:** `~/초보프로젝트/cinecode-lab/cinecode`
- **실험 폴더:** `~/초보프로젝트/cinecode-lab/semiseron-30s-test`
- **M3 Max 호환성 실측:** Node v24.17.0 · Python 3.14.7 · ffmpeg 8.1.2 · Chrome Metal 가속(`ANGLE Metal Renderer: Apple M3 Max`) 정상 통과.

---

## 2. 내부 구조 해부표

| 영역 | 수량 / 파일 | 핵심 역할 |
|---|---|---|
| **스타일 레시피 (`styles/*.md`)** | **58종** | `blueprint`, `ink-wash`, `paper-popup`, `line-boil`, `stained-glass`, `tilt-shift`, `ukiyoe`, `white-model`, `vox-explainer`, `silkscreen-poster`, `dark-keynote`, `iso-infographic`, `risograph`, `shadow-puppet` 등 |
| **자동 품질 점검 (`scripts/qc.py`)** | 344줄 (stdlib+ffmpeg) | 오프닝 2초 모션(`hook`), 블랙/정지/중복 프레임, 1프레임 깜빡임(`pops`), 6초 이상 동일 화면 반복(`repeats`), 폰 390px 가독성(`phone`), 2~5kHz 귀 따가움(`sceneloud`), 루프 이음새(`loop`) |
| **오디오 마스터링 (`scripts/master_audio.py`)** | 163줄 (stdlib+ffmpeg) | 2-pass **LINEAR `-14 LUFS`** 정규화 (AAC 피크 상승분 감안 `-2.0 dBTP` 리미터 내장) |
| **비트 그리드 (`scripts/beat_grid.py`)** | 187줄 (stdlib+ffmpeg) | 추가 설치 없이 BPM · 박자 · 마디 첫박(다운비트) 자동 측정 → 음악에 맞춘 컷 배치 |
| **레퍼런스 분석 (`scripts/ref_video.py`)** | 191줄 | 영상 컷 길이·리듬·팔레트·명암·키라이트·비트 싱크 자동 해부 (원본 프레임 미사용) |
| **브라우저 캡처 (`scripts/capture.mjs`)** | 587줄 (Node 22+) | Headless Chrome 병렬 프레임 캡처 + `OfflineAudioContext` 32-bit WAV 동시 추출 |
| **통합 실행 (`scripts/make.py`)** | 1,856줄 | `stills → draft → final` 원클릭 파이프라인 (실측상 에이전트가 읽기에 지나치게 무거움) |
| **Quick 스타터 (`templates/quick/film.html`)** | 1,707줄 (115KB) | 8개 룩 패밀리 + `EASE`/`MOTION`(`spring`, `stagger`, `anticipate`)/`CAM`(13종)/`retime()`/`TRANSITION` + Web Audio 내장 |

---

## 3. 우리 것으로 뜯어올 보물 4선 (MIT 라이선스 — 자유 개조 가능)

1. **`qc.py` (자동 영화 감독 검수기):** HyperFrames나 Papercraft로 만든 모든 최종 MP4에 `python3 qc.py all <영상.mp4>`만 걸어도 *오프닝 정지·어두움·색채 빈곤·폰 글씨 크기·2~5kHz 찢어짐*을 자동 적발.
2. **`master_audio.py` (`-14 LUFS` 2-pass 선형 마스터링):** 모든 유튜브·쇼츠·강의 영상 마지막 단계에 연결하면 음량 들쭉날쭉함 완전 해결.
3. **`beat_grid.py` (무설치 BPM/다운비트 측정):** Suno 음악·배경음악의 마디(Bar) 타이밍을 뽑아 컷 전환을 박자에 정확히 맞춤.
4. **`styles/*.md` 58종 스타일 레시피:** 필요한 스타일만 서재/프롬프트 참고로 발췌 활용 (예: `ink-wash`, `line-boil`, `paper-popup`, `blueprint`, `white-model`).

---

## 4. 실측 테스트 결과 (2026-12-21)

### A. 지호(`opencode-go/deepseek-v4.1-flash`) 30초 새미새론AI교육원 테스트
- **실행:** `/Applications/OpenCode.app/Contents/Resources/opencode-cli run -m opencode-go/deepseek-v4.1-flash --auto --archived`
- **결과:** **300초(5분) 타임아웃** (`renders/` MP4 미생성, `STATE.md`만 업데이트)
- **원인 실측 (`logs/jiho-test.log`, 84KB):** 5분 동안 `film.html`(1,707줄), `make.py`(1,856줄), `qc.py`, `words_check.py`, `scene_check.py`를 읽고 규칙을 파악하느라 첫 코드 편집조차 못 함.
- **교훈:** `cinecode` README 자체의 *"30~60초 Quick 영상에 100~250 스텝 소모"* 경고가 그대로 재현됨. **Claude Code·AG 같은 비싼 쿼터로 통째로 돌리면 치명적 낭비.**

### B. 엔진 단독 벤치마크 (`make.py draft --size 960x540`, 기본 8초 스타터)
- **소요 시간:** **약 6초 (0.1분)** — Apple M3 Max Metal 가속
- **산출물:** `~/초보프로젝트/cinecode-lab/semiseron-30s-test/renders/draft-16x9-v1.mp4`
- **실측 결과 (`ffprobe`):** `H.264 480x270 24fps` · `AAC 48kHz stereo` · `8.000s` · `1,279,154B (1.28MB)` · **`-13.2 LUFS`**, `peak -3.1 dBFS`
- **자동 검수(QC) 실제 작동 확인:** `hook PASS`, 어두움(`94% near black`), 사운드 빈약(`2 event sounds in 8 s`), 2~5kHz 거침(`+3.7 dB`), 기본 팔레트 방치(`0% saturated pixels`), 폰 가독성(`cap height 15 px < 20 px`)을 전부 자동 검출해 납품을 보류함.

---

## 5. Open Design (`nexu-io/open-design`) 팩트 병행 점검 (2026-12-21)
- **라이선스:** **Apache-2.0** (GitHub **112,936 스타** — MIT만큼 상업적·내부 개조가 자유로운 진짜 오픈소스).
- **로컬 설치 여부:** `/Applications/Open Design.app` 및 `~/초보프로젝트/open-design` 이미 설치됨.
- **우리가 잘 안 쓴 진짜 이유:** `~/.hermes/config.yaml`(해나)에만 MCP 서버로 등록되어 있고, **AG·지호·코코에는 연결되어 있지 않아** 실제로 호출되는 일이 거의 없었음. 게다가 Open Design 0.27부터 포트가 실행마다 바뀌어 연결 관리도 까다로워짐.
- **권장 활용:** API 임대·유료 부가 기능은 건드리지 말고, **로컬 오픈소스(Apache-2.0) 디자인 시스템·스킬 레퍼런스**만 해나 또는 CLI로 꺼내 쓰는 방향으로 유지.

---

## 6. 관련 페이지
- [[ai-motion-graphics-terms-24]] — 모션그래픽 24개 용어·프롬프트 팩 (Living Reference)
- [[ai-video-camera-prompts-81]] — 카메라 워킹 81가지 프롬프트 사전 (Living Reference)
- [[youtube-content-factory-playbook]] — 유튜브 AI 콘텐츠 공장 플레이북
- [[jiho-opencode-desktop-cli]] — 지호(OpenCode) 데스크탑 번들 CLI 정본
- [[hena-open-design-guide]] — Open Design 도입기 (해나 MCP 연결)
