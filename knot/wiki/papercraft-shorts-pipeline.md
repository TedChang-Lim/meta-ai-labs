---
type: entity
created: 2026-12-04
updated: 2026-12-04
sources: [https://www.threads.com/@silqwer.dev/post/DggJE65EzV3, https://github.com/xikhar/papercraft]
aliases: [papercraft, 페이퍼크래프트, 종이 팝업북 쇼츠]
trust: checked
---

# Papercraft — 0원 Three.js 종이 팝업북 3D · 9:16 쇼츠 파이프라인

> **핵심:** 외부 이미지·영상 생성 API 호출 없이(제작비 **0원**) 순수 Three.js 코드만으로 종이 카드스톡 질감·재단선·경첩 팝업 모션·틸트시프트 렌즈·펠트 피아노 BGM·종이 효과음까지 1080×1920 MP4로 렌더링합니다.

## 1. 설치 및 프로젝트 경로
- **원본 스킬:** `xikhar/papercraft` v0.7.0 (MIT 라이선스)
- **스킬 경로:** `/Users/tedchanglimchangsik/.agents/skills/papercraft/SKILL.md` (해나·코코·루나 링크 연결)
- **쇼츠 작업 폴더:** `/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts/`
  - 공용 라이브러리: `papercraft-shorts/lib/` (`paperkit-2d.js`, `paperkit-3d.js`, `paper-motion.js`, `paper-sound.js`, `paper-music.js`, `paper-life.js`)
  - 원클릭 렌더 스크립트: `/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts/render_shorts.sh`

## 2. 쇼츠 렌더링 실행법
```bash
/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts/render_shorts.sh <에피소드폴더> [길이_초=8] [FPS=30]
```
- 내부적으로 `capture.py <폴더> "shorts_final:timeline=SEC,FPS" --size reel --audio --verify-frames 4` 실행
- WebCodecs GPU 인코딩 + ffmpeg BT.709 `yuv420p` + 48kHz AAC 오디오(`-16.0 LUFS`, 종이 효과음은 음악 피크 대비 `-18 dB` 아래) 자동 믹싱

## 3. 실측 검증 샘플 (1호작, 2026-12-04)
- **에피소드:** `ep01_hanok_bookstore` (*봄날의 종이책방 골목 — 새미새론 책방 · 봄날 커피*)
- **결과물:** `/Users/tedchanglimchangsik/초보프로젝트/papercraft-shorts/ep01_hanok_bookstore/frames/shorts_final.mp4`
- **실측 스펙:** 1080×1920, 30 fps (240프레임), 8.00초, 17.11 MB, H.264 + AAC 48kHz 2ch. `shorts_final_verify/` 4개 프레임으로 한글 간판·3D 미니버스·벚꽃 잎·고양이·팝업 모션 검증 완료.

## 관련
- [[youtube-content-factory-playbook]]
- [[installed-tools]]
- [[google-labs-pillowfort]]
