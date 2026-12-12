// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { applyAllConditions, expectMainScreen, logoLink, maxPriceHandle, minPriceHandle, openFilters } from './helpers';

test('[01_공통영역-9] 메인에서 로고 클릭', async ({ page }) => {
  await test.step('사전 조건: 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태', async () => {
    await applyAllConditions(page);
  });

  // 로고 클릭
  await logoLink(page).click();
  await expectMainScreen(page);
  await openFilters(page);

  // 기대 결과: 가격 범위가 최초 선택 범위 1 ~ 100으로 출력됨 (기획서 v0.2 정책 2-3)
  await expect(minPriceHandle(page)).toHaveAttribute('aria-valuenow', '1');
  await expect(maxPriceHandle(page)).toHaveAttribute('aria-valuenow', '100');
});
