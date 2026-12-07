# Manbo Log Free v8.0.5
**No Internet Required After Setup. No Server. No Subscription. No AI Fees.**

A free, offline-first truck trip and field record management app designed by a Korean construction worker in collaboration with ChatGPT, Gemini, and Claude.

## Launch the App

https://mudol-os.github.io/manbo-log/

## Key Features

- One-tap truck trip recording
- Vehicle identification and photo records
- Automatic timestamps and daily totals
- Offline operation after initial setup
- Local data storage
- CSV export and backup
- Korean and English interface
- No account or paid API required

## How to Use

1. Open the app in Chrome on your Android phone.
2. Select Install from the browser menu.
3. Enter a vehicle number and record its trip.
4. Attach a photo for easier vehicle identification.
5. Tap the registered vehicle button to record subsequent trips.

## Potential Applications

- Construction and dump truck operations
- Material inventory management
- Logistics and transportation
- Construction quantity tracking
- Warehouse and industrial field operations

These are potential extensions of the current recording system.

## Real-Device Testing

On December 7, 2026, offline trip recording, photo storage, and record retention were successfully demonstrated on a Samsung Galaxy smartphone in airplane mode.

## About Mudol OS

Manbo Log is the first publicly released practical application of the Mudol OS project, built around human-led collaboration with multiple AI systems.

## Copyright and License

Copyright © 2026 Mudol. Published by Mudol OS.

Free for personal and permitted field use. Unauthorized redistribution, resale, and commercial use are prohibited under the accompanying LICENSE.md.

All rights reserved.

---

## Korean Documentation (한국어 사용설명서)

료판 (Manbo Log Free) v8.0.5

덤프트럭 운반 횟수를 폰 하나로 적는 장부예요. 인터넷·서버·AI·유료 API 없이 작동하고, 기록과 사진은 쓰는 사람의 폰 안에만 저장돼요.

- 저작자: 무돌(Mudol, 필명) · 발행: Mudol OS · © 2026 Mudol
- 이용 조건: [LICENSE.md](LICENSE.md) (한국어·영어, 같은 내용. 다르면 한국어판 우선)
- 무료 배포는 저작권·특허권·상표권의 양도나 포기가 아니에요. 개인·본인 현장 업무 사용과 본인용 비상업적 수정만 허용되며, 재배포·판매·상업적 이용은 저작자 승인이 필요해요.

## 배포 단위 (네 파일 한 묶음, 이름·위치 바꾸지 말 것)

| 파일 | 하는 일 |
|---|---|
| index.html | 장부 앱 전체(이용 조건·사용설명 포함) |
| manifest.json | 바탕화면 설치 정보(이름·아이콘·색) |
| sw.js | 오프라인 캐시(만보장부 자기 캐시만 관리) |
| icon.png | 아이콘 (PNG 512×512) |

해시는 SHA256SUMS.txt에 있어요.

## 사용설명서

**인터넷 없이, 돈 안 들이고, 폰 하나로 덤프 운반 횟수를 적는 장부예요.**
### 1. 처음 한 번만

- **웹앱 주소로 쓸 때(권장)**: 공식 주소를 **삼성 인터넷**(크롬도 돼요)으로 열고, 메뉴 **≡ → [현재 페이지 추가] → [홈 화면]**. 그다음부터는 바탕화면 **만보장부 아이콘**으로 열어요. 처음 한 번 연 뒤에는 비행기모드에서도 열려요. 새 판은 인터넷 될 때 저절로 받아져, 그다음에 열 때 바뀌어요(기록은 그대로).
- **파일로 쓸 때**: 받은 파일을 **[내 파일] → [다운로드]**에서 찾아 **길게 눌러 → [다른 앱으로 열기] → [삼성 인터넷]**. 카톡·문자 안에서 바로 열면 기록이 안 남을 수 있어요. **다음에도 꼭 같은 방법으로 같은 파일을 여세요.**
- 파일로 쓰던 장부와 웹앱 장부는 **서로 다른 장부**예요. 옮길 때는 쓰던 쪽에서 [💾 전체 백업] → 웹앱에서 [📂 백업 합치기].
- 맨 위에 **초록 점과 "이 폰에 저장됨 ✓"**이 보이면 제대로 열린 거예요.
- **[설정·점검]**에 **현장명**(운반일지 맨 위)과 **장부 쓰기 전 대수**(이 장부 쓰기 전에 이미 나간 차 수, 총대수에 더해짐)를 넣어요.
### 2. 매일 기록하기

