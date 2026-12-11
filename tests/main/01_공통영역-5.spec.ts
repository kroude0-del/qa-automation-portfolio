// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { expectMainScreen, headerNav, logoLink, openHeaderMenu } from './helpers';

test('[01_공통영역-5] 로고 클릭 이동', async ({ page }) => {
  // 사전 조건: 문의하기 화면에 진입한 상태 (헤더 Contact 메뉴로 이동)
  await page.goto('/');
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible();

  // 로고 클릭: 메인 화면으로 이동됨
  await logoLink(page).click();
  await expectMainScreen(page);
});
