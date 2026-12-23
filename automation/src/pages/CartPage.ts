import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async open(): Promise<void> {
        await this.page.getByTestId('nav-cart-link').click();
    }

    async proceedToCheckout(): Promise<void> {
        await this.page.getByTestId('checkout-btn').click();
    }

    get checkoutButton() {
        return this.page.getByTestId('checkout-btn');
    }
}