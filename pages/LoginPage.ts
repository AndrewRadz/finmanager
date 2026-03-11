import { expect, Page, Locator } from '@playwright/test';
import { GlobalMethods } from '../utils/globalMethods';

export class LoginPage extends GlobalMethods{
    readonly form: Locator;
    readonly title: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly togglePassword: Locator;
    readonly submitButton: Locator;
    readonly switchToRegisterLink: Locator;
    readonly emailError: Locator;
    readonly passwordError: Locator;
    readonly loginError: Locator;

    constructor(page: Page) {
        super(page);
        this.form = page.getByTestId('login-form');
        this.title = page.getByTestId('login-title');
        this.emailInput = page.getByPlaceholder('your@email.com');
        this.passwordInput = page.getByPlaceholder('Введіть пароль');
        this.togglePassword = page.getByTestId('toggle-password-visibility');
        this.submitButton = page.getByTestId('login-submit-button');
        this.switchToRegisterLink = page.getByTestId('switch-to-register-button');
        this.emailError = page.getByTestId('email-error');
        this.passwordError = page.getByTestId('password-error');
        this.loginError = page.getByTestId('login-error');

    }

    async open() {
        await this.page.goto('/');
    }

    async expectLoaded() {
        await expect(this.emailInput).toBeEnabled();
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeEnabled();
        await expect(this.passwordInput).toBeVisible();
    }

    // async login(
    //     email: string,
    //     password: string) {
    //     await this.emailInput.fill(email);
    //     await this.passwordInput.fill(password);
    //     await this.submitButton.click();
    //}
    
    async login(email: string, password: string) {
    await this.typeAndSubmit(
      this.emailInput,
      this.passwordInput,
      email,
      password,
      this.submitButton
    )};

    async switchToRegister() {
        await this.switchToRegisterLink.click();
    }

    async fillEmail(value: string) {
        await this.emailInput.fill(value);
    }

    async fillPassword(value: string) {
        await this.passwordInput.fill(value);
    }

    async clickTogglePassword() {
        await this.togglePassword.click();
    }

    async clickSubmitButton() {
        await this.submitButton.click();
    }

}