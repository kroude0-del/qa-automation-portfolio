// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { languageButton, openHeaderMenu, selectOtherLanguage } from './helpers';

test('[01_공통영역-28] 언어 변경', async ({ page }) => {
  await test.step('사전 조건: 언어가 EN인 상태', async () => {
    await page.goto('/');
    await openHeaderMenu(page);
    await expect(languageButton(page)).toBeVisible();
  });

  // 언어 선택 클릭 후 다른 언어(지원 언어 중 DE) 선택
  await selectOtherLanguage(page, 'DE');

  // 기대 결과: 선택한 언어 코드 출력됨
  await expect(languageButton(page, 'DE')).toBeVisible();
});
