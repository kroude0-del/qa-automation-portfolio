// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { expectMainScreen, footer, logoLink } from './helpers';

test('[01_공통영역-49] 스크롤 시 헤더', async ({ page }) => {
  await page.goto('/');
  await expectMainScreen(page);

  // 화면 하단까지 스크롤
  await footer(page).scrollIntoViewIfNeeded();
  await expect(footer(page)).toBeInViewport();

  // 기대 결과: 헤더가 화면 상단에 고정되지 않음 (스크롤하면 헤더가 화면 밖으로 나감, 기획서 v0.2 MAIN-01 (1))
  await expect(logoLink(page)).not.toBeInViewport();
});
