// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { logoLink } from './helpers';

test('[01_공통영역-1] 헤더 UI 확인', async ({ page }) => {
  await page.goto('/');

  // 헤더 영역 확인: 로고 출력됨
  await expect(logoLink(page)).toBeVisible();
});
