// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { TEST_USER_NAME, headerNav, loginByApi, openHeaderMenu } from './helpers';

test('[01_공통영역-27] 내 계정 메뉴', async ({ page }, testInfo) => {
  await test.step('사전 조건: 로그인한 상태 (API로 로그인)', async () => {
    await loginByApi(page, testInfo);
    await page.goto('/');
  });

  // 사용자 이름 클릭: 내 계정 메뉴 출력됨 (메뉴 항목은 '내 계정' 시트 범위)
  await openHeaderMenu(page);
  const userName = headerNav(page).getByRole('button', { name: TEST_USER_NAME });
  await userName.click();
  await expect(
    headerNav(page).getByRole('menuitem').filter({ has: page.getByRole('button', { name: TEST_USER_NAME }) }).getByRole('list'),
  ).toBeVisible();
});
