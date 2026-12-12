// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { cartLink, expectMainScreen, openHeaderMenu } from './helpers';

test('[01_공통영역-32] 빈 장바구니', async ({ page }) => {
  await test.step('사전 조건: 장바구니가 비어 있는 상태 (새 브라우저 컨텍스트)', async () => {
    await page.goto('/');
    await expectMainScreen(page);
  });

  // 헤더 영역 확인: 장바구니 아이콘 출력되지 않음
  await openHeaderMenu(page);
  await expect(cartLink(page)).toHaveCount(0);
});
