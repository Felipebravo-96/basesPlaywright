import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/inventory.html');
  if (await page.isVisible('#login-button')) {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.context().storageState({ path: 'state.json' });
  }
});