import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async open(): Promise<void> {
        await this.page.getByTestId('nav-login-link').click();
    }

    async login(username: string, password: string): Promise<void> {
        await this.page.getByTestId('login-username-input').fill(username);
        await this.page.getByTestId('login-password-input').fill(password);
        await this.page.getByTestId('login-submit-btn').click();
    }
}