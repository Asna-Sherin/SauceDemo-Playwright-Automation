import { test, expect } from '@playwright/test';

// Login before each test
test.beforeEach(async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory.html/);

});


// TC_006 - Verify product listing
test('TC_006 - Verify product listing', async ({ page }) => {

    await expect(page.locator('.inventory_item'))
        .toHaveCount(6);

});


// TC_007 - Verify product details
test('TC_007 - Verify product details', async ({ page }) => {

    await page.getByText('Sauce Labs Backpack', { exact: true }).click();

    await expect(page.locator('.inventory_details_name'))
        .toHaveText('Sauce Labs Backpack');

    await expect(page.locator('.inventory_details_price'))
        .toBeVisible();

    await expect(page.locator('.inventory_details_desc'))
        .toBeVisible();

});


// TC_008 - Verify price sorting
test('TC_008 - Verify price sorting Low to High', async ({ page }) => {

    await page.locator('.product_sort_container')
        .selectOption('lohi');

    const priceTexts = await page.locator('.inventory_item_price')
        .allTextContents();

    const prices = priceTexts.map(price =>
        Number(price.replace('$', ''))
    );

    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);

});