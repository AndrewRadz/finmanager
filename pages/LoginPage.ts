import { expect, Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly form: Locator;
    readonly title: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly togglePassword: Locator;
    readonly submitButton: Locator;
    readonly switchToRegisterLink: Locator;


    constructor(page: Page) {
        this.page = page;
        this.form = page.getByTestId('login-form');
        this.title = page.getByTestId('login-title');
        this.emailInput = page.getByPlaceholder('your@email.com');
        this.passwordInput = page.getByPlaceholder('Введіть пароль');
        this.togglePassword = page.getByTestId('toggle-password-visibility');
        this.submitButton = page.getByTestId('login-submit-button');
        this.switchToRegisterLink = page.getByTestId('switch-to-register-button');
    }

    async open() {
        await this.page.goto('/');
    }

    async switchToRegister() {
        await expect(this.switchToRegisterLink).toBeVisible();
        await this.switchToRegisterLink.click();
    }

    async togglePasswordClick() {
        await expect(this.togglePassword).toBeVisible();
        await this.togglePassword.click();
    }

    async checkUrl() {
        await expect(this.page).toHaveURL('/');
    }

    async checkTitle() {
        await expect(this.page).toHaveTitle('Повнофункціональний фінансовий менеджер');
    }

    async fillEmail(value: string) {
        await expect(this.emailInput).toBeVisible({ timeout: 5000 });
        await expect(this.emailInput).toBeEnabled();
        await expect(this.emailInput).toHaveAttribute('placeholder', 'your@email.com');
        await this.emailInput.fill(value);
        await expect(this.emailInput).toHaveValue(value);
    }

    async fillPassword(value: string) {
        await expect(this.passwordInput).toBeVisible();
        await expect(this.passwordInput).toBeEnabled();
        await expect(this.passwordInput).toHaveAttribute('placeholder', 'Введіть пароль');
        await this.passwordInput.fill(value);
        await expect(this.passwordInput).toHaveValue(value);
    }

    async expectPasswordHiddenByDefault() {
        await expect(this.togglePassword).toBeVisible();
        await expect(this.togglePassword).toHaveAttribute(
            'aria-label',
            'Show password'
        );
    }

    async clickTogglePassword() {
        await expect(this.togglePassword).toBeVisible();
        await expect(this.togglePassword).toBeEnabled();
        await this.togglePassword.click();
        await expect(this.togglePassword).toHaveAttribute(
            'aria-label',
            'Hide password'
        );
    }

    async clickSubmitButton() { // Why we check that its Disabled?
        await expect(this.submitButton).toBeVisible();
        await expect(this.submitButton).toBeEnabled();
        await this.submitButton.click();
    }

}