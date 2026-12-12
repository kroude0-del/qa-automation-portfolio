// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, loginByApi, openHeaderMenu } from './helpers';

test('[01_공통영역-26] 로그인 상태 표시', async ({ page }, testInfo) => {
  await test.step('사전 조건: 로그인한 상태 (API로 로그인)', async () => {
    await loginByApi(page, testInfo);
    await page.goto('/');
  });

  // 헤더 영역 확인: Sign in 메뉴 출력되지 않음
  await openHeaderMenu(page);
  await expect(headerNav(page).getByRole('link', { name: 'Sign in', exact: true })).toHaveCount(0);
});
