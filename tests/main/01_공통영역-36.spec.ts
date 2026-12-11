// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-36] 장바구니 이동', async ({ page }, testInfo) => {
  // 1. 사전 조건: 장바구니에 상품을 1개 이상 담은 상태
  await page.goto('/');
  await page.getByTestId('product-name').first().click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // 2. 장바구니 아이콘 클릭
  await openHeaderMenu(page);
  await page.getByRole('link', { name: 'cart', exact: true }).click();
  await expect(page).toHaveURL(/\/checkout$/);
});
