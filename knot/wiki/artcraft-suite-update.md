---
type: entity
created: 2026-12-09
updated: 2026-12-16
sources: [https://api.storyteller.ai/v1/craft_apps/release_info, https://getartcraft.com/apps/, https://github.com/storytold]
aliases: [ArtCraft, 크래프트 시리즈, PhotoCraft, FilmCraft]
---

# ArtCraft 시리즈 업데이트 절차

`/Applications`에 깔린 크래프트 앱 14종(Launcher 포함)을 한 번에 최신으로 올리는 방법. 2026-12-09 실측으로 14종 전부 성공.

## 정본

- 릴리스 정보 API: `https://api.storyteller.ai/v1/craft_apps/release_info` (User-Agent 없으면 403)
- 앱 목록 페이지: `https://getartcraft.com/apps/`
- 저장소: GitHub `storytold/<앱이름>` (예: `storytold/photocraft`), 릴리스 자산은 `*-macos-universal.dmg`
- 서명: TeamIdentifier `DJ6XS33FX8` (storyteller.ai)

## 절차

1. API JSON을 받아 앱별 `latest_release.version`과 `assets[]`의 `download_url`·`sha256`을 읽는다.
2. 설치본 버전은 `defaults read /Applications/<앱>.app/Contents/Info.plist CFBundleShortVersionString`.
3. 버전이 낮으면 dmg를 받아 sha256 검증 → `hdiutil attach -nobrowse -mountpoint ...` → `ditto`로 `/Applications`에 복사 → `xattr -dr com.apple.quarantine` → `hdiutil detach -force`.
4. 설치 후 다시 `CFBundleShortVersionString`을 읽어 기대 버전과 같은지 확인한다.

스크립트: `/tmp/update_craft.py` (세션 임시). 재사용하려면 `~/.hermes/scripts/update_craft.py`로 옮겨 쓴다.

## 2026-12-09 실측 결과 (14/14 성공)

| 앱 | 이전 | 이후 |
|---|---|---|
| ArtCraft Launcher | 0.8.1 | 0.20.8 |
| CADCraft | 0.13.0 | 0.21.0 |
| DeckCraft | 0.11.1 | 0.20.0 |
| DesignCraft | 0.13.0 | 0.22.0 |
| EffectCraft | 0.17.0 | 0.26.0 |
| FigCraft | 0.11.2 | 0.20.0 |
| FilmCraft | 0.13.0 | 0.21.1 |
| GridCraft | 0.12.1 | 0.20.0 |
| LightCraft | 0.14.0 | 0.22.0 |
| PdfCraft | 0.14.0 | 0.23.2 |
| PhotoCraft | 0.16.0 | 0.24.4 |
| SoundCraft | 0.13.1 | 0.21.0 |
| VectorCraft | 0.17.0 | 0.25.3 |
| WordCraft | 0.11.0 | 0.20.2 |

- CLI: `craft-anything-cli` 0.6.1 → 0.7.0 (`~/.local/opt/craft-anything/craft-anything-cli-0.7.0-macos-universal`, 심볼릭 링크 `~/.local/bin/craft-anything-cli`)
- 총 내려받기 약 2.5GB, 소요 약 80초(회선 상태에 따라 변동)
- 앱별 dmg 크기: 43MB(Launcher)~470MB(VectorCraft)

## 아직 설치하지 않은 앱

API에 있으나 `/Applications`에 없는 것: AniCraft 0.3.0, MailCraft 0.16.0, MaterialCraft 0.5.0, SolidCraft 0.59.0, TextureCraft 0.7.2. 필요할 때 같은 절차로 설치한다.

## 주의

- `ArtCraft.app`(0.41.1, `ai.artcraft.app`)은 이 시리즈의 Launcher와 별개 번들이다. API 목록에 없어서 이번 업데이트 대상에서 빠졌다.
- 업데이트 전 앱을 종료해야 한다. 실행 중이면 `ditto` 복사가 실패하거나 반쯤 덮인다.
- 앱 실행 스모크 테스트는 이번에 하지 않았다(실행 승인 대기로 중단). 서명·버전만 확인했다.

## 2026-12-16 재확인·업데이트

- `https://api.storyteller.ai/v1/craft_apps/release_info` 는 이제 404 (not found). `https://getartcraft.com/apps` 는 200이지만 릴리스 링크가 GitHub Releases 직행으로 바뀜.
- 그래서 버전 원본을 GitHub `storytold/<repo>` 의 latest release(`gh api repos/storytold/<repo>/releases/latest`)로 바꿈. `gh` 로그인 계정 `TedChang-Lim` 사용.
- 스크립트를 `~/.hermes/scripts/update_craft.py` 로 옮김. 확인만 할 때 `python3 update_craft.py`, 적용할 때 `--apply`. dmg + SHA256SUMS.txt 를 받아 해시 대조 → `hdiutil attach` → `ditto` → quarantine 제거 → `hdiutil detach` → 버전 재확인.
- 4종 갱신(14종 중): ArtCraft Launcher 0.20.8→0.21.0, LightCraft 0.22.0→0.23.0, PhotoCraft 0.24.4→0.24.6, WordCraft 0.20.2→0.21.0. 나머지 10종은 이미 최신(ArtCraft.app 0.41.1 포함).
- 갱신본 4종 모두 TeamIdentifier `DJ6XS33FX8`, quarantine 없음 확인. 앱 실행 스모크 테스트는 안 함.
- CLI 13종도 같은 날 최신으로 맞춤(`~/.hermes/scripts/update_craft_cli.py --apply`). `~/craft-cli/<app>-cli-<ver>-macos-universal` zip+해제본 교체, sha256 검증, `--version` 확인, 이전 버전 zip·폴더 삭제. 결과: cadcraft 0.21.0 · deckcraft 0.20.0 · designcraft 0.22.0 · effectcraft 0.26.0 · figcraft 0.20.0 · filmcraft 0.21.1 · gridcraft 0.20.0 · lightcraft 0.23.0 · pdfcraft 0.23.2 · photocraft 0.24.6 · soundcraft 0.21.0 · vectorcraft 0.25.3 · wordcraft 0.21.0. `~/.local/bin/designcraft-cli` 복사본도 0.22.0으로 갱신. `craft-anything-cli`는 0.7.0이 최신이라 그대로.
- 앱이 없는 anicraft·materialcraft·texturecraft의 CLI는 받지 않음.

## 관련

- [[rea-mcp]] — ArtCraft 12종이 REA 계보와 연결된다는 기록
- [[installed-tools]] — 설치 도구 대장
