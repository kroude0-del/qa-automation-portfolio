// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, openHeaderMenu } from './helpers';

test('[01_공통영역-22] 카테고리 페이지 이동', async ({ page }) => {
  await test.step('사전 조건: 카테고리 드롭다운이 열린 상태', async () => {
    await page.goto('/');
    await openHeaderMenu(page);
    await headerNav(page).getByRole('button', { name: 'Categories' }).click();
  });

  // 드롭다운 항목 클릭: 선택한 카테고리 페이지로 이동됨 (도착 화면에 선택한 카테고리 이름이 제목으로 나옴)
  await headerNav(page).getByRole('link', { name: 'Hand Tools' }).click();
  await expect(page.getByRole('heading', { name: /Hand Tools/ })).toBeVisible();
});
