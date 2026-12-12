// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { expectMainScreen, filterCheckbox, openFilters, search, searchBox, TEST_PRODUCTS } from './helpers';

test('[01_공통영역-46] 조건 적용 후 새로고침', async ({ page }) => {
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

  // 기대 결과: 검색어 입력창이 빈 상태로 출력됨 (기획서 v0.2 정책 2-1 "새로고침 시 조회 조건은 초기화")
  await expect(searchBox(page)).toHaveValue('');
});
