// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-35] 수량 합계 표시', async ({ page }, testInfo) => {
  // 1. 사전 조건: 장바구니에 상품 A 수량 2, 상품 B 수량 1을 담은 상태
  await page.goto('/');
  await page.getByTestId('product-name').first().click();
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');
  await page.goto('/');
  await page.getByTestId('product-name').nth(1).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('3');

  // 2. 헤더 영역 확인
  await openHeaderMenu(page);
  await expect(page.getByTestId('cart-quantity')).toBeVisible();
  await expect(page.getByTestId('cart-quantity')).toHaveText('3');
});
