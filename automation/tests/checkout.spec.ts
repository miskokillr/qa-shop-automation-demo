import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';
import { users } from '../src/test-data/users';

test.describe('Checkout and Order Placement', () => {

    test.beforeEach(async ({ page, request }) => {
        const resetResponse = await request.post('/api/reset-demo-data');
        expect(resetResponse.ok()).toBeTruthy();

        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.open();
        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );
    });

    test('should successfully place an order', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // Add a product to the cart
        await productsPage.open();
        await productsPage.openFirstProduct();
        await page.getByTestId('add-to-cart-btn').click();

        // Navigate to checkout
        await cartPage.open();
        await cartPage.proceedToCheckout();

        // Complete checkout details
        await checkoutPage.fillShippingDetails();
        await checkoutPage.fillPaymentDetails();

        // Place the order
        await checkoutPage.placeOrder();

        // Verify successful order placement
        await expect(
            checkoutPage.continueShoppingLink
        ).toBeVisible();
    });

});