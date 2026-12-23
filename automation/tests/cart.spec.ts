
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { CartPage } from '../src/pages/CartPage';
import { users } from '../src/test-data/users';

test.describe('Shopping Cart', () => {

    test.beforeEach(async ({ page, request }) => {
        // Reset shared application data before each test
        await request.post('/api/reset-demo-data');

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.open();
        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );
    });

    test('should add a product to the shopping cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        await productsPage.open();

        const firstProduct = productsPage.productLinks.first();
        const productName = (await firstProduct.innerText()).trim();

        await firstProduct.click();

        await page.getByTestId('add-to-cart-btn').click();

        await cartPage.open();

        await expect(
            page.getByText(productName, { exact: false }).first()
        ).toBeVisible();
    });

    test('should display checkout button when cart contains products', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);

        await productsPage.open();
        await productsPage.openFirstProduct();

        await page.getByTestId('add-to-cart-btn').click();

        await cartPage.open();

        await expect(cartPage.checkoutButton).toBeVisible();
        await expect(cartPage.checkoutButton).toBeEnabled();
    });

});
