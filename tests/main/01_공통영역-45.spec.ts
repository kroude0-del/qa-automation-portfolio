// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { bannerImage, expectMainScreen } from './helpers';

test('[01_공통영역-45] 메인 새로고침', async ({ page }) => {
  await page.goto('/');
  await expectMainScreen(page);

  // 브라우저 새로고침: 메인 화면 출력됨 (상품 목록, 정렬, 배너)
  await page.reload();
  await expectMainScreen(page);
  await expect(bannerImage(page)).toBeVisible();
});
