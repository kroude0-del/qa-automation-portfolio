// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { headerNav, languageButton, openHeaderMenu, selectOtherLanguage } from './helpers';

test('[01_공통영역-29] 언어 변경', async ({ page }) => {
  const { englishMenu } = await test.step('사전 조건: 언어가 EN인 상태', async () => {
    await page.goto('/');
    await openHeaderMenu(page);
    await expect(languageButton(page)).toBeVisible();
    const englishMenu = await headerNav(page).getByRole('menubar').innerText();
    return { englishMenu };
  });

  // 언어 선택 클릭 후 다른 언어 선택
  await selectOtherLanguage(page);

  // 기대 결과: 메뉴, 라벨, 버튼, 안내 문구가 즉시 변경됨
  // (지원 언어와 번역 문구는 기획서 미정이라 언어 코드가 EN이 아니게 되고 메뉴 문구가 영어와 달라지는지 확인)
  await expect(languageButton(page)).toHaveCount(0);
  await expect(headerNav(page).getByRole('menubar')).not.toHaveText(englishMenu);
});
