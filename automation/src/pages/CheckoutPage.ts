import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async fillShippingDetails(): Promise<void> {
        await this.page.getByTestId('shipping-fullname-input').fill('Misko Miskovski');
        await this.page.getByTestId('shipping-address-input').fill('Moskovska 10');
        await this.page.getByTestId('shipping-city-input').fill('Skopje');
        await this.page.getByTestId('shipping-state-input').fill('North Macedonia');
        await this.page.getByTestId('shipping-zip-input').fill('10000');
    }

    async fillPaymentDetails(): Promise<void> {
        await this.page.getByTestId('payment-name-input').fill('Misko Miskovski');
        await this.page.getByTestId('payment-card-input').fill('1234567891234567');
        await this.page.getByTestId('payment-expiry-input').fill('12/29');
        await this.page.getByTestId('payment-cvv-input').fill('123');
    }

    async placeOrder(): Promise<void> {
        await this.page.getByTestId('place-order-btn').click();
    }

    get continueShoppingLink() {
    return this.page.getByTestId('continue-shopping-link');
}
}