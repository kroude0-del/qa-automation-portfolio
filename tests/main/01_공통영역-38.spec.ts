// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test('[01_공통영역-38] 배너 클릭', async ({ page }, testInfo) => {
  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');
  const startUrl = page.url();

  // 2. 배너 이미지 클릭
  await page.getByRole('img', { name: 'Banner' }).click();
  await expect(page).toHaveURL(startUrl);
});
