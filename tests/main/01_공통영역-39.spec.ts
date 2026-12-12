// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { footer } from './helpers';

test('[01_공통영역-39] 푸터 구성 확인', async ({ page }) => {
  await page.goto('/');

  // 푸터 영역 확인: 데모 안내 문구 출력됨 (기획서 화면 "FOOTER · demo 안내")
  await expect(footer(page)).toContainText(/demo/i);
});
