
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { users } from '../src/test-data/users';

test.describe('Product Catalogue', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToHome();
        await loginPage.open();
        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );
    });

    test('should display the product catalogue', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.open();

        await expect(
            productsPage.productLinks.first()
        ).toBeVisible();
    });

    test('should open product details', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.open();
        await productsPage.openFirstProduct();

        await expect(
            page.getByTestId('add-to-cart-btn')
        ).toBeVisible();

        await expect(
            page.getByTestId('qty-increment')
        ).toBeVisible();
    });

    test('should sort products by ascending price', async ({ page }) => {
        const productsPage = new ProductsPage(page);

        await productsPage.open();
        await productsPage.sortByPriceAscending();

        await expect(
            page.getByTestId('filter-sort-select')
        ).toHaveValue('price_asc');
    });

});
