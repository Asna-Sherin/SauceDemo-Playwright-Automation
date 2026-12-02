import { test, expect } from '@playwright/test';

test('TC_001 - Verify login with valid credentials', async ({ page }) => {

    // Navigate to SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click login button
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Verify Products page
    await expect(page.locator('.title')).toHaveText('Products');

});
// TC_002 - Invalid username
test('TC_002 - Verify login with invalid username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('invalid_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

});


// TC_003 - Invalid password
test('TC_003 - Verify login with invalid password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');

});


// TC_004 - Empty credentials
test('TC_004 - Verify login with empty credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');

});


// TC_005 - Locked-out user
test('TC_005 - Verify login with locked-out user', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Sorry, this user has been locked out');

});