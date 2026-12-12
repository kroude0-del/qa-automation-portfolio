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

  // 언어 선택 클릭 후 다른 언어(지원 언어 중 DE) 선택
  await selectOtherLanguage(page);

  // 기대 결과: 메뉴, 라벨, 버튼, 안내 문구가 즉시 변경됨
  // (번역 문구는 기획서에 없어서, 언어 코드가 DE로 바뀌고 메뉴 문구가 영어와 달라지는지 확인)
  await expect(languageButton(page, 'DE')).toBeVisible();
  await expect(headerNav(page).getByRole('menubar')).not.toHaveText(englishMenu);
});
