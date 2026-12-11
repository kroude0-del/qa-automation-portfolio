// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openHeaderMenu } from './helpers';

test('[01_공통영역-29] 언어 변경', async ({ page }, testInfo) => {
  // 1. 사전 조건: 언어가 EN인 상태
  await page.goto('/');
  await openHeaderMenu(page);
  await expect(page.getByRole('button', { name: 'Select language' })).toHaveText(/EN/);

  // 2. 언어 선택 클릭 후 다른 언어 선택
  await page.getByRole('button', { name: 'Select language' }).click();
  await page.getByTestId('lang-de').click();
  await openHeaderMenu(page);
  await expect(page.getByRole('button', { name: 'Select language' })).toHaveText(/DE/);
  await expect(page.getByRole('link', { name: 'Start', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Kontakt' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Einloggen' })).toBeVisible();
});
