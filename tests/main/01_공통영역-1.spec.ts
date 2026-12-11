// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test('[01_공통영역-1] 헤더 UI 확인', async ({ page }, testInfo) => {
  // 1. 메인 화면(`/`)에 진입한다.
  await page.goto('/');

  // 2. 헤더 영역 확인
  await expect(page.getByRole('link', { name: 'Practice Software Testing - Toolshop' })).toBeVisible();
});
