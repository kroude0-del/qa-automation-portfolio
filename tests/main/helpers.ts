import { expect, type Page, type TestInfo } from '@playwright/test';

/** TC 결과 열이 N/A인 프로젝트에서 테스트를 건너뛴다. */
export function skipOn(testInfo: TestInfo, project: 'PC' | 'MO', reason: string) {
  if (testInfo.project.name === project) {
    testInfo.skip(true, `${project} N/A: ${reason}`);
  }
}

/** MO(좁은 화면)에서는 헤더 메뉴가 햄버거 버튼 안에 접혀 있으므로, 메뉴를 쓰기 전에 연다. */
export async function openHeaderMenu(page: Page) {
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  const home = page.getByTestId('nav-home');
  await expect(async () => {
    expect((await toggle.isVisible()) || (await home.isVisible())).toBe(true);
  }).toPass();
  if (await home.isVisible()) return;
  await expect(async () => {
    if (await home.isVisible()) return;
    if ((await toggle.getAttribute('aria-expanded', { timeout: 1000 })) !== 'true') {
      await toggle.click({ timeout: 1000 });
    }
    await expect(home).toBeVisible({ timeout: 1000 });
  }).toPass();
}

/** MO(좁은 화면)에서는 필터 영역이 "Filters" 버튼 안에 접혀 있으므로, 필터를 쓰기 전에 연다. */
export async function openFilters(page: Page) {
  const toggle = page.getByRole('button', { name: 'Filters' });
  const sort = page.getByTestId('sort');
  // 화면 재렌더링 중에는 토글이 잠시 사라질 수 있으므로, 토글 또는 필터 영역이 나타날 때까지 먼저 기다린다. (PC는 sort가 바로 보여 no-op)
  await expect(async () => {
    expect((await toggle.isVisible()) || (await sort.isVisible())).toBe(true);
  }).toPass();
  if (await sort.isVisible()) return;
  await expect(async () => {
    if (await sort.isVisible()) return;
    if ((await toggle.getAttribute('aria-expanded', { timeout: 1000 })) !== 'true') {
      await toggle.click({ timeout: 1000 });
    }
    await expect(sort).toBeVisible({ timeout: 1000 });
  }).toPass();
}

/** 로그인 계정은 저장소에 두지 않고 환경변수로 받는다. 없으면 테스트를 건너뛴다. */
export function loginCredentials(testInfo: TestInfo) {
  const email = process.env.TOOLSHOP_EMAIL;
  const password = process.env.TOOLSHOP_PASSWORD;
  // 공용 데모 계정은 쓰지 않는다. 전용 테스트 계정을 확보하면 환경변수로 넣는다.
  testInfo.skip(!email || !password, '테스트 계정 미확보 (TOOLSHOP_EMAIL / TOOLSHOP_PASSWORD 없음)');
  return { email: email!, password: password! };
}

export async function login(page: Page, testInfo: TestInfo) {
  const { email, password } = loginCredentials(testInfo);
  await page.goto('/auth/login');
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/account/);
}
