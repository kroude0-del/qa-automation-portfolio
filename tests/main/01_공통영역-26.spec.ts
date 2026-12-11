// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { login, openHeaderMenu } from './helpers';

test('[01_공통영역-26] 로그인 상태 표시', async ({ page }, testInfo) => {
  // 1. 사전 조건: 로그인한 상태
  await login(page, testInfo);
  await page.goto('/');

  // 2. 헤더 영역 확인
  await openHeaderMenu(page);
  await expect(page.getByTestId('nav-menu')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeHidden();
});
