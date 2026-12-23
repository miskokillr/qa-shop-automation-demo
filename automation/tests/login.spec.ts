import { test, expect } from '@playwright/test';


import { LoginPage } from '../src/pages/LoginPage';


import { users } from '../src/test-data/users';

test.describe('Authentication', () => {

    test('should successfully log in with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.open();

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await expect(
            page.getByTestId('nav-orders-link')
        ).toBeVisible();
    });


test('should not log in with an incorrect password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToHome();
    await loginPage.open();

    await loginPage.login('testuser', 'WrongPassword123');

    // User should remain unauthenticated
    await expect(
        page.getByTestId('login-username-input')
    ).toBeVisible();

    await expect(
        page.getByTestId('nav-orders-link')
    ).not.toBeVisible();
});

test('should not submit login with empty credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToHome();
    await loginPage.open();

    await page.getByTestId('login-submit-btn').click();

    // Login form should remain visible
    await expect(
        page.getByTestId('login-username-input')
    ).toBeVisible();

    await expect(
        page.getByTestId('nav-orders-link')
    ).not.toBeVisible();
});


});