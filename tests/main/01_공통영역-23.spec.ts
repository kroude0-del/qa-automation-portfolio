// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-23] 문의하기 이동', async ({ page }, testInfo) => {
  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');

  // 2. Contact 클릭
  await openHeaderMenu(page);
  await page.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});