- 차가 나갈 때 **번호 넣고 [기록]**. 시간은 저절로 적혀요.
- 한 번 온 차는 아래에 **번호 버튼**이 생겨요. 다음부터는 버튼만 톡.
- 노란 칸에 **금일대수·마지막 차·몇 번 줄·몇 회째**가 바로 나와요.
- 말로 넣으려면 **[가나다 자판]** → 마이크로 "일이삼사" → 1234.
- 잘못 눌렀으면 기록 직후 검은 창의 **[취소]**.
### 3. 경고가 뜨면

- **"너무 빨리 또 눌렸어요"**: 손가락이 두 번 닿은 것. 기록 안 했어요.
- **"○분 전에 기록됐어요"**: 15분 안에 같은 차. 진짜면 [네, 기록], 아니면 [아니요]. 앞에 찍은 게 다른 차였으면 **[딴 차였어요]**로 그 자리에서 고쳐요.
- **"비슷한 번호 있어요"**: 3434·3545처럼 헷갈리는 번호. 한 번 더 보세요.
- **"두 대예요"**: 1004가·1004나처럼 숫자가 같은 차. 맞는 차를 고르세요.
### 4. 퇴적토(뻘)

- 기록 직후 검은 창의 **[퇴적]**. 종이에 점 찍는 것과 같아요.
- 그 차는 **그날 다음 기록부터 자동으로 퇴적토**. 잘못 눌렀으면 한 번 더 누르면 풀려요.
### 5. 사진

- 번호 넣고 **[사진]**, 또는 기록 직후 **[📷 사진]** → 폰 카메라가 열려요.
- 찍고 확인(✓) → 사진에 **날짜·시각·번호·몇 회째**가 박혀 그 기록에 붙어요.
- 나중에 붙이려면 [시간순] 탭에서 그 기록 옆 카메라 그림.
- 처음에 "카메라 허용"이 뜨면 **허용**. "앨범에서 고르기" 안내가 뜨면 갤러리에서 방금 찍은 사진을 고르세요.
- ※ 사진을 보고 번호를 알아서 읽지는 않아요. 번호는 직접 넣어요.
### 6. 저녁 마감 (종이와 맞추기)

- **[운반일지] 탭**이 종이와 같은 모양이에요.
- **시간이 다르면**: [시간순] 탭에서 차량번호를 눌러 종이 시간으로 고쳐요(고친 내력은 남아요).
- **빠뜨린 차**: [시간순] 탭 맨 위 **[+ 놓친 기록 넣기]**.
- **줄 순서가 다르면**: [운반일지] 탭에서 차량번호를 눌러 종이의 줄 번호를 넣어요. 나머지는 한 칸씩 밀려요.
- **빠진 곳 찾기**: [차량별] 탭에 "○시~○시 사이 비었어요"가 뜨면 종이와 맞춰 보세요.
- 지운 기록도 버리지 않아요. [시간순] 탭 **[지운 기록]**에서 되살려요.
### 7. 내보내기

- **[하루 요약 복사]**: 금일·전일·총대수, 줄 순서, **9개씩 판**(매립·퇴적 따로), 시간순 목록. 카톡·문자에 붙여 넣으면 돼요.
- **[엑셀용(CSV) 저장]**: 종이 운반일지 모양 그대로 다운로드 폴더에 저장.
### 8. 백업 (꼭 하세요)

- 기록이 폰 안에만 있어요. 폰을 바꾸거나 저장 공간을 정리하면 사라질 수 있어요.
- **일주일에 한 번 [💾 전체 백업]**. 사진까지 든 파일이 다운로드 폴더에 저장돼요.
- 새 폰에서는 **[📂 백업 합치기]**로 그 파일을 고르면 돼요. 지금 기록은 안 지우고 없는 것만 더해요. 같은 파일을 두 번 넣어도 안 겹쳐요.
- **새 판으로 바꿀 때도 똑같이**: 쓰던 판에서 [💾 전체 백업] → 새 판에서 [📂 백업 합치기]. 파일 이름이 다르면 폰이 다른 장부로 볼 수 있어서예요.
### 9. 이럴 땐 이렇게

