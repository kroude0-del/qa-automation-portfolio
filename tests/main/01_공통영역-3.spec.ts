// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { languageButton, openHeaderMenu } from './helpers';

test('[01_공통영역-3] 헤더 UI 확인', async ({ page }) => {
  await page.goto('/');

  // 헤더 영역 확인: 현재 언어 코드 출력됨 (브라우저 언어 영어 → EN, 기획서 v0.2 MAIN-01 (1))
  await openHeaderMenu(page);
  await expect(languageButton(page)).toBeVisible();
});
