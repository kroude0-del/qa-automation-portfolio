// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { languageButton, openHeaderMenu, productCards, selectOtherLanguage } from './helpers';

test('[01_공통영역-31] 언어 변경', async ({ page }) => {
  const { firstProductName, nameBefore } = await test.step('사전 조건: 언어가 EN인 상태', async () => {
    await page.goto('/');
    const firstProductName = productCards(page).first().getByRole('heading');
    await expect(firstProductName).toBeVisible();
    const nameBefore = (await firstProductName.innerText()).trim();
    await openHeaderMenu(page);
    await expect(languageButton(page)).toBeVisible();
    return { firstProductName, nameBefore };
  });

  // 언어 선택 클릭 후 다른 언어 선택
  await selectOtherLanguage(page);
  await expect(languageButton(page)).toHaveCount(0);

  // 기대 결과: 상품명은 변경되지 않음 (목록 첫 상품의 이름이 언어 변경 전과 같음)
  await expect(firstProductName).toHaveText(nameBefore);
});
