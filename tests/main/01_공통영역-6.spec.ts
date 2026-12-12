// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { expectMainScreen, headerNav, openContactScreen, openHeaderMenu } from './helpers';

test('[01_공통영역-6] Home 클릭 이동', async ({ page }) => {
  await test.step('사전 조건: 문의하기 화면에 진입한 상태 (헤더 메뉴를 쓰지 않고 주소로 연다)', async () => {
    await openContactScreen(page);
  });

  // Home 클릭: 메인 화면으로 이동됨
  await openHeaderMenu(page);
  await headerNav(page).getByRole('link', { name: 'Home', exact: true }).click();
  await expectMainScreen(page);
});
