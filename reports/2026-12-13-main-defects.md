# 2026-12-13 메인 01_공통영역 결함 버전 재실행 (기획서 v0.2)

- 대상: Toolshop `sprint5-with-bugs` (image 2.5), 로컬 Docker (`scripts/toolshop.sh up sprint5-with-bugs`)
- 기준: 기획서 `docs/requirements/toolshop-main-screen-spec-v0.2.pptx`, TC `tc/Toolshop_메인_TC_20261213.xlsx`
- 실행: 01_공통영역 TS 54개 × PC(Linux Chromium 1280) / MO(Linux WebKit 390, 공식 결과), `scripts/test-linux.sh`, 재시도 없음
  - 2회 실행해 108건 모두 같은 결과
- 정상 버전 `sprint5`에서는 같은 TS가 모두 통과 (107 통과, 1 skip: MO N/A)
- TC 반영: `scripts/tc-results.py --target "sprint5-with-bugs, image 2.5"` (01 시트 PC / MO 결과를 이번 실행으로 다시 채움)
- 이전 실행: [2026-12-11-main-defects.md](2026-12-11-main-defects.md) (TS 32개)

## 테스트 데이터 확인

결함 버전에서도 `scripts/toolshop-data.mjs`의 페이지 경계 데이터가 기대대로 조회된다.

| 검색어 | API (`/products/search`) | 화면 |
|---|---|---|
| Ninelot | 9건, 1페이지 | 상품 9개, 페이지 번호 없음 |
| Tenlot | 10건, 2페이지 (9 + 1) | 1페이지 상품 9개, 페이지 1·2 |

## 결과 (01_공통영역)

| 환경 | Pass | Fail | Block | N/A | 합계 |
|---|---|---|---|---|---|
| PC | 19 | 32 | 3 | 0 | 54 |
| MO | 11 | 22 | 20 | 1 | 54 |

01 시트 55행 중 수동 1행은 실행 대상이 아니다.

## 실패 분류

