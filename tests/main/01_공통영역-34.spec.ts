// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-34] 장바구니 1개', async ({ page }, testInfo) => {
  // 1. 사전 조건: 장바구니에 상품 1개를 수량 1로 담은 상태
  await page.goto('/');
  await page.getByTestId('product-name').first().click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // 2. 헤더 영역 확인
  await openHeaderMenu(page);
  await expect(page.getByTestId('cart-quantity')).toBeVisible();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');
});
