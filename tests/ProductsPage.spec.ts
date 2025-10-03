import { test, expect } from '@playwright/test';
const cred=require('../tests/credentials')


test('test product 01', async ({ page }) => {
  await page.goto(cred.sitelink);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Backpackcarry.' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bike LightA red' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bolt T-ShirtGet' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Fleece JacketIt\'s' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs OnesieRib snap' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Test.allTheThings() T-Shirt (' }).nth(1)).toBeVisible();
});


test('test product 02', async ({ page }) => {
  await page.goto(cred.sitelink);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Backpackcarry.' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bike LightA red' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bolt T-ShirtGet' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Fleece JacketIt\'s' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs OnesieRib snap' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Test.allTheThings() T-Shirt (' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
});

test('test prodoct 03', async ({ page }) => {
  await page.goto(cred.sitelink);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Backpackcarry.' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bike LightA red' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Bolt T-ShirtGet' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Fleece JacketIt\'s' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs OnesieRib snap' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Test.allTheThings() T-Shirt (' }).nth(1)).toBeVisible();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
});

test('test product 04', async ({ page }) => {
  await page.goto(cred.sitelink);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  await expect(page.getByText('$7.99')).toBeVisible();
  await expect(page.getByText('$9.99')).toBeVisible();
  await expect(page.getByText('$15.99').first()).toBeVisible();
  await expect(page.getByText('$15.99').nth(1)).toBeVisible();
  await expect(page.getByText('$29.99')).toBeVisible();
  await expect(page.getByText('$49.99')).toBeVisible();
});

test('test product 05', async ({ page }) => {
  await page.goto(cred.sitelink);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(cred.username);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(cred.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="item-4-img-link"]')).toBeVisible();
  await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  await expect(page.getByText('carry.allTheThings() with the')).toBeVisible();
  await expect(page.getByText('$29.99')).toBeVisible();
  await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();
  await expect(page.locator('[data-test="inventory-list"] div').filter({ hasText: 'Sauce Labs Backpackcarry.' }).nth(1)).toBeVisible();
});