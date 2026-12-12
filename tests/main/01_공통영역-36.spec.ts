// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { TEST_PRODUCTS, addToCart, cartLink, openHeaderMenu, productCards } from './helpers';

test('[01_공통영역-36] 장바구니 이동', async ({ page }) => {
  await test.step('사전 조건: 장바구니에 상품을 1개 이상 담은 상태', async () => {
    await addToCart(page, TEST_PRODUCTS.minPrice, 1);
    await page.goto('/');
    await expect(productCards(page).first()).toBeVisible();
  });

  // 장바구니 아이콘 클릭: 장바구니 화면으로 이동됨 (도착 화면에 담은 상품이 나오고 상품 목록은 없음)
  await openHeaderMenu(page);
  await cartLink(page).click();
  await expect(page.getByText(TEST_PRODUCTS.minPrice).first()).toBeVisible();
  await expect(productCards(page)).toHaveCount(0);
});
