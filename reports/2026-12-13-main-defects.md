# 2026-12-13 메인 01_공통영역 결함 버전 재실행 (기획서 v0.2)

- 대상: Toolshop `sprint5-with-bugs` (image 2.5), 로컬 Docker (`scripts/toolshop.sh up sprint5-with-bugs`)
- 기준: 기획서 `docs/requirements/toolshop-main-screen-spec-v0.2.pptx`, TC `tc/Toolshop_메인_TC_20261213.xlsx`
- 실행: 01_공통영역 TS 54개 × PC(Linux Chromium 1280) / MO(Linux WebKit 390, 공식 결과), `scripts/test-linux.sh`, 재시도 없음
  - 3회 실행해 108건 모두 같은 결과 (재현율 3/3)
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
| PC | 25 | 26 | 3 | 0 | 54 |
| MO | 17 | 16 | 20 | 1 | 54 |

01 시트 55행 중 수동 1행(30번)은 실행 대상이 아니다 (No Run).

## 실패 분류

모든 실패는 제품 결함 의심(D1~D10)과, 그 결함으로 생긴 사전 조건 Block이다. 스크립트 결함·데이터 차이·구현 차이는 남은 것이 없다.

| No | 결함 | 이슈 | 심각도(제안) | PC | MO |
|---|---|---|---|---|---|
| D1 | 헤더 Contact 메뉴 문구가 "Contakt" | [issues/17](https://github.com/kroude0-del/qa-automation-portfolio/issues/17) | Minor | Fail 2, 4, 23 | Fail 4, 23 |
| D2 | Home 클릭 시 문의하기 화면으로 이동 | [issues/18](https://github.com/kroude0-del/qa-automation-portfolio/issues/18) | Major | Fail 6, 14~20 | Fail 6 |
| D3 | 로그인 후 사용자 이름 자리에 "User Data not found" | [issues/19](https://github.com/kroude0-del/qa-automation-portfolio/issues/19) | Major | Fail 25, 27 | Fail 25, 27 |
| D4 | 헤더에 언어 선택이 없음 | [issues/20](https://github.com/kroude0-del/qa-automation-portfolio/issues/20) | Major | Fail 3, 50, 51, 52 / Block 28, 29, 31 | Fail 3, 50, 51, 52 / Block 28, 29, 31 |
| D5 | 배너 이미지가 없음 | [issues/21](https://github.com/kroude0-del/qa-automation-portfolio/issues/21) | Minor | Fail 37, 38, 45 | Fail 37, 38, 45 |
| D6 | 상위 카테고리가 체크박스가 아님 | [issues/22](https://github.com/kroude0-del/qa-automation-portfolio/issues/22) | Major | Fail 10, 47 | |
| D7 | MO에서 필터 영역이 열리지 않음 | [issues/23](https://github.com/kroude0-del/qa-automation-portfolio/issues/23) | Major (Critical에서 변경) | | Block 7~20, 46~48 |
| D8 | 헤더 Categories 메뉴에 Other, Special Tools 대신 "UNDEFINED", "Chainsaws"가 표시됨 | [issues/31](https://github.com/kroude0-del/qa-automation-portfolio/issues/31) | Major | Fail 21 | Fail 21 |
| D9 | 푸터에 개인정보 처리방침(Privacy Policy) 링크가 없음 | [issues/32](https://github.com/kroude0-del/qa-automation-portfolio/issues/32) | Minor | Fail 41, 44 | Fail 41, 44 |
| D10 | 푸터에 버전 정보가 표시되지 않음 | [issues/33](https://github.com/kroude0-del/qa-automation-portfolio/issues/33) | Minor | Fail 54 | Fail 54 |

- 이번에 새로 실행한 TS(3, 4, 9, 16, 21, 28, 39~44, 46~55) 중 기존 결함 D1~D7에 해당하는 것은 기존 이슈에 연결했다.
  - D1: 4
  - D2: 16
  - D4: 3, 28, 50~52
  - D6: 47
  - D7: 9, 16, 46~48
- 결함·TC 매핑: [defects-main.json](defects-main.json)

### 새로 등록한 결함 (D8~D10)

| No | 내용 | 근거 |
|---|---|---|
| D8 | Categories 드롭다운 항목이 Hand Tools, Power Tools, **UNDEFINED**, **Chainsaws**, Rentals로 나온다. 기획서 v0.2 MAIN-01 (1)은 Hand Tools, Power Tools, Other, Special Tools, Rentals | 카테고리 API에는 "Other"가 있다. 메뉴 표시 문제로 보이며 데이터 차이가 아니다 |
| D9 | 푸터에 Privacy Policy 링크가 없다 (기획서 v0.2 MAIN-01 (12)) | 푸터 문구 전체: "This is a DEMO application (GitHub repo), used for software testing training purpose. \| Banner photo by Barn Images on Unsplash." PC·MO 화면 전체(숨김 요소 포함)에서 Privacy Policy 문구·링크 없음 |
| D10 | 푸터에 버전 정보가 없다 (기획서 v0.2 MAIN-01 (12)) | 화면 본문 어디에도 버전 번호 형태의 문구가 없다. 브라우저 탭 제목("… - v5.0 with bugs")에만 있다 |

## 스크립트 결함 수정: 푸터 locator

- **원인**: 처음 실행에서는 TS가 푸터를 푸터 영역(contentinfo, `<footer>`)으로 찾았다.
  - 결함 버전의 푸터는 일반 `div`여서 문구·링크가 있어도 대상을 찾지 못했다.
  - 영향: 39, 40, 42, 43, 49, 55번 실패
  - 처음에는 이를 구현 차이로 분류했다.
- **판단**: 기획서는 푸터의 문구·링크만 정의하고 구조는 정의하지 않는다. 푸터 영역에 의존한 것은 기획서에 없는 근거이므로 스크립트 결함으로 재분류했다.
- **수정**:
  - `tests/main/helpers.ts`의 `footer()`를 기획서의 데모 안내 문구("demo 안내")를 감싼 요소로 찾게 바꿨다.
  - 대상 TS: 39~44, 49, 54, 55번. 이 TS의 expect와 기대값은 바꾸지 않았다.
- **검증**:
  - 정상 버전(Linux): 107 통과, 1 skip
  - 결함 버전: 39, 40, 42, 43, 49, 55번이 통과로 바뀌었다.
  - 41, 44, 54번은 푸터를 찾은 뒤에도 Privacy Policy 링크와 버전 정보가 없어 실패한다 (D9, D10).

## 대표 에러 메시지

| 결함 | 에러 |
|---|---|
| D1 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('link', { name: 'Contact', exact: true })` |
| D2 | `expect(locator).toBeVisible() failed — getByRole('link').filter({ hasText: /\$\d+\.\d{2}/ }).first()` |
| D3 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByText('QA Tester')` |
| D4 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('button').filter({ hasText: /^\s*EN\s*$/ })` |
| D5 | `expect(locator).toHaveCount(expected) failed — getByRole('img', { name: /banner/i })` |
| D6 | `expect(locator).not.toBeChecked() failed — getByRole('checkbox', { name: 'Hand Tools', exact: true })` |
| D7 | `사전 조건: … 적용한 상태` 단계에서 `getByRole('combobox')…filter({ has: getByRole('option', { name: 'Name (A - Z)' }) })` 보이지 않음 |
| D8 | `expect(locator).toBeVisible() failed — getByRole('navigation')…getByRole('link', { name: 'Other', exact: true })` |
| D9 | `expect(locator).toBeVisible() failed — getByText(/demo/i).locator('..').getByRole('link', { name: 'Privacy Policy' })` |
| D10 | `expect(locator).toContainText(expected) failed — getByText(/demo/i).locator('..')` (기대: `/\d+\.\d+/`) |

## trace

- `trace: 'on-first-retry'`이고 재시도 없이 실행해서 trace는 생성되지 않았다.
- 실패별 스크린샷·에러 컨텍스트는 `test-results/main-01_공통영역-<No>--…-<PC|MO>/` (저장소에 넣지 않음)
- 재현할 때는 `scripts/test-linux.sh tests/main/01_공통영역-21 --trace=on`처럼 trace를 켜고 실행한다.
