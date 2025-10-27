import { test, expect } from '@playwright/test';

test('Usuario bloqueado no puede entrar', async ({ page }) => {
  await page.goto('/');
  await page.fill('#user-name', 'locked_out_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]'))
    .toContainText('Sorry, this user has been locked out.');
});