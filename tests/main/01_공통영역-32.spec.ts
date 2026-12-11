// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-32] 빈 장바구니', async ({ page }, testInfo) => {
  // 1. 사전 조건: 장바구니가 비어 있는 상태
  await page.goto('/');

  // 2. 헤더 영역 확인
  await openHeaderMenu(page);
  await expect(page.getByRole('link', { name: 'cart', exact: true })).toBeHidden();
});
