import { test, expect } from '@playwright/test';

test.use({ storageState: 'state.json' });

test('Flujo completo de compra', async ({ page }) => {
  await page.goto('/inventory.html');
  await page.waitForSelector('[data-test="add-to-cart-sauce-labs-backpack"]', { timeout: 10000 });
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.fill('[data-test="firstName"]', 'Juan');
  await page.fill('[data-test="lastName"]', 'Bravo');
  await page.fill('[data-test="postalCode"]', '110111');
  await page.click('[data-test="continue"]');
  await page.click('[data-test="finish"]');

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});