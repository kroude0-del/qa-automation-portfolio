import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';

/*
 * Locator 원칙 (CLAUDE.md TS 규칙)
 * - 역할 + 기획서의 화면 문구를 먼저 쓴다. data-test, 내부 이름(aria-label)은 마지막 수단.
 * - 이동 확인은 URL이 아니라 도착 화면에 있어야 할 요소로 한다.
 * - 특정 상품이 필요하면 scripts/toolshop-data.mjs가 넣은 테스트 데이터 상품을 이름으로 지정한다.
 */

// ---------------------------------------------------------------- 테스트 데이터 (scripts/toolshop-data.mjs)
export const TEST_PRODUCTS = {
  maxPrice: 'Testdata Maxprice', // $100.00
  minPrice: 'Testdata Minprice', // $10.00
  underOne: 'Testdata Underone', // $0.99
  soldOut: 'Testdata Soldout', // 재고 0
} as const;
/** 전용 테스트 계정의 이름 (first_name + last_name) */
export const TEST_USER_NAME = 'QA Tester';

// ---------------------------------------------------------------- 기획서 문구
/** 기획서 MAIN-01 (6) 카테고리 필터 항목 */
export const CATEGORY_NAMES = [
  'Hand Tools', 'Hammer', 'Hand Saw', 'Wrench', 'Screwdriver', 'Pliers', 'Chisels', 'Measures',
  'Power Tools', 'Grinder', 'Sander', 'Saw', 'Drill',
  'Other', 'Tool Belts', 'Storage Solutions', 'Workbench', 'Safety Gear', 'Fasteners',
];
/** 기획서 MAIN-01 (7) 브랜드 필터 항목 */
export const BRAND_NAMES = ['ForgeFlex Tools', 'MightyCraft Hardware'];
/** 기획서 v0.2 MAIN-01 (1) 헤더 Categories 드롭다운 항목 */
export const CATEGORY_MENU_ITEMS = ['Hand Tools', 'Power Tools', 'Other', 'Special Tools', 'Rentals'];
/** 기획서 v0.2 MAIN-01 (1) 지원 언어 */
export const SUPPORTED_LANGUAGES = ['DE', 'EL', 'EN', 'ES', 'FR', 'NL', 'TR'];

// ---------------------------------------------------------------- 환경
/** TC 결과 열이 N/A인 프로젝트에서 테스트를 건너뛴다. */
export function skipOn(testInfo: TestInfo, project: 'PC' | 'MO', reason: string) {
  if (testInfo.project.name === project) {
    testInfo.skip(true, `${project} N/A: ${reason}`);
  }
}

// ---------------------------------------------------------------- 헤더 (MAIN-01 (1))
/**
 * 헤더 메뉴(Home, Categories, Contact, Sign in)가 있는 내비게이션.
 * MO에서는 메뉴바가 접혀 숨겨져 있어도 찾도록 includeHidden을 쓴다 (영역을 찾는 용도만).
 */
export function headerNav(page: Page): Locator {
  return page.getByRole('navigation').filter({ has: page.getByRole('menubar', { includeHidden: true }) });
}

/** 로고: 헤더에서 이미지가 들어 있는 링크 */
export function logoLink(page: Page): Locator {
  return headerNav(page).getByRole('link').filter({ has: page.getByRole('img') }).first();
}

/** 장바구니: 기획서 화면의 "Cart" (1개 이상 담겼을 때만 노출, 수량 합계 배지) */
export function cartLink(page: Page): Locator {
  // MO에서 헤더가 접혀 있어도 존재 여부와 배지를 확인할 수 있도록 includeHidden
  return headerNav(page).getByRole('link', { name: /cart/i, includeHidden: true });
}

/** 언어 선택: 현재 언어 코드를 보여 주는 헤더 버튼 */
export function languageButton(page: Page, code = 'EN'): Locator {
  return headerNav(page).getByRole('button').filter({ hasText: new RegExp(`^\\s*${code}\\s*$`) });
}

/**
 * MO(좁은 화면)에서는 헤더 메뉴가 햄버거 버튼 안에 접혀 있으므로, 메뉴를 쓰기 전에 연다.
 * 햄버거 버튼은 기획서 문구가 없어 버튼의 접근성 이름("Toggle navigation")을 쓴다 (마지막 수단).
 */
