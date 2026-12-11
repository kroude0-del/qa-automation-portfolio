import { test, expect } from '@playwright/test';

test('seed', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Practice Software Testing - Toolshop' })).toBeVisible();
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
