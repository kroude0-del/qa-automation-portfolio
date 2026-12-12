// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { TEST_PRODUCTS, addToCart, cartLink, openHeaderMenu } from './helpers';

test('[01_공통영역-34] 장바구니 1개', async ({ page }) => {
  await test.step('사전 조건: 장바구니에 상품 1개를 수량 1로 담은 상태', async () => {
    await addToCart(page, TEST_PRODUCTS.minPrice, 1);
    await page.goto('/');
  });

  // 헤더 영역 확인: 배지에 1 출력됨
  await openHeaderMenu(page);
  await expect(cartLink(page)).toHaveText(/(^|\D)1(\D|$)/);
});
