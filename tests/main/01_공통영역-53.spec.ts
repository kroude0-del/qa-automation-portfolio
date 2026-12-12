// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, openHeaderMenu } from './helpers';

test('[01_공통영역-53] 대여 화면 이동', async ({ page }) => {
  await test.step('사전 조건: 카테고리 드롭다운이 열린 상태', async () => {
    await page.goto('/');
    await openHeaderMenu(page);
    await headerNav(page).getByRole('button', { name: 'Categories' }).click();
  });

  // Rentals 클릭: 대여 화면으로 이동됨 (도착 화면에 "Rentals" 제목이 나옴)
  await headerNav(page).getByRole('link', { name: 'Rentals', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Rentals' })).toBeVisible();
});
