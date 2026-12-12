// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect, type Page } from '@playwright/test';
import { footer } from './helpers';

test('[01_공통영역-44] 개인정보 처리방침 이동', async ({ page }) => {
  await page.goto('/');

  // 개인정보 처리방침 링크 클릭: 개인정보 처리방침 페이지로 이동됨
  // 도착 화면: 본문에 "Privacy Policy"(기획서 화면 문구)가 들어간 문단이 있음.
  // 같은 탭·새 탭 여부는 기획서에 정의가 없어 열려 있는 모든 탭에서 찾는다.
  const privacyContent = (p: Page) => p.getByRole('paragraph').filter({ hasText: 'Privacy Policy' }).first();
  await footer(page).getByRole('link', { name: 'Privacy Policy' }).click();
  await expect
    .poll(async () => {
      for (const p of page.context().pages()) {
        if (await privacyContent(p).isVisible()) return true;
      }
      return false;
    }, { timeout: 10_000 })
    .toBe(true);
});