| 분류 | 원인 | 이슈 | PC | MO |
|---|---|---|---|---|
| 제품 결함 의심 | D1 헤더 Contact 메뉴 문구가 "Contakt" | [issues/17](https://github.com/kroude0-del/qa-automation-portfolio/issues/17) | Fail 2, 4, 23 | Fail 4, 23 |
| 제품 결함 의심 | D2 Home 클릭 시 문의하기 화면으로 이동 | [issues/18](https://github.com/kroude0-del/qa-automation-portfolio/issues/18) | Fail 6, 14~20 | Fail 6 |
| 제품 결함 의심 | D3 로그인 후 사용자 이름 자리에 "User Data not found" | [issues/19](https://github.com/kroude0-del/qa-automation-portfolio/issues/19) | Fail 25, 27 | Fail 25, 27 |
| 제품 결함 의심 | D4 헤더에 언어 선택이 없음 | [issues/20](https://github.com/kroude0-del/qa-automation-portfolio/issues/20) | Fail 3, 50, 51, 52 / Block 28, 29, 31 | Fail 3, 50, 51, 52 / Block 28, 29, 31 |
| 제품 결함 의심 | D5 배너 이미지가 없음 | [issues/21](https://github.com/kroude0-del/qa-automation-portfolio/issues/21) | Fail 37, 38, 45 | Fail 37, 38, 45 |
| 제품 결함 의심 | D6 상위 카테고리가 체크박스가 아님 | [issues/22](https://github.com/kroude0-del/qa-automation-portfolio/issues/22) | Fail 10, 47 | |
| 사전 조건 Block | D7 MO에서 필터 영역이 열리지 않음 | [issues/23](https://github.com/kroude0-del/qa-automation-portfolio/issues/23) | | Block 7~20, 46~48 |
| 제품 결함 의심 (새로 발견, 이슈 미등록) | N1 Categories 메뉴에 Other, Special Tools 대신 "UNDEFINED", "Chainsaws" | 없음 | Fail 21 | Fail 21 |
| 제품 결함 의심 (새로 발견, 이슈 미등록) | N2 푸터에 Privacy Policy 링크가 없음 | 없음 | Fail 41, 44 | Fail 41, 44 |
| 제품 결함 의심 (새로 발견, 이슈 미등록) | N3 푸터에 버전 정보가 없음 | 없음 | Fail 54 | Fail 54 |
| 구현 차이 | I1 푸터가 푸터 영역(contentinfo)으로 표시되지 않음. 문구·링크는 있음 | 없음 | Fail 39, 40, 42, 43, 49, 55 | Fail 39, 40, 42, 43, 49, 55 |
| 스크립트 결함 | 없음 | | | |
| 데이터 차이 | 없음 | | | |

- 이번에 새로 실행한 TS(3, 4, 9, 16, 21, 28, 39~44, 46~55) 중 기존 결함 D1~D7에 해당하는 것은 기존 이슈에 연결했다.
  - D1: 4
  - D2: 16
  - D4: 3, 28, 50~52
  - D6: 47
  - D7: 9, 16, 46~48
- 결함·원인 매핑: [defects-main.json](defects-main.json). N·I 항목은 issue가 null이다. 이슈를 등록하지 않았다는 뜻이다.

### 기존 결함(이슈 17~23)에 해당하지 않는 새 실패

| No | 내용 | 영향 TC | 근거 |
|---|---|---|---|
| N1 | 헤더 Categories 드롭다운 항목이 Hand Tools, Power Tools, **UNDEFINED**, **Chainsaws**, Rentals로 나온다. 기획서 v0.2 MAIN-01 (1)은 Hand Tools, Power Tools, Other, Special Tools, Rentals | 01_공통영역-21 (PC, MO) | 카테고리 API에는 "Other"가 있다. 메뉴 표시 문제로 보이며 데이터 차이가 아니다 |
| N2 | 푸터에 Privacy Policy 링크가 없다 | 01_공통영역-41, 44 (PC, MO) | 푸터 문구 전체: "This is a DEMO application (GitHub repo), used for software testing training purpose. \| Banner photo by Barn Images on Unsplash." |
| N3 | 푸터에 버전 정보가 없다 (기획서 v0.2 MAIN-01 (12)) | 01_공통영역-54 (PC, MO) | 화면 어디에도 버전 번호 형태의 문구가 없음 |

### 구현 차이 (I1)

- 결함 버전의 푸터는 `<footer>`가 아니라 일반 `div`라서 푸터 영역(contentinfo)으로 표시되지 않는다.
- TS는 푸터 영역 안에서 문구·링크를 찾는다. 그래서 문구와 링크가 화면에 있어도 대상을 찾지 못해 실패한다.
  - 대상: 데모 안내, GitHub 링크, 배너 사진 출처 링크, 새 탭 이동, 하단 스크롤
  - 링크는 `target="_blank"`라서 새 탭으로 열리는 구조다.
- 기획서는 푸터의 구조(랜드마크)를 정하지 않는다. 그래서 기획서 위반으로 보지 않고 구현 차이로 분류했다.
- 정상 버전에는 푸터 영역이 있다. 결함 버전에 맞춰 TS를 바꾸지 않았다 (healer 규칙).

## 대표 에러 메시지

| 원인 | 에러 |
|---|---|
| D1 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('link', { name: 'Contact', exact: true })` |
| D2 | `expect(locator).toBeVisible() failed — getByRole('link').filter({ hasText: /\$\d+\.\d{2}/ }).first()` |
| D3 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByText('QA Tester')` |
| D4 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('button').filter({ hasText: /^\s*EN\s*$/ })` |
| D5 | `expect(locator).toHaveCount(expected) failed — getByRole('img', { name: /banner/i })` |
| D6 | `expect(locator).not.toBeChecked() failed — getByRole('checkbox', { name: 'Hand Tools', exact: true })` |
| D7 | `사전 조건: … 적용한 상태` 단계에서 `getByRole('combobox')…filter({ has: getByRole('option', { name: 'Name (A - Z)' }) })` 보이지 않음 |
| N1 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('link', { name: 'Other', exact: true })` |
| N2 | `expect(locator).toBeVisible() failed — getByRole('contentinfo').getByRole('link', { name: 'Privacy Policy' })` |
| N3 / I1 | `expect(locator).toContainText(expected) failed — getByRole('contentinfo')`, 새 탭 TS는 `browserContext.waitForEvent: Timeout 10000ms exceeded while waiting for event "page"` |

## trace

- `trace: 'on-first-retry'`이고 재시도 없이 실행해서 trace는 생성되지 않았다.
- 실패별 스크린샷·에러 컨텍스트는 `test-results/main-01_공통영역-<No>--…-<PC|MO>/` (저장소에 넣지 않음)
- 재현할 때는 `scripts/test-linux.sh tests/main/01_공통영역-21 --trace=on`처럼 trace를 켜고 실행한다.
