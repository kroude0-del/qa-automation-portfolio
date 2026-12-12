// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, languageButton, logoLink, openContactScreen, openHeaderMenu } from './helpers';

test('[01_공통영역-4] 다른 화면 헤더 노출', async ({ page }) => {
  await test.step('사전 조건: 문의하기 화면에 진입한 상태', async () => {
    await openContactScreen(page);
  });

  // 헤더 영역 확인: 메인 화면과 같은 헤더 출력됨 (로고, Home, Categories, Contact, Sign in, 언어 선택)
  await openHeaderMenu(page);
  const nav = headerNav(page);
  await expect(logoLink(page)).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Home', exact: true })).toBeVisible();
  await expect(nav.getByRole('button', { name: 'Categories' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Sign in', exact: true })).toBeVisible();
  await expect(languageButton(page)).toBeVisible();
});
