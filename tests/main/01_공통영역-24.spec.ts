// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-24] 로그인 이동', async ({ page }, testInfo) => {
  // 1. 사전 조건: 로그아웃 상태
  await page.goto('/');

  // 2. Sign in 클릭
  await openHeaderMenu(page);
  await page.getByRole('link', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/auth\/login$/);
});
