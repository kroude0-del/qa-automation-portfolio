// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { bannerCreditLinks, clickAndExpectNewTab, expectMainScreen } from './helpers';

test('[01_공통영역-55] 배너 사진 출처 이동', async ({ page }) => {
  await page.goto('/');
  await expectMainScreen(page);

  // 배너 사진 출처 링크 클릭: 새 탭에서 배너 사진 출처 페이지 열림 (외부 링크는 새 탭)
  const popup = await clickAndExpectNewTab(page, bannerCreditLinks(page).first());
  await expect(popup.locator('body')).toBeVisible();
  await expectMainScreen(page);
});
