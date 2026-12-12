// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { applyAllConditions, expectMainScreen, headerNav, openFilters, openHeaderMenu } from './helpers';

test('[01_공통영역-20] 메인에서 Home 클릭', async ({ page }) => {
  await test.step('사전 조건: 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태', async () => {
    await applyAllConditions(page);
  });

  // Home 클릭
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Home', exact: true }).click();
  await expectMainScreen(page);
  await openFilters(page);

  // 기대 결과: "Searched for" 안내 출력되지 않음
  await expect(page.getByText('Searched for')).toBeHidden();
});
