// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { bannerCreditLinks, footer } from './helpers';

test('[01_공통영역-42] 푸터 구성 확인', async ({ page }) => {
  await page.goto('/');

  // 푸터 영역 확인: 배너 사진 출처 링크 출력됨 (기획서 화면 "Banner photo")
  await expect(footer(page)).toContainText(/Banner photo/i);
  await expect(bannerCreditLinks(page).first()).toBeVisible();
});
