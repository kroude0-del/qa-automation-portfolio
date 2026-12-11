// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-22] 카테고리 페이지 이동', async ({ page }, testInfo) => {
  // 1. 사전 조건: 카테고리 드롭다운이 열린 상태
  await page.goto('/');
  await openHeaderMenu(page);
  await page.getByRole('button', { name: 'Categories' }).click();
  await expect(page.getByRole('link', { name: 'Hand Tools' })).toBeVisible();

  // 2. 드롭다운 항목 클릭
  await page.getByRole('link', { name: 'Hand Tools' }).click();
  await expect(page).toHaveURL(/\/category\/hand-tools$/);
});
