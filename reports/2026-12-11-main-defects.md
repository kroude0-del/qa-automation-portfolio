# Toolshop 메인 화면 — 결함 버전 제품 결함 의심 목록 (2026-12-11)

- 대상: Toolshop 결함 포함 버전 `sprint5-with-bugs` (Docker 이미지 태그 2.5, `scripts/toolshop.sh up sprint5-with-bugs`)
- 기준: 화면설계서 v0.1 (`docs/requirements/toolshop-main-screen-spec-v0.1.pptx`), TC `tc/Toolshop_메인_TC_20261211.xlsx`
- 실행: 01_공통영역 TS 32개 × PC(chromium 1280px) / MO(webkit 390px, Linux 공식 이미지 `scripts/test-linux.sh`), 재시도 없이 3회 실행해 같은 결과 (재현율 3/3)
- 정상 버전 `sprint5`에서는 같은 TS가 모두 통과 (65 통과, 1 skip: MO N/A)
- BTS: GitHub Issues (라벨 `defect` + 환경 `PC` / `MO`). 심각도는 제안값이다
- TC 반영: `scripts/tc-results.py`로 TC 파일 PC / MO / BTS / 비고 칸에 기입

## 요약

| 구분 | 수 |
|---|---:|
| 고유 결함 (01 시트 TS로 확인) | **7** |
| 영향 TC (고유 TC 번호) | **22** — 기대 결과에서 실패 15, 사전 조건 Block만 7 |
| 실패한 실행 (TC × PC/MO) | **38** — 기대 결과 실패 22, 사전 조건 Block 16 |
| 참고: 화면에서 관찰했으나 TS로 확인하지 않은 결함 | 4 |

- **기대 결과 실패**: 테스트가 TC의 기대 결과를 확인하는 단계에서 실패한 것.
- **사전 조건 Block**: 다른 결함 때문에 TS의 사전 조건 단계(`test.step('사전 조건: …')`)에서 실패해 스텝까지 가지 못한 것. 스텝 단계에서 실패하면 Fail로 본다.

