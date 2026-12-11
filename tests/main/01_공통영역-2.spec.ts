// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { skipOn } from './helpers';

test('[01_공통영역-2] 헤더 UI 확인', async ({ page }, testInfo) => {
  skipOn(testInfo, 'MO', 'MO는 헤더 메뉴가 햄버거 버튼으로 접힘');

  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');

  // 2. 헤더 영역 확인
  await expect(page.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Categories' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
});
