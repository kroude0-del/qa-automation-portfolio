// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { languageButton, openHeaderMenu } from './helpers';

test.use({ locale: 'ko-KR' });

test('[01_공통영역-51] 기본 언어(미지원 언어)', async ({ page }) => {
  // 사전 조건: 브라우저 언어가 한국어(ko-KR)인 상태 (test.use locale)
  await page.goto('/');

  // 헤더 영역 확인: 언어 코드 EN 출력됨 (기획서 v0.2 MAIN-01 (1) "기본 언어는 브라우저 언어, 미지원이면 EN")
  await openHeaderMenu(page);
  await expect(languageButton(page, 'EN')).toBeVisible();
});
