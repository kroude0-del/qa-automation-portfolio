// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-6] Home 클릭 이동', async ({ page }, testInfo) => {
  // 1. 사전 조건: 문의하기 화면에 진입한 상태
  await page.goto('/contact');
  await expect(page).toHaveURL(/\/contact$/);

  // 2. Home 클릭
  await openHeaderMenu(page);
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL(/^https?:\/\/[^/]+\/$/);
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