export async function openHeaderMenu(page: Page) {
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  const menubar = headerNav(page).getByRole('menubar', { includeHidden: true });
  await expect(async () => {
    expect((await toggle.isVisible()) || (await menubar.isVisible())).toBe(true);
  }).toPass({ timeout: 10_000 });
  if (await menubar.isVisible()) return;
  await expect(async () => {
    if (await menubar.isVisible()) return;
    if ((await toggle.getAttribute('aria-expanded', { timeout: 1000 })) !== 'true') {
      await toggle.click({ timeout: 1000 });
    }
    await expect(menubar).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 10_000 });
}

/** 언어 메뉴의 항목 (언어 선택 버튼을 누르면 열림) */
export function languageMenuItem(page: Page, code: string): Locator {
  return page.getByRole('menu').getByRole('menuitem').filter({ hasText: new RegExp(`^\\s*${code}\\s*$`) });
}

/** 다른 언어 선택: 기획서 지원 언어 중 EN이 아닌 언어(DE)를 고른다 */
export async function selectOtherLanguage(page: Page, code = 'DE') {
  await languageButton(page).click();
  await languageMenuItem(page, code).click();
}

// ---------------------------------------------------------------- 필터 영역 (MAIN-01 (3)~(8))
/**
 * 정렬: 기획서 정책 2-2의 옵션 "Name (A - Z)"가 있는 드롭다운.
 * MO에서 필터 영역이 접혀 있어도 찾도록 includeHidden을 쓰고, 조작 전에는 openFilters로 연다.
 */
export function sortSelect(page: Page): Locator {
  return page
    .getByRole('combobox', { includeHidden: true })
    .filter({ has: page.getByRole('option', { name: 'Name (A - Z)', includeHidden: true }) });
}

/**
 * 검색: 기획서 MAIN-01 (5)의 "검색어 입력창, 초기화(X), Search 버튼" 중 입력창.
 * 초기화(X) 버튼과 같은 폼에 있는 입력창으로 찾는다. 이 시트(01)는 검색 기능 자체를 다루지 않으므로
 * 검색 실행은 Enter(기획서: "Search 클릭 또는 Enter")로 하고, Search 버튼 문구 확인은 03 시트에 맡긴다.
 */
export function searchBox(page: Page): Locator {
  return page.locator('form').filter({ has: page.getByRole('button', { name: 'X', exact: true }) }).getByRole('textbox');
}

/** 가격 범위 슬라이더의 최소 핸들 (두 핸들 중 첫 번째) */
export function minPriceHandle(page: Page): Locator {
  return page.getByRole('slider').first();
}

/** 가격 범위 슬라이더의 최대 핸들 (두 핸들 중 두 번째) */
export function maxPriceHandle(page: Page): Locator {
  return page.getByRole('slider').last();
}

export function filterCheckbox(page: Page, name: string): Locator {
  return page.getByRole('checkbox', { name, exact: true });
}

/** 지속가능성 필터: 기획서 v0.2 MAIN-01 (8) 라벨 "Show only eco-friendly products" */
export function ecoCheckbox(page: Page): Locator {
  return page.getByRole('checkbox', { name: 'Show only eco-friendly products' });
}

/**
 * MO(좁은 화면)에서는 필터 영역이 접혀 있으므로, 필터를 쓰기 전에 연다.
 * 접기 버튼은 기획서 문구가 없어 화면 문구 "Filters"를 쓴다.
 */
export async function openFilters(page: Page) {
  const toggle = page.getByRole('button', { name: 'Filters' });
  const sort = sortSelect(page);
  await expect(async () => {
    expect((await toggle.isVisible()) || (await sort.isVisible())).toBe(true);
  }).toPass({ timeout: 10_000 });
  if (await sort.isVisible()) return;
  // 열림 상태를 aria-expanded로 알 수 있으면 닫혀 있을 때만 다시 누르고,
  // 속성이 없으면 열고 닫기를 반복하지 않도록 한 번만 누른다.
  let clicked = false;
  await expect(async () => {
    if (await sort.isVisible()) return;
    const expanded = await toggle.getAttribute('aria-expanded', { timeout: 1000 });
    if (expanded === 'false' || (expanded === null && !clicked)) {
      await toggle.click({ timeout: 1000 });
      clicked = true;
    }
    await expect(sort).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 10_000 });
}

export async function search(page: Page, term: string) {
  await openFilters(page);
  await searchBox(page).fill(term);
  await searchBox(page).press('Enter');
  await expect(page.getByText(`Searched for: ${term}`)).toBeVisible();
}

