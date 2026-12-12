// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, loginButton, openHeaderMenu } from './helpers';

test('[01_공통영역-24] 로그인 이동', async ({ page }) => {
  await test.step('사전 조건: 로그아웃 상태 (새 브라우저 컨텍스트)', async () => {
    await page.goto('/');
  });

  // Sign in 클릭: 로그인 화면으로 이동됨 (도착 화면의 로그인 버튼)
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Sign in', exact: true }).click();
  await expect(loginButton(page)).toBeVisible();
});
