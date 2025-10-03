import { test, expect } from '@playwright/test';
const cred=require('../tests/credentials')
test('test E2E 01', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click({
    modifiers: ['ControlOrMeta']
  });
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Srishti');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Khandelwar');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('461775');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="checkout-complete-container"]')).toBeVisible();
  await page.locator('[data-test="back-to-products"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

test('test E2E 02', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill(cred.lastname);
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill(cred.postalCode);
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Error: First Name is required');
});


test('test E2E 03', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill(cred.firstname);
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill(cred.lastname);
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('$61775');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').press('ArrowLeft');
  await page.locator('[data-test="postalCode"]').fill('461775');
  await page.locator('[data-test="continue"]').click();
  await expect(page.getByText('$29.99')).toBeVisible();
  await expect(page.getByText('$9.99')).toBeVisible();
  await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();
  await expect(page.locator('[data-test="tax-label"]')).toBeVisible();
  await expect(page.locator('[data-test="total-label"]')).toBeVisible();
});
test('test E2E 04', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill(cred.firstname);
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill(cred.lastname);
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill(cred.postalCode);
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="cancel"]').click();
  await expect(page.getByText('Swag Labs')).toBeVisible();
  await expect(page.locator('[data-test="secondary-header"]')).toBeVisible();
});