/** 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 모두 적용한 상태로 만든다. */
export async function applyAllConditions(page: Page) {
  await page.goto('/');
  await search(page, TEST_PRODUCTS.minPrice);
  await sortSelect(page).selectOption({ label: 'Name (A - Z)' });
  await maxPriceHandle(page).focus();
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowLeft');
  await filterCheckbox(page, 'Hammer').check();
  await filterCheckbox(page, 'ForgeFlex Tools').check();
  await ecoCheckbox(page).check();
  await expect(sortSelect(page)).not.toHaveValue('');
}

// ---------------------------------------------------------------- 상품 목록 (MAIN-01 (10))
/** 상품 카드: 상품 상세로 가는 링크 중 가격($와 소수점 둘째 자리, 정책 2-3)이 있는 것 */
export function productCards(page: Page): Locator {
  return page.getByRole('link').filter({ hasText: /\$\d+\.\d{2}/ });
}

export function productCard(page: Page, name: string): Locator {
  return productCards(page).filter({ hasText: name });
}

/** 메인 화면에 있어야 할 요소: 상품 카드와 정렬 드롭다운 (MAIN-01 (3)(10)) */
export async function expectMainScreen(page: Page) {
  await expect(productCards(page).first()).toBeVisible();
  await expect(sortSelect(page)).toHaveCount(1);
}

/** 배너 이미지 (MAIN-01 (2), 화면 예시 "BANNER IMAGE") */
export function bannerImage(page: Page): Locator {
  return page.getByRole('img', { name: /banner/i });
}

// ---------------------------------------------------------------- 푸터 (MAIN-01 (12))
/**
 * 푸터: 기획서의 데모 안내 문구("FOOTER · demo 안내 · GitHub · Privacy Policy · Banner photo")를 감싼 영역.
 * 기획서는 푸터의 문구·링크만 정의하고 구조(<footer>, contentinfo 등)는 정의하지 않으므로, 데모 안내 문구를 기준으로
 * 그 문구를 감싼 요소(문구의 바로 위 요소)를 푸터로 본다.
 */
export function footer(page: Page): Locator {
  return page.getByText(/demo/i).locator('xpath=..');
}

/** 배너 사진 출처 링크: 푸터에서 소스 저장소(GitHub)와 개인정보 처리방침(Privacy Policy)이 아닌 링크 */
export function bannerCreditLinks(page: Page): Locator {
  return footer(page).getByRole('link').filter({ hasNotText: /GitHub|Privacy Policy/ });
}

/** 외부 링크를 눌러 새 탭이 열리는지 확인하고, 열린 탭을 돌려준다. 외부 사이트는 응답을 대신 채워 네트워크에 기대지 않는다. */
export async function clickAndExpectNewTab(page: Page, link: Locator): Promise<Page> {
  const context = page.context();
  await context.route((url) => url.origin !== new URL(page.url()).origin, (route) =>
    route.request().resourceType() === 'document'
      ? route.fulfill({ contentType: 'text/html', body: '<html><body>external</body></html>' })
      : route.continue(),
  );
  const [popup] = await Promise.all([context.waitForEvent('page'), link.click()]);
  return popup;
}

// ---------------------------------------------------------------- 범위 밖 화면의 준비 동작
// ---------------------------------------------------------------- 사전 조건 (검증 대상이 아닌 방법으로 만든다)
/*
 * 사전 조건은 검증 대상이 아닌 방법(주소로 바로 열기, API)으로 만든다.
 * 그래야 한 기능의 결함이 그 기능을 쓰지 않는 다른 TC의 사전 조건을 막지 않는다.
 * 검증 단계에서는 URL을 쓰지 않는다 (도착 화면의 요소로 확인).
 * 주소 형식과 토큰 저장 위치는 기획서 항목이 아니고 버전마다 달라서(경로 / 해시, localStorage / sessionStorage)
 * 준비 단계에서만 두 형식을 모두 처리한다.
 */
const API_URL = process.env.TOOLSHOP_API_URL || 'http://localhost:8091';

/** 화면을 주소로 바로 연다. 경로 주소로 열리지 않으면(ready가 안 보이면) 해시 주소로 연다. */
export async function openScreen(page: Page, path: string, ready: Locator) {
  await page.goto(path);
  const opened = await ready.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false);
  if (!opened) {
    await page.goto(`/#${path}`);
  }
  await expect(ready).toBeVisible();
}

