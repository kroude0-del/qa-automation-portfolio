// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { footer } from './helpers';

test('[01_공통영역-41] 푸터 구성 확인', async ({ page }) => {
  await page.goto('/');

  // 푸터 영역 확인: 개인정보 처리방침 링크 출력됨 (기획서 화면 "Privacy Policy")
  await expect(footer(page).getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
});