| No | 결함 | 이슈 | 심각도(제안) | 영향 TC (기대 결과 실패) | 영향 TC (Block) | PC | MO |
|---|---|---|---|---|---|:-:|:-:|
| D1 | 헤더 Contact 메뉴 문구가 "Contakt" | [issues/17](https://github.com/kroude0-del/qa-automation-portfolio/issues/17) | Minor | 2, 23 | | O | O |
| D2 | Home 클릭 시 메인이 아니라 문의하기 화면으로 이동 | [issues/18](https://github.com/kroude0-del/qa-automation-portfolio/issues/18) | Major | 6, 14, 15, 17, 18, 19, 20 | | O | O |
| D3 | 로그인 후 사용자 이름 자리에 "User Data not found" | [issues/19](https://github.com/kroude0-del/qa-automation-portfolio/issues/19) | Major | 25, 27 | | O | O |
| D4 | 헤더에 언어 선택이 없음 | [issues/20](https://github.com/kroude0-del/qa-automation-portfolio/issues/20) | Major | | 29, 31 | O | O |
| D5 | 배너 이미지가 없음 | [issues/21](https://github.com/kroude0-del/qa-automation-portfolio/issues/21) | Minor | 37, 38, 45 | | O | O |
| D6 | 상위 카테고리(Hand Tools 등)가 체크박스가 아님 | [issues/22](https://github.com/kroude0-del/qa-automation-portfolio/issues/22) | Major | 10 | | O | (Block) |
| D7 | MO에서 필터 영역이 열리지 않음 | [issues/23](https://github.com/kroude0-del/qa-automation-portfolio/issues/23) | Major (Critical에서 변경) | | 7, 8, 10~15, 17~20 | — | O |

- D2의 14~20번은 PC에서 기대 결과 실패, MO에서는 D7 때문에 사전 조건 Block이다. 6번은 PC·MO 모두 기대 결과 실패.
- 27번은 사용자 이름 메뉴를 여는 스텝에서, 29번은 "언어가 EN인 상태" 사전 조건에서 실패한다. 그래서 27번은 Fail, 29·31번은 Block이다.
- D6은 PC에서 확인했다. MO는 D7 때문에 필터 영역을 열지 못해 확인하지 못했다.

## 결함 상세

### D1. 헤더 Contact 메뉴 문구가 "Contakt"
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/17 (Minor)
- **영향 TC**: 01_공통영역-2 (PC, MO는 N/A), 01_공통영역-23 (PC, MO)
- **재현 절차**
  1. 메인 화면에 진입한다 (MO는 햄버거 버튼으로 헤더 메뉴를 연다).
  2. 헤더 메뉴 문구를 확인한다.
- **기대 결과 / 근거**: 헤더에 Home, Categories, Contact, Sign in 메뉴가 출력됨 — 화면설계서 MAIN-01 (1) "Contact: 문의하기로 … 이동"
- **실제 결과**: 세 번째 메뉴가 "Contakt"로 출력됨. "Contact" 메뉴를 찾을 수 없음

### D2. Home 클릭 시 메인이 아니라 문의하기 화면으로 이동
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/18 (Major)
- **영향 TC**: 01_공통영역-6 (PC, MO), 14, 15, 17, 18, 19, 20 (PC)
- **재현 절차**
  1. 문의하기 화면(또는 메인 화면)에 진입한다.
  2. 헤더의 Home을 클릭한다.
- **기대 결과 / 근거**: 메인 화면으로 이동됨, 메인에서 누르면 조회 조건이 초기화된 메인이 출력됨 — MAIN-01 (1) "로고·Home: 메인으로 이동. 메인에서 누르면 조회 조건이 초기화된 메인을 다시 불러온다"
- **실제 결과**: 문의하기 화면이 출력됨 (Home 링크의 이동 대상이 문의하기 화면). 상품 목록이 나오지 않음
- 참고: 로고 클릭(5, 7~13번)은 메인으로 정상 이동한다

### D3. 로그인 후 사용자 이름 자리에 "User Data not found"
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/19 (Major)
- **영향 TC**: 01_공통영역-25, 27 (PC, MO)
- **재현 절차**
  1. 전용 테스트 계정(이름 QA Tester)으로 로그인한다.
  2. 메인 화면에서 헤더를 확인한다.
- **기대 결과 / 근거**: Sign in 자리에 사용자 이름이 출력됨 — MAIN-01 (1) "로그인 상태에서는 Sign in 자리에 사용자 이름 노출, 클릭 시 내 계정 메뉴"
- **실제 결과**: Sign in 자리에 "User Data not found"가 출력됨. 27번은 사용자 이름으로 된 메뉴가 없어 사용자 이름 클릭 스텝을 진행할 수 없음
- 참고: Sign in 메뉴가 사라지는 것(26번)은 정상

### D4. 헤더에 언어 선택이 없음
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/20 (Major)
- **영향 TC (Block)**: 01_공통영역-29, 31 (PC, MO)
- **재현 절차**
  1. 메인 화면에 진입한다.
  2. 헤더에서 현재 언어 코드(EN)를 보여 주는 언어 선택을 찾는다.
- **기대 결과 / 근거**: 현재 언어 코드가 출력되고, 언어를 바꾸면 메뉴·라벨·버튼·안내 문구가 즉시 바뀜 — MAIN-01 (1) "언어 선택: 현재 언어 코드 노출. 변경 시 … 즉시 바뀐다"
- **실제 결과**: 헤더에 언어 선택이 없음. 언어 변경 TC를 진행할 수 없음

### D5. 배너 이미지가 없음
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/21 (Minor)
- **영향 TC**: 01_공통영역-37, 38, 45 (PC, MO)
- **재현 절차**
  1. 메인 화면에 진입한다 (45번은 진입 후 새로고침).
  2. 헤더 아래 배너 영역을 확인한다.
- **기대 결과 / 근거**: 배너 이미지 1장이 출력됨 — MAIN-01 (2) "서비스 대표 이미지 1장 고정 노출"
- **실제 결과**: 배너 이미지가 없음 (메인 화면의 상품 목록과 정렬은 정상 출력)

### D6. 상위 카테고리가 체크박스가 아님
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/22 (Major)
- **영향 TC**: 01_공통영역-10 (PC)
- **재현 절차**
  1. 메인 화면의 카테고리 필터(By category)를 확인한다.
- **기대 결과 / 근거**: 상위·하위 카테고리가 들여쓰기 된 체크박스로 출력됨 — MAIN-01 (6) "상위·하위 카테고리를 들여쓰기 된 체크박스로 노출"
- **실제 결과**: 상위 카테고리(Hand Tools 등)가 체크박스 없이 글자로만 출력됨. 하위 카테고리(Hammer 등)는 체크박스. 10번의 "카테고리 필터가 모두 해제된 상태" 확인에서 상위 카테고리 체크박스를 찾지 못해 실패
- 이 결함은 03_검색·필터 시트(카테고리 필터 UI)의 범위이기도 하다

### D7. MO에서 필터 영역이 열리지 않음
- **이슈**: https://github.com/kroude0-del/qa-automation-portfolio/issues/23 (Major, Critical에서 변경)
- **영향 TC (Block)**: 01_공통영역-7, 8, 10~15, 17~20 (MO)
- **재현 절차**
  1. MO(화면 너비 390px)에서 메인 화면에 진입한다.
  2. "Filters" 버튼을 누른다.
- **기대 결과 / 근거**: 필터 영역(정렬, 가격 범위, 검색, 카테고리, 브랜드, 친환경)이 상품 목록 위에 출력되어 사용할 수 있음 — 반응형(Mobile) "필터 영역은 상품 목록 위로 쌓는다"
- **실제 결과**: 버튼을 눌러도 필터 영역이 나오지 않음. 버튼이 여는 대상 영역(`#filters`)이 화면에 없음. 조회 조건을 적용하는 사전 조건을 만들 수 없어 초기화 TC가 Block

## 참고: 화면에서 관찰했으나 TS로 확인하지 않은 결함
원인 조사 중 화면 스냅샷으로 본 것이다. 01 시트 TS의 확인 대상이 아니어서 결함 수에 넣지 않았고 이슈로 등록하지 않았다. 해당 시트의 TS를 만들 때 확인한다.

| 관찰 | 위치 | 기획서 |
|---|---|---|
| 검색 버튼 문구가 "Serch" | 메인 검색 영역 (03_검색·필터) | MAIN-01 (5) "Search 버튼" |
| 정렬 제목이 "Sorth" | 메인 정렬 영역 (02_정렬·가격) | 화면설계서 화면 "Sort" |
| 로그인 화면의 비밀번호 입력란이 일반 입력칸(textbox)으로 노출 | 로그인 화면 ('로그인' 시트) | 메인 화면설계서 범위 밖 |
| 관련 상품 제목이 "Reltded products" | 상품 상세 화면 ('상품 상세' 시트) | 메인 화면설계서 범위 밖 |

## 결함이 아닌 차이 (참고)
- 결함 버전은 해시 주소(`/#/contact`)를 쓰고, 토큰을 sessionStorage에 저장한다. 기획서에 정의가 없는 구현 방식이라 결함으로 보지 않았다. TS는 사전 조건에서만 두 방식을 처리한다.
- 결함 버전의 시드 브랜드명이 "Brand name 1 ~ N"이다. 실행 환경 데이터 차이라서 테스트 데이터 스크립트로 기획서 브랜드를 맞췄다 (`00_기획서 리뷰` 29번).