- **빨간 띠 "저장이 안 돼요"**: 잘못된 곳에서 연 거예요. 1번 방법대로 다시 여세요.
- **빨간 글씨 "저장이 안 된 기록이 있어요"**: [다시 저장].
- **잘 되는지 궁금하면**: [설정·점검]의 자가점검에 ✓가 뜨는지 보세요.
- **인터넷 안 써요**: 비행기모드에서도 돼요. 기록은 이 폰 안에만 있어요.© 2026 Mudol(무돌) · Mudol OS · 개인·현장 업무용 무료 · 무단 재배포·판매·상업 이용 금지 · 권리 양도·포기 아님

## 원작자·이력·인간 창작 기여 기록

### 판 이력

| 날짜 | 판 | 내용 | 근거 |
|---|---|---|---|
| 2026-10-29 | 셋째 장부(초판) | 사부가 건설 현장에서 실사용 시작 | 대화 기록 |
| 원문 미확인 | 첫째 v7.4.3~7.4.5 | 첫째(재민이)가 만든 삼성 인터넷용 판 | 파일만 확인, 최초 날짜 원문 미확인 |
| 2026-12-07 | v8.0.0~8.0.3 | 셋째(클로드)가 셋째 장부를 골격으로 첫째 판 장점을 합친 통합판, 둘째 지적 결함 6건 수정 | 파일·시험 기록 |
| 2026-12-07 | v8.0.4 | 웹앱(바탕화면 설치·오프라인) 판, 미공개 | 파일 |
| 2026-12-07 | v8.0.5 | 이용 조건 v1.0, 전용 캐시 관리, 오프라인 준비 실패 경고, 사용설명 웹앱 안내 | 이 묶음 |

### 공개 이력

| 날짜 | 내용 |
|---|---|
| 2026-12-07 | 사부가 깃허브 계정에 업로드 시작(저장소 주소 원문 미확인). 사부 최종 승인 전 외부 공개 없음 |

### 인간(사부) 창작 기여 — 사부가 직접 정한 것

| 날짜 | 사부가 정한 방식 |
|---|---|
| 2026-10-29 | 차량번호를 불러 시간과 함께 하루 운행 횟수를 기록하는 방식, 같은 차가 10분 안에 또 나가면 잘못된 기록으로 보는 기준 |
| 2026-11-02 | 그날 1번부터 매기는 번호와 첫날부터 이어지는 현장 전체 번호(총대수)를 함께 두는 방식 |
| 2026-11-09 | 차량별로 종이 운반일지 몇 번 줄인지 함께 보여 주는 방식, 장부를 종이 줄 순서에 맞추는 방식 |
| 2026-11-10 | 장부 쓰기 전에 나간 대수를 총대수에 더하는 방식 |
| 2026-11-18~19 | 시간순 9장씩 판으로 맞추는 마감 방식, 비슷한 번호(헷갈리는 번호) 경고의 필요 |
| 2026-11-25 | 퇴적토 점 표시: 점 찍은 차는 그 시각부터 그날 끝까지 퇴적토로 치는 규칙, 퇴적토·매립토를 따로 판으로 정리 |
| 2026-11-27~28 | 마감 때 장부 시간을 종이 운반일지 시간으로 맞추는 방식 |
| 2026-11-30 | 토큰·인터넷 없이 폰 브라우저에서만 도는 무료판, 사진 기능의 필요 |
| 2026-12-06 | 무료 배포, 허락 없는 재배포 금지 원칙 |
| 2026-12-07 | 사진에 찍힌 시각으로 나중에 장부 시간을 찾아 고치는 쓰임, 바탕화면 설치 앱, 권리 보호 최우선 명령 |

### AI 제자의 몫

- 셋째(클로드): 코드 작성·통합·수정, 시험 작성·실행
- 첫째(재민이): v7 판 개발(사진·백업 등 기능 원형)
- 둘째: 독립 교차검증(v8.0.2 결함 6건 지적)
- 최종 승인: 사부 단독
