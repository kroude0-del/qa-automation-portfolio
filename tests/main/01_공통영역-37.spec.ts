// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test('[01_공통영역-37] 배너 출력', async ({ page }, testInfo) => {
  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');

  // 2. 배너 영역 확인
  await expect(page.getByRole('img', { name: 'Banner' })).toHaveCount(1);
  await expect(page.getByRole('img', { name: 'Banner' })).toBeVisible();
});
