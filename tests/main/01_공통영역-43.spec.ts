// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { clickAndExpectNewTab, expectMainScreen, footer } from './helpers';

test('[01_공통영역-43] 소스 저장소 이동', async ({ page }) => {
  await page.goto('/');
  await expectMainScreen(page);

  // 소스 저장소 링크 클릭: 새 탭에서 소스 저장소 페이지 열림 (기획서 v0.2 MAIN-01 (12) "외부 링크는 새 탭으로 연다")
  const popup = await clickAndExpectNewTab(page, footer(page).getByRole('link', { name: /GitHub/ }));
  await expect(popup.locator('body')).toBeVisible();
  // 원래 탭은 메인 화면 그대로
  await expectMainScreen(page);
});
