// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { TEST_PRODUCTS, addToCart, cartLink, openHeaderMenu } from './helpers';

test('[01_공통영역-35] 수량 합계 표시', async ({ page }) => {
  await test.step('사전 조건: 장바구니에 상품 A 수량 2, 상품 B 수량 1을 담은 상태', async () => {
    await addToCart(page, TEST_PRODUCTS.minPrice, 2);
    await addToCart(page, TEST_PRODUCTS.maxPrice, 1);
    await page.goto('/');
  });

  // 헤더 영역 확인: 배지에 3 출력됨
  await openHeaderMenu(page);
  await expect(cartLink(page)).toHaveText(/(^|\D)3(\D|$)/);
});
