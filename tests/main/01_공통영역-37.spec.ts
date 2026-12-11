// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { bannerImage } from './helpers';

test('[01_공통영역-37] 배너 출력', async ({ page }) => {
  await page.goto('/');

  // 배너 영역 확인: 배너 이미지 1장 출력됨
  await expect(bannerImage(page)).toHaveCount(1);
  await expect(bannerImage(page)).toBeVisible();
});
