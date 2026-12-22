import { Page } from '@playwright/test';

export class BasePage {
    constructor(protected readonly page: Page) {
    }

    async navigateToHome(): Promise<void> {
        await this.page.goto('/');
    }
}