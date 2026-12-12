// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { CATEGORY_NAMES, applyAllConditions, expectMainScreen, filterCheckbox, headerNav, openFilters, openHeaderMenu } from './helpers';

test('[01_공통영역-17] 메인에서 Home 클릭', async ({ page }) => {
  await test.step('사전 조건: 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태', async () => {
    await applyAllConditions(page);
  });

  // Home 클릭
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Home', exact: true }).click();
  await expectMainScreen(page);
  await openFilters(page);

  // 기대 결과: 카테고리 필터가 모두 해제된 상태로 출력됨
  for (const name of CATEGORY_NAMES) {
    await expect(filterCheckbox(page, name)).not.toBeChecked();
  }
});
