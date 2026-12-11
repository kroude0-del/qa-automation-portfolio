// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test('[01_공통영역-45] 메인 새로고침', async ({ page }, testInfo) => {
  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');

  // 2. 브라우저 새로고침
  await page.reload();
  await expect(page).toHaveURL(/^https?:\/\/[^/]+\/$/);
  await expect(page.getByRole('img', { name: 'Banner' })).toBeVisible();
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
