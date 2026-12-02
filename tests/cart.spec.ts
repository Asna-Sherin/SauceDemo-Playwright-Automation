import { test, expect } from '@playwright/test';

// Login before each test
test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);

});


// TC_009 - Add a product to cart
test('TC_009 - Verify adding a product to cart', async ({ page }) => {

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('1');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item'))
        .toHaveCount(1);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText('Sauce Labs Backpack');

});


// TC_010 - Remove a product from cart
test('TC_010 - Verify removing a product from cart', async ({ page }) => {

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();

    await page.locator('#remove-sauce-labs-backpack').click();

    await expect(page.locator('.cart_item'))
        .toHaveCount(0);

    await expect(page.locator('.shopping_cart_badge'))
        .toHaveCount(0);

});


// TC_011 - Add multiple products to cart
test('TC_011 - Verify adding multiple products to cart', async ({ page }) => {

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await page.locator('#add-to-cart-sauce-labs-bolt-t-shirt').click();

    await expect(page.locator('.shopping_cart_badge'))
        .toHaveText('3');

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item'))
        .toHaveCount(3);

    await expect(page.locator('.inventory_item_name'))
        .toHaveText([
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt'
        ]);

});