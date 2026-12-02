import { test, expect } from '@playwright/test';

// Login and navigate to checkout before each test
test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('#checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

});


// TC_012 - Checkout with valid information
test('TC_012 - Verify checkout with valid information', async ({ page }) => {

    await page.locator('#first-name').fill('Test');
    await page.locator('#last-name').fill('User');
    await page.locator('#postal-code').fill('623501');

    await page.locator('#continue').click();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await expect(page.locator('.title'))
        .toHaveText('Checkout: Overview');

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

});


// TC_013 - Empty mandatory fields
test('TC_013 - Verify checkout with empty mandatory fields', async ({ page }) => {

    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('First Name is required');

    await expect(page).toHaveURL(/checkout-step-one.html/);

});


// TC_014 - Successful order completion
test('TC_014 - Verify successful order completion', async ({ page }) => {

    await page.locator('#first-name').fill('Test');
    await page.locator('#last-name').fill('User');
    await page.locator('#postal-code').fill('623501');

    await page.locator('#continue').click();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await page.locator('#finish').click();

    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

});