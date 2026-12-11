// spec: specs/main-01_공통영역.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';
import { openFilters, openHeaderMenu } from './helpers';

test('[01_공통영역-17] 메인에서 Home 클릭', async ({ page }, testInfo) => {
  // 1. 사전 조건: 정렬, 검색어, 가격 범위, 카테고리, 브랜드, 친환경 필터를 적용한 상태
  await page.goto('/');
  await openFilters(page);
  await page.getByRole('textbox', { name: 'Search' }).fill('pliers');
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');
  await expect(page.getByTestId('search-caption')).toContainText('Searched for');
  await page.getByRole('combobox', { name: 'sort' }).selectOption('name,asc');
  await page.getByRole('slider', { name: 'ngx-slider-max' }).focus();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await page.getByRole('checkbox', { name: 'Hammer' }).check();
  await page.getByRole('checkbox', { name: 'ForgeFlex Tools' }).check();
  await page.getByRole('checkbox', { name: 'Show only eco-friendly products' }).check();
  await expect(page.getByRole('combobox', { name: 'sort' })).toHaveValue('name,asc');

  // 2. Home 클릭
  await openHeaderMenu(page);
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page.getByTestId('search-caption')).toBeHidden();
  await openFilters(page);
  await expect(
    page.getByRole('group', { name: 'Categories' }).first().getByRole('checkbox', { checked: true }),
  ).toHaveCount(0);
});