/** 사전 조건: 문의하기 화면에 진입한 상태 (헤더 메뉴를 쓰지 않고 주소로 연다) */
export async function openContactScreen(page: Page) {
  await openScreen(page, '/contact', page.getByRole('heading', { name: 'Contact' }));
}

/**
 * 테스트 데이터 상품의 상세 화면을 연다 (상품 상세는 이 시트 범위 밖이라 준비 동작).
 * 메인 목록의 구성·순서(기본 가격 범위, 정렬)와 검색 기능에 의존하지 않도록 API로 상품 ID를 찾아 바로 연다.
 */
export async function openProductDetail(page: Page, productName: string) {
  const res = await page.request.get(`${API_URL}/products/search?q=${encodeURIComponent(productName)}`);
  expect(res.ok()).toBe(true);
  const product = (await res.json()).data.find((p: { name: string }) => p.name === productName);
  expect(product, `test data product "${productName}" (scripts/toolshop-data.mjs)`).toBeTruthy();
  await openScreen(page, `/product/${product.id}`, page.getByRole('button', { name: /add to cart/i }));
  await expect(page.getByText(productName).first()).toBeVisible();
}

/**
 * 상품을 장바구니에 담는다. 상품 상세 화면은 이 TC 범위 밖이라 준비 동작만 helper에 둔다.
 * 수량 입력은 역할(spinbutton)로 찾는다.
 */
export async function addToCart(page: Page, productName: string, quantity = 1) {
  await openProductDetail(page, productName);
  const addButton = page.getByRole('button', { name: /add to cart/i });
  const before = await cartQuantity(page);
  if (quantity !== 1) {
    await page.getByRole('spinbutton').fill(String(quantity));
  }
  await addButton.click();
  // 담기가 반영될 때까지 기다린다: 배지가 이전 합계 + 담은 수량이 됨
  await openHeaderMenu(page);
  await expect(cartLink(page)).toHaveText(badgeText(before + quantity));
}

/** 배지 숫자가 정확히 n인 텍스트 (앞뒤에 다른 숫자가 붙지 않음) */
export function badgeText(n: number): RegExp {
  return new RegExp(String.raw`(^|\D)${n}(\D|$)`);
}

/** 헤더 장바구니 배지의 수량 합계 (장바구니 아이콘이 없으면 0) */
async function cartQuantity(page: Page): Promise<number> {
  const link = cartLink(page);
  if ((await link.count()) === 0) return 0;
  // MO에서는 헤더가 접혀 있어 innerText가 비므로 textContent를 읽는다
  const match = ((await link.textContent()) ?? '').match(/\d+/);
  return match ? Number(match[0]) : 0;
}

/** 로그인 화면의 로그인 버튼 (로그인 화면 도착 확인에도 쓴다) */
export function loginButton(page: Page): Locator {
  return page.getByRole('button', { name: /^\s*(login|sign in)\s*$/i });
}

/** 로그인 계정은 저장소에 두지 않고 환경변수로 받는다. 없으면 테스트를 건너뛴다. */
export function loginCredentials(testInfo: TestInfo) {
  const email = process.env.TOOLSHOP_EMAIL;
  const password = process.env.TOOLSHOP_PASSWORD;
  // 공용 데모 계정은 쓰지 않는다. scripts/toolshop.sh가 실행마다 전용 계정을 만든다.
  testInfo.skip(!email || !password, '테스트 계정 미확보 (TOOLSHOP_EMAIL / TOOLSHOP_PASSWORD 없음)');
  return { email: email!, password: password! };
}

/**
 * 사전 조건: 로그인한 상태. 로그인 화면(UI)을 쓰지 않고 API로 토큰을 받아, 앱이 토큰을 읽는 저장소에 넣는다.
 * 이후 page.goto로 여는 화면은 로그인 상태로 열린다. 로그인에 실패해도 다시 시도하지 않는다.
 */
export async function loginByApi(page: Page, testInfo: TestInfo) {
  const { email, password } = loginCredentials(testInfo);
  const res = await page.request.post(`${API_URL}/users/login`, { data: { email, password } });
  expect(res.ok(), 'API login with the test account').toBe(true);
  const token: string = (await res.json()).access_token;
  expect(token).toBeTruthy();
  await page.addInitScript((value) => {
    localStorage.setItem('auth-token', value);
    sessionStorage.setItem('auth-token', value);
  }, token);
}
