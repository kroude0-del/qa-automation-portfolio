// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, openHeaderMenu } from './helpers';

test('[01_공통영역-23] 문의하기 이동', async ({ page }) => {
  await page.goto('/');

  // Contact 클릭: 문의하기 화면으로 이동됨
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();
});
