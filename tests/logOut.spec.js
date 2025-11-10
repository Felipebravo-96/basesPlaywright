import { test, expect } from '@playwright/test';

test('Usuario puede cerrar sesión correctamente???', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});