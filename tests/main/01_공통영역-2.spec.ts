// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, skipOn } from './helpers';

test('[01_공통영역-2] 헤더 UI 확인', async ({ page }, testInfo) => {
  skipOn(testInfo, 'MO', 'MO는 헤더 메뉴가 햄버거 버튼으로 접힘');
  await page.goto('/');

  // 헤더 영역 확인: Home, Categories, Contact, Sign in 메뉴 출력됨
  const nav = headerNav(page);
  await expect(nav.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
  await expect(nav.getByRole('button', { name: 'Categories' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Sign in', exact: true })).toBeVisible();
});
