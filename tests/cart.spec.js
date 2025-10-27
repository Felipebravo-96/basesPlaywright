import { test, expect } from '@playwright/test';

test.use({ storageState: 'state.json' });

test('Agregar 2 productos al carrito y validar total', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.waitForSelector('[data-test="add-to-cart-sauce-labs-backpack"]', { timeout: 10000 });
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await page.locator('.shopping_cart_link').click();

  const items = await page.locator('.cart_item').count();
  expect(items).toBe(2);
});