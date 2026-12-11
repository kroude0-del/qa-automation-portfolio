# Toolshop 메인 화면 - 01_공통영역 TS 계획

## Application Overview

TC 원본 `tc/Toolshop_메인_TC_20261202.xlsx`의 `01_공통영역` 시트에서 TS 대상만 옮긴 계획이다. 대상은 자동화가 "자동"이고 비고에 "확인 필요"·"테스트 데이터 확보 필요"가 없는 TC 행이다. TC 1행 = 테스트 1개.

**공통 규칙**
- 실행 URL은 `playwright.config.ts`의 baseURL(기본 https://practicesoftwaretesting.com). `page.goto('/')`처럼 상대 경로를 쓴다.
- 테스트 ID 속성은 `data-test`다. `getByTestId('nav-home')`은 `[data-test="nav-home"]`를 찾는다.
- locator 우선순위: getByRole > getByLabel > getByPlaceholder > getByText > getByTestId > CSS. `waitForTimeout` 금지, web-first assertion 사용. 기대 결과마다 assertion 1개 이상.
- 프로젝트: PC(chromium 1280px), MO(webkit 390px, iPhone 12). 같은 테스트를 두 프로젝트에서 실행한다.
- MO에서는 헤더 메뉴(Home, Categories, Contact, Sign in, 언어 선택, 사용자 메뉴)가 "Toggle navigation" 버튼 안에 접혀 있다. 헤더 메뉴를 확인하거나 클릭하기 전에 `tests/main/helpers.ts`의 `openHeaderMenu(page)`를 호출한다(PC에서는 아무 동작도 하지 않음).
- MO에서는 필터 영역(정렬, 가격, 검색, 카테고리, 브랜드, 친환경)이 "Filters" 버튼 안에 접혀 있다. 필터를 쓰거나 확인하기 전에 `openFilters(page)`를 호출한다.
- TC 결과 열이 N/A인 환경은 테스트 맨 앞에서 `skipOn(testInfo, 'MO', '이유')`로 건너뛴다.
- 로그인이 필요한 TC는 `login(page, testInfo)`를 쓴다. 계정은 환경변수 `TOOLSHOP_EMAIL`, `TOOLSHOP_PASSWORD`에서 읽고, 없으면 skip된다. 계정 값을 코드에 쓰지 않는다.
- 테스트 제목은 `[01_공통영역-<No>] <테스트 항목>`, 파일은 `tests/main/01_공통영역-<No>.spec.ts`. describe로 감싸지 않는다.

## Test Scenarios

### 1. 01_공통영역

**Seed:** `tests/seed.spec.ts`

#### 1.1. [01_공통영역-1] 헤더 UI 확인

**File:** `tests/main/01_공통영역-1.spec.ts`

**TC:** 헤더 > 공통 > UI / PC: No Run / MO: No Run

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. 헤더 영역 확인
    - expect: 로고 출력됨

#### 1.2. [01_공통영역-2] 헤더 UI 확인

**File:** `tests/main/01_공통영역-2.spec.ts`

**TC:** 헤더 > 공통 > UI / PC: No Run / MO: N/A / 비고: MO는 햄버거 버튼으로 접힘('05_반응형' 시트 참조)

**Skip:** MO에서 skip (`skipOn(testInfo, 'MO', 'MO는 헤더 메뉴가 햄버거 버튼으로 접힘')`)

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. 헤더 영역 확인
    - expect: Home, Categories, Contact, Sign in 메뉴 출력됨

#### 1.3. [01_공통영역-5] 로고 클릭 이동

**File:** `tests/main/01_공통영역-5.spec.ts`

**TC:** 헤더 > 로고 > 이동 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 문의하기 화면에 진입한 상태
  2. 로고 클릭
    - expect: 메인 화면으로 이동됨

#### 1.4. [01_공통영역-6] Home 클릭 이동

**File:** `tests/main/01_공통영역-6.spec.ts`

**TC:** 헤더 > Home > 이동 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 문의하기 화면에 진입한 상태
  2. Home 클릭
    - expect: 메인 화면으로 이동됨

#### 1.5. [01_공통영역-7] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-7.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: 정렬이 선택 없음 상태로 출력됨

#### 1.6. [01_공통영역-8] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-8.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: 검색어 입력창이 빈 상태로 출력됨

#### 1.7. [01_공통영역-10] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-10.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: 카테고리 필터가 모두 해제된 상태로 출력됨

#### 1.8. [01_공통영역-11] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-11.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: 브랜드 필터가 모두 해제된 상태로 출력됨

#### 1.9. [01_공통영역-12] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-12.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: 친환경 필터가 해제된 상태로 출력됨

#### 1.10. [01_공통영역-13] 메인에서 로고 클릭

**File:** `tests/main/01_공통영역-13.spec.ts`

**TC:** 헤더 > 로고 > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. 로고 클릭
    - expect: "Searched for" 안내 출력되지 않음

#### 1.11. [01_공통영역-14] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-14.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: 정렬이 선택 없음 상태로 출력됨

#### 1.12. [01_공통영역-15] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-15.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: 검색어 입력창이 빈 상태로 출력됨

#### 1.13. [01_공통영역-17] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-17.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: 카테고리 필터가 모두 해제된 상태로 출력됨

#### 1.14. [01_공통영역-18] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-18.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: 브랜드 필터가 모두 해제된 상태로 출력됨

#### 1.15. [01_공통영역-19] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-19.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: 친환경 필터가 해제된 상태로 출력됨

#### 1.16. [01_공통영역-20] 메인에서 Home 클릭

**File:** `tests/main/01_공통영역-20.spec.ts`

**TC:** 헤더 > Home > 초기화 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  2. Home 클릭
    - expect: "Searched for" 안내 출력되지 않음

#### 1.17. [01_공통영역-22] 카테고리 페이지 이동

**File:** `tests/main/01_공통영역-22.spec.ts`

**TC:** 헤더 > Categories > 이동 / PC: No Run / MO: No Run / 비고: 상세 내용은 '카테고리 페이지' 시트 참조

**Steps:**
  1. 사전 조건을 만든다: 1. 카테고리 드롭다운이 열린 상태
  2. 드롭다운 항목 클릭
    - expect: 선택한 카테고리 페이지로 이동됨

#### 1.18. [01_공통영역-23] 문의하기 이동

**File:** `tests/main/01_공통영역-23.spec.ts`

**TC:** 헤더 > Contact > 이동 / PC: No Run / MO: No Run / 비고: 상세 내용은 '문의하기' 시트 참조

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. Contact 클릭
    - expect: 문의하기 화면으로 이동됨

#### 1.19. [01_공통영역-24] 로그인 이동

**File:** `tests/main/01_공통영역-24.spec.ts`

**TC:** 헤더 > Sign in > 이동 / PC: No Run / MO: No Run / 비고: 상세 내용은 '로그인' 시트 참조

**Steps:**
  1. 사전 조건을 만든다: 1. 로그아웃 상태
  2. Sign in 클릭
    - expect: 로그인 화면으로 이동됨

#### 1.20. [01_공통영역-25] 로그인 상태 표시

**File:** `tests/main/01_공통영역-25.spec.ts`

**TC:** 헤더 > Sign in > 로그인 상태 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 로그인한 상태
  2. 헤더 영역 확인
    - expect: Sign in 자리에 사용자 이름 출력됨

#### 1.21. [01_공통영역-26] 로그인 상태 표시

**File:** `tests/main/01_공통영역-26.spec.ts`

**TC:** 헤더 > Sign in > 로그인 상태 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 로그인한 상태
  2. 헤더 영역 확인
    - expect: Sign in 메뉴 출력되지 않음

#### 1.22. [01_공통영역-27] 내 계정 메뉴

**File:** `tests/main/01_공통영역-27.spec.ts`

**TC:** 헤더 > Sign in > 로그인 상태 / PC: No Run / MO: No Run / 비고: 상세 내용은 '내 계정' 시트 참조

**Steps:**
  1. 사전 조건을 만든다: 1. 로그인한 상태
  2. 사용자 이름 클릭
    - expect: 내 계정 메뉴 출력됨

#### 1.23. [01_공통영역-29] 언어 변경

**File:** `tests/main/01_공통영역-29.spec.ts`

**TC:** 헤더 > 언어 선택 > 변경 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 언어가 EN인 상태
  2. 언어 선택 클릭 후 다른 언어 선택
    - expect: 메뉴, 라벨, 버튼, 안내 문구가 즉시 변경됨

#### 1.24. [01_공통영역-31] 언어 변경

**File:** `tests/main/01_공통영역-31.spec.ts`

**TC:** 헤더 > 언어 선택 > 변경 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 언어가 EN인 상태
  2. 언어 선택 클릭 후 다른 언어 선택
    - expect: 상품명은 변경되지 않음

#### 1.25. [01_공통영역-32] 빈 장바구니

**File:** `tests/main/01_공통영역-32.spec.ts`

**TC:** 헤더 > 장바구니 > 노출 조건 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 장바구니가 비어 있는 상태
  2. 헤더 영역 확인
    - expect: 장바구니 아이콘 출력되지 않음

#### 1.26. [01_공통영역-33] 장바구니 1개

**File:** `tests/main/01_공통영역-33.spec.ts`

**TC:** 헤더 > 장바구니 > 노출 조건 / PC: No Run / MO: No Run / 비고: 장바구니 담기는 '상품 상세' 시트 참조

**Steps:**
  1. 사전 조건을 만든다: 1. 장바구니에 상품 1개를 수량 1로 담은 상태
  2. 헤더 영역 확인
    - expect: 장바구니 아이콘 출력됨

#### 1.27. [01_공통영역-34] 장바구니 1개

**File:** `tests/main/01_공통영역-34.spec.ts`

**TC:** 헤더 > 장바구니 > 노출 조건 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 장바구니에 상품 1개를 수량 1로 담은 상태
  2. 헤더 영역 확인
    - expect: 배지에 1 출력됨

#### 1.28. [01_공통영역-35] 수량 합계 표시

**File:** `tests/main/01_공통영역-35.spec.ts`

**TC:** 헤더 > 장바구니 > 배지 / PC: No Run / MO: No Run

**Steps:**
  1. 사전 조건을 만든다: 1. 장바구니에 상품 A 수량 2, 상품 B 수량 1을 담은 상태
  2. 헤더 영역 확인
    - expect: 배지에 3 출력됨

#### 1.29. [01_공통영역-36] 장바구니 이동

**File:** `tests/main/01_공통영역-36.spec.ts`

**TC:** 헤더 > 장바구니 > 이동 / PC: No Run / MO: No Run / 비고: 상세 내용은 '장바구니' 시트 참조

**Steps:**
  1. 사전 조건을 만든다: 1. 장바구니에 상품을 1개 이상 담은 상태
  2. 장바구니 아이콘 클릭
    - expect: 장바구니 화면으로 이동됨

#### 1.30. [01_공통영역-37] 배너 출력

**File:** `tests/main/01_공통영역-37.spec.ts`

**TC:** 배너 > 배너 이미지 > UI / PC: No Run / MO: No Run

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. 배너 영역 확인
    - expect: 배너 이미지 1장 출력됨

#### 1.31. [01_공통영역-38] 배너 클릭

**File:** `tests/main/01_공통영역-38.spec.ts`

**TC:** 배너 > 배너 이미지 > 클릭 / PC: No Run / MO: No Run

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. 배너 이미지 클릭
    - expect: 화면 이동되지 않음

#### 1.32. [01_공통영역-45] 메인 새로고침

**File:** `tests/main/01_공통영역-45.spec.ts`

**TC:** 화면 흐름 > 새로고침 > 새로고침 / PC: No Run / MO: No Run

**Steps:**
  1. 메인 화면(`/`)에 진입한다.
  2. 브라우저 새로고침
    - expect: 메인 화면 출력됨
