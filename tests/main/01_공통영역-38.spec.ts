// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { bannerImage, expectMainScreen } from './helpers';

test('[01_공통영역-38] 배너 클릭', async ({ page }) => {
  await page.goto('/');
  await expect(bannerImage(page)).toBeVisible();

  // 배너 이미지 클릭: 화면 이동되지 않음 (메인 화면 요소가 그대로 있음)
  await bannerImage(page).click();
  await expectMainScreen(page);
  await expect(bannerImage(page)).toBeVisible();
});
