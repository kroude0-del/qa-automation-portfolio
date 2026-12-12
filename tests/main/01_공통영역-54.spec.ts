// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { footer } from './helpers';

test('[01_공통영역-54] 푸터 버전 정보', async ({ page }) => {
  await page.goto('/');

  // 푸터 영역 확인: 버전 정보 출력됨 (기획서 v0.2 MAIN-01 (12). 표기 형식은 정의가 없어 버전 번호 형태만 확인)
  await expect(footer(page)).toContainText(/\d+\.\d+/);
});
