// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { login, openHeaderMenu } from './helpers';

test('[01_공통영역-27] 내 계정 메뉴', async ({ page }, testInfo) => {
  // 1. 사전 조건: 로그인한 상태
  await login(page, testInfo);
  await page.goto('/');

  // 2. 사용자 이름 클릭
  await openHeaderMenu(page);
  await page.getByTestId('nav-menu').click();
  await expect(page.getByTestId('nav-my-account')).toBeVisible();
});
