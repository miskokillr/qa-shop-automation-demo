
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get productLinks() {
        return this.page.locator('[data-testid^="product-link-"]');
    }

    async open(): Promise<void> {
        await this.page.getByTestId('nav-shop-link').click();
    }

    async openFirstProduct(): Promise<void> {
        await this.productLinks.first().click();
    }

    async sortByPriceAscending(): Promise<void> {
        await this.page.getByTestId('filter-sort-select')
            .selectOption('price_asc');
    }
}
