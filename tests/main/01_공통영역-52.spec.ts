// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { languageButton, languageMenuItem, openHeaderMenu, SUPPORTED_LANGUAGES } from './helpers';

test('[01_공통영역-52] 지원 언어 목록', async ({ page }) => {
  await page.goto('/');

  // 언어 선택 클릭
  await openHeaderMenu(page);
  await languageButton(page).click();

  // 기대 결과: DE, EL, EN, ES, FR, NL, TR 출력됨 (기획서 v0.2 MAIN-01 (1) 지원 언어)
  await expect(page.getByRole('menu').getByRole('menuitem')).toHaveCount(SUPPORTED_LANGUAGES.length);
  for (const code of SUPPORTED_LANGUAGES) {
    await expect(languageMenuItem(page, code)).toBeVisible();
  }
});
