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

});