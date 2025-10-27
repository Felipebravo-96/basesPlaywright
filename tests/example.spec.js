// import { test, expect } from '@playwright/test';

// test.describe.parallel('Flujos completos con Playwright', () => {
// //Test Formulario
//   test('Flujo principal: llenar formulario y validar mensaje de éxito', async ({ page }) => {
//     await page.goto('https://demoqa.com/automation-practice-form');
//     await page.getByPlaceholder('First Name').fill('Juan Felipe');
//     await page.getByPlaceholder('Last Name').fill('Bravo Bermudez');
//     await page.getByPlaceholder('Last Name').fill('juan.bravo@itglobers.com');
//     await page.locator('label[for="gender-radio-1"]').click();
//     await page.getByPlaceholder('Mobile Number').fill('3165380823');
//     await page.locator('#subjectsInput').fill('Testing');
//     await page.locator('label[for="hobbies-checkbox-1"]').click({ force: true });
//     await page.locator('label[for="hobbies-checkbox-3"]').click({ force: true });
//     await page.getByPlaceholder('Current Address').fill('Test Test Testing');
//     await page.locator('#submit').click({ force: true });
//     const modal = page.locator('.modal-content');
//     await expect(modal).toBeVisible({ timeout: 10000 });
//     await expect(modal).toContainText('Thanks for submitting the form');
//   });
//   test('Navegar a Playwright y validar título', async ({ page }) => {
//     await page.goto('https://playwright.dev/');
//     await expect(page).toHaveTitle(/Playwright/);
//   });
  
// });

