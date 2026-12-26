---
type: note
created: 2026-12-11
updated: 2026-12-26
sources:
  - /Users/tedchanglimchangsik/초보프로젝트/orders/memomind-one-2026-12-11/order-summary.md
  - /Users/tedchanglimchangsik/초보프로젝트/orders/memomind-one-2026-12-11/memomind-order-confirmation.jpg
  - /Users/tedchanglimchangsik/초보프로젝트/memomind-one-dev/plugin-open-platform/README.md
  - https://discord.gg/h2kHkQZq98
aliases: [MemoMind One, 메모마인드 원, ME594952, CF8YIL50W]
trust: checked
---

# MemoMind One (Nomad) 구매 및 개발자 계정 기록 (2026-12-11)

> **팀 공유 원칙:** 마스터님께는 매우 큰 투자(약 65만 원대)이므로, 8인 정예팀(해나·AG·루나·코코·지호·미모·K·엘라) 전원은 본 건의 배송 추적·통관·카드 청구 확인·수령 후 Developer Workbench 활용까지 최우선으로 지원한다.

## 주문 핵심 요약
- **주문 번호:** `#ME594952` (Gmail 주문 확인 메일 기준)
- **체크아웃 확인 코드:** `#CF8YIL50W` (결제 완료 화면 기준)
- **주문 일시:** `2026-12-11 00:36 KST` (`Thu, 10 Dec 2026 15:36:07 UTC`)
- **주문 상태:** 주문 확인됨 (배송 준비 중)

## 상품 및 액세서리 계획
- **상품명:** `MemoMind One - Standard` × 1
- **프레임 / 렌즈 옵션:** 노마드 (`Nomad`) / `Non-Prescription Lenses` (시력 교정 없음)
- **선글라스 클립온:** 공식 클립온 미추가 (추후 `Nomad` 규격 `렌즈 가로 54mm / 세로 41mm / 브릿지 16.1mm / 프레임 폭 137.5mm`에 맞는 비편광 웨이페어러형 호환 클립온 별도 구매 예정)
- **컨트롤 링:** 공식 링 대신 블루투스 HID 지원 호환 터치/리모컨 링(1만 원대) 별도 구매 예정

## 결제 및 할인 내역
- **정가:** `₩899,000`
- **적용 할인:** `KR-DEVELOPER DISCOUNT-30DAYS` (`-₩251,413`)
- **스토어 최종 결제 금액:** **`₩647,587 KRW`** (`Standard` 무료배송, 한국 관세·부가세 포함 안내, 세금 `₩0`)
- **결제 수단:** 현대카드 Visa (끝자리 `1710`, 해외 일시불)
- **현대카드 해외 원화결제 승인 금액:** **`654,125원`** (가맹점명 `SP MEMOMIND`, `12/11 00:36` 승인 — 스토어 표기 대비 `+6,538원` / 약 `1.01%` 차이는 해외 원화결제 국제 브랜드 수수료에 따른 정상 차이)

## 개발자 계정 및 화이트리스트
- **승인 계정:** `nanal737@gmail.com` (`2026-12-03` MemoMind Developer Discount Program 승인)
- **Developer Workbench 화이트리스트:** 기기 수령 및 활성화 완료 시 `nanal737@gmail.com` 계정이 화이트리스트에 자동 등록될 예정 (등록 완료 시 확인 메일 발송 예정)
- **출고 일정 참고 (`developer@memo-mind.com` 2026-12-10 회신):** 모든 프레임은 순차 배치 출고되며, **Nomad** 프레임은 생산량 제한으로 Gotham·Archive 대비 출고가 다소 느릴 수 있음

## 배송 및 통관 정보
- **수령인 / 연락처:** `Changsik Lim` / `+82 10 3574 8771` (`010-3574-8771`)
- **배송 주소 & 청구 주소:**
  - 우편번호: `26320`
  - 주소: `강원도 Wonju-si 155 Hyeonchung-ro, Yeongjin 2-cha Apt Ga-dong 404-ho, 대한민국`
- **개인통관고유부호:** `P721156931304` (결제 직전 `추가 정보`란 입력 확인)

## 수령 · 개발 연결 완료 (2026-12-26)

- **수령 완료:** 마스터님이 12-26 안경을 실제로 쓰고 개발 연결까지 완료함을 직접 확인함.
- **개발 도구 설치 (공식 배포):**
  - 저장소: `memomind-open/plugin-open-platform` (공식 GitHub) → `~/초보프로젝트/memomind-one-dev/plugin-open-platform`에 클론 (약 149MB)
  - **MemoMind Plugin Studio** (macOS Universal DMG)를 `/Applications/MemoMind Plugin Studio.app`에 설치·실행 확인
  - 빌드 선행 조건 설치: `ninja`(Homebrew) + 전용 venv에 `PyNaCl` (GlassSDK 소스 암호화에 필요)
  - 예제 빌드 완료: 휴대폰용 `.mmpkg` 18종, 안경용 `.gmp` 22종 — `./build.py` exit 0 확인
- **실기 검증 완료:**
  - 연결 경로 `컴퓨터(Studio) → 휴대폰(같은 와이파이 LAN, QR) → 안경(블루투스)` 실증
  - `GM Web Bridge v2` (글라스 전용)는 빈 화면이 정상 (휴대폰 플러그인 미선택 시 그릴 내용 없음)
  - `GM Snake v2`를 실제 안경 화면에서 실행 확인 — 개발자 연결 완성. 종료는 안경 버튼 길게 누르기(2초 카운트다운, 손을 떼면 취소) 후 원래 대시보드로 복귀 확인
- **화이트리스트:** 개발자 승인 계정 `nanal737@gmail.com`으로 Studio 로그인·QR 설치 성공 → 화이트리스트 등록 및 실기 연결이 실제로 됨을 확인 (12-11의 "예정"에서 "완료"로 갱신)
- **Discord 커뮤니티 가입 완료 (12-26):**
  - 공식 서버 `Memomind` (초대 `https://discord.gg/h2kHkQZq98`, 멤버 3,484명·온라인 337명 실측) 가입, 닉네임 `ted_AI`
  - 한국어 채널: `#한국어-korean` (대화방), `#dev-자료실` (개발 자료방) — `LOCAL COMMUNITIES` 카테고리
  - `dev-자료실` 공유 사례: `passdacom/MemoLocalTrans` — 인터넷 불안정 환경용 오프라인 통역 앱 (GitHub)
  - 크롬 권한 창(`이 기기의 다른 앱 및 서비스에 액세스`)은 **차단**이 정답 — 웹 가입·로그인에 불필요 (지호가 처음에 "허용"이라 잘못 안내했다가 두 번째 화면 확인 후 정정함)
- **운영 메모 (다른 에이전트용):** 마스터님 맥은 듀얼 모니터. 기본 `screencapture`는 왼쪽(내장) 화면만 찍히니, 두 번째 화면은 `screencapture -x -D 2`로 찍을 것. 디스코드 등 작업 화면이 두 번째 화면에 있는 경우가 많음.
- **남은 할 일:** 수령 완료로 통관 부가세 53,390원 환급 티켓 `[GXKGL6-0495VW]`(Lewis) 회신·청구 여부 확인 (12-22 정리 문서 기준 다음 단계, 실시 여부는 12-26 기준 미확인)

## 증빙 자료 경로
- 전체 화면 캡처: `/Users/tedchanglimchangsik/초보프로젝트/orders/memomind-one-2026-12-11/memomind-order-confirmation.jpg`
- 상세 주문 요약: `/Users/tedchanglimchangsik/초보프로젝트/orders/memomind-one-2026-12-11/order-summary.md`
