# QA 자동화 프로젝트 규칙

## 목적
기획서 → TC → TS(Playwright) → 실행 → 리포트. 학습·포트폴리오용.

## 대상
- 서비스: Practice Software Testing - Toolshop (Web)
- 기획서 기준: https://practicesoftwaretesting.com
- 테스트 실행: https://with-bugs.practicesoftwaretesting.com (의도적 결함 포함 버전)
- 이전 실습(TodoMVC) 파일은 tests/add-todo/, specs/smoke-add-todo.md에 남아 있음. 수정·확장하지 않는다.

## 폴더
- 기획서: docs/requirements/*.pptx (원본 수정은 요청받았을 때만)
- TC 양식: docs/templates/tc-template.xlsx
- TC 원본: tc/<화면>-tc.xlsx
- TS 입력용 계획: specs/<화면>-<영역>.md (TC 중 자동화 대상만 변환)
- TS: tests/<화면>/<시트명>-<No>.spec.ts
- 리포트: reports/<YYYY-MM-DD>-<화면>.md

## 기획서 분석
- 기획서는 pptx를 텍스트·표·도형·노트까지 추출해서 읽는다.
- TC는 기획서만 근거로 작성한다. 실제 사이트를 보고 TC를 만들지 않는다.
- 기획서의 충돌·모호한 부분은 TC 파일의 "00_기획서 리뷰" 시트에 기록한다.
  열: No | 구분(충돌/모호) | 위치 | 내용 | 결정/제안 | 상태

## TC 작성 (xlsx)
- 양식을 복사해서 쓴다. 열:
  No | 대분류 | 중분류 | 소분류 | 테스트 항목 | 사전 조건 | 상세 스텝 | 기대 결과 | 근거 | 유형 | 자동화 | PC | MO | BTS | 비고 | 테스터 | 날짜
- TC 식별: 시트명 + No (예: 03_검색·필터-12)
- 근거: 화면설계서 번호 (MAIN-01 (6), 정책 2-1, 예외 처리, 화면 흐름, 오픈 이슈 #n)
- 유형: 정상 / 예외 / 경계값. 자동화: 자동 / 부분 / 수동
- 결과 열 PC / MO 초기값은 No Run. 종합 시트 집계가 모든 TC 시트를 참조하게 한다.
- 스타일
  - 대분류 = 화면 영역, 중분류 = 구성 요소, 소분류 = 동작 유형
  - 테스트 항목은 짧은 명사구 (UI 확인, 정렬 적용, 필터 조합, 결과 없음 안내)
  - 사전 조건은 "1. ~인 상태"로 번호를 붙인다
  - 상세 스텝은 짧게 (~ 확인, ~ 클릭, ~ 입력 후 Enter)
  - 기대 결과는 한 행에 하나. "~ 출력됨 / 출력되지 않음 / ~로 이동됨 / ~순으로 정렬됨"
  - 같은 스텝의 기대 결과가 여럿이면 행을 나누고 위와 같은 칸은 비운다 (셀 병합 안 함)
  - 다른 화면은 진입까지만 쓰고 비고에 "상세 내용은 ~ 화면 TC 참조"
- 근거 없는 기대 결과는 쓰지 않는다. 비고에 "확인 필요(리뷰 No.n)"
- 응답 조작이 필요한 케이스(서버 오류, 로딩, 이미지 실패)는 비고에 "TS에서 route로 응답 조작"

## TS
- 자동화 "자동"인 TC만 TS로 만든다. TS 제목은 "[시트명-No] 테스트 항목"
- locator: getByRole > getByLabel > getByPlaceholder > getByText > getByTestId > CSS
- waitForTimeout 금지, web-first assertion 사용. 기대 결과마다 assertion 1개 이상
- PC = chromium 1280px, MO = webkit 390px 프로젝트로 실행

## healer
- locator와 대기 방식만 고친다. expect와 기대값은 바꾸지 않는다.
- 기대 결과와 실제가 다르면 테스트를 고치지 않고 "제품 결함 의심"으로 리포트한다.

## 실행 결과와 리포트
- 실행 결과를 TC 파일의 PC / MO 열에 Pass / Fail / Block / N/A로 반영하고, Fail은 비고에 요약
- 리포트: 시트별 결과, 실패 분류(제품 결함 의심 / 스크립트 결함 / 기획 모호), 에러 메시지, trace 경로

## Git
- main에 직접 push하지 않는다. 작업은 브랜치 → PR.
- 커밋 전에 토큰·계정 정보가 없는지 확인한다.
