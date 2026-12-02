import { test, expect } from '@playwright/test';

// TC_015 - Verify successful logout
test('TC_015 - Verify successful logout', async ({ page }) => {

    // Navigate to website
    await page.goto('https://www.saucedemo.com/');

    // Login with valid credentials
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Open hamburger menu
    await page.locator('#react-burger-menu-btn').click();

    // Click logout
    await page.locator('#logout_sidebar_link').click();

    // Verify redirection to login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // Verify login fields are visible
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();

    // Verify protected page cannot be accessed after logout
    await page.goto('https://www.saucedemo.com/inventory.html');

    await expect(page.locator('[data-test="error"]'))
        .toContainText('You can only access');

});