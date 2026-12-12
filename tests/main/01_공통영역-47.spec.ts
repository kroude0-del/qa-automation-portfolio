// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { CATEGORY_NAMES, expectMainScreen, filterCheckbox, openFilters, search, TEST_PRODUCTS } from './helpers';

test('[01_공통영역-47] 조건 적용 후 새로고침', async ({ page }) => {
  await test.step('사전 조건: 검색어와 카테고리 필터를 적용한 상태', async () => {
    await page.goto('/');
    await search(page, TEST_PRODUCTS.minPrice);
    await filterCheckbox(page, 'Hammer').check();
    await expect(filterCheckbox(page, 'Hammer')).toBeChecked();
  });

  // 브라우저 새로고침
  await page.reload();
  await expectMainScreen(page);
  await openFilters(page);

  // 기대 결과: 카테고리 필터가 모두 해제된 상태로 출력됨
  for (const name of CATEGORY_NAMES) {
    await expect(filterCheckbox(page, name)).not.toBeChecked();
  }
});
