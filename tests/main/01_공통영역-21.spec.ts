// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { CATEGORY_MENU_ITEMS, headerNav, openHeaderMenu } from './helpers';

test('[01_공통영역-21] 드롭다운 열기', async ({ page }) => {
  await page.goto('/');

  // Categories 클릭
  await openHeaderMenu(page);
  await headerNav(page).getByRole('button', { name: 'Categories' }).click();

  // 기대 결과: Hand Tools, Power Tools, Other, Special Tools, Rentals 항목 출력됨 (기획서 v0.2 MAIN-01 (1))
  for (const item of CATEGORY_MENU_ITEMS) {
    await expect(headerNav(page).getByRole('link', { name: item, exact: true })).toBeVisible();
  }
});
