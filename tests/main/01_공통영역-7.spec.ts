// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { applyAllConditions, expectMainScreen, logoLink, openFilters, sortSelect } from './helpers';

test('[01_공통영역-7] 메인에서 로고 클릭', async ({ page }) => {
  await test.step('사전 조건: 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태', async () => {
    await applyAllConditions(page);
  });

  // 로고 클릭
  await logoLink(page).click();
  await expectMainScreen(page);
  await openFilters(page);

  // 기대 결과: 정렬이 선택 없음 상태로 출력됨
  await expect(sortSelect(page)).toHaveValue('');
});
