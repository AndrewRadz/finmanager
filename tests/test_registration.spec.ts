import { test, expect, Page } from '@playwright/test';
import { beforeEach, describe } from 'node:test';

//     const loginPageLocators = (page) => ({
//   form: page.getByTestId('login-form'),
//   title: page.getByTestId('login-title'),
//   emailInput: page.getByPlaceholder('your@email.com'),
//   passwordInput: page.getByPlaceholder('Введіть пароль'),
//   togglePassword: page.getByTestId('toggle-password-visibility'),




test.describe('Check Login page', () => {

    const loginPageLocators = (page: Page) => ({
    form: page.getByTestId('login-form'),
    loginFormTitle: page.getByTestId('login-title'),
    registerFormTitle: page.getByTestId('register-title'),
    emailInput: page.getByPlaceholder('your@email.com'),
    passwordInput: page.getByPlaceholder('Введіть пароль'),
    togglePassword: page.getByTestId('toggle-password-visibility'),
    emailText: page.getByText('Email адреса'),
    passwordText: page.getByText('Пароль'),
    submitLoginButton: page.getByTestId('login-submit-button'),
    switchToRegisterLink: page.getByTestId('switch-to-register-button'),
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    })

    test('open home page', async({ page }) => {
        const locators = loginPageLocators(page);
        await expect(locators.loginFormTitle).toBeVisible();
        await expect(page).toHaveURL('/');
    })

    test('open registration page', async({ page }) => { // Will be moved to the Register page
        const registerLink = page.getByTestId('switch-to-register-button');
        const registerPage = page.getByTestId('register-page');

        await expect(registerLink).toBeVisible();
        await expect(registerLink).toHaveText('Зареєструватися');
        await registerLink.click();
        await expect(registerPage).toBeVisible({timeout: 5000});
    })

    test('Login page contains header', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.loginFormTitle).toBeVisible();
    })

    test('Login form contains Email label', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.form).toBeVisible();
        await expect(login.emailText).toBeVisible();
    })

    test('Login form contains Email placeholder', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.emailInput).toBeVisible();
    })

    test('Login form contains Password label', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.passwordText).toBeVisible();
    })

    test('Login form contains Password placeholder', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.passwordInput).toBeVisible();
    })

    test('toggle password to be visible', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.togglePassword).toBeVisible();
    })

    test('Hide password icon is active', async({ page }) => {
        const login = loginPageLocators(page);
        
        await expect(login.togglePassword)
            .toHaveAttribute('aria-label', 'Show password');
    })

    test('[Sign in] button is enabled', async({ page }) => {
        const login = loginPageLocators(page);
        await expect(login.submitLoginButton).toBeEnabled();
    })

    test('"Switch to register" link redirects to the Register page', async({ page }) => {
        const login = loginPageLocators(page);
        await login.switchToRegisterLink.click();
        await expect(login.registerFormTitle).toBeVisible();
    })

});

test.describe('Check registration', () => {

    const registrationPageLocators = (page: Page) => ({
    form: page.getByTestId('register-page'),
    title: page.getByTestId('register-title'),
    nameInput: page.getByPlaceholder('Іван Петренко'),
    emailInput: page.getByPlaceholder('your@email.com'),
    passwordInput: page.getByTestId('register-password-input'),
    confirmPasswordInput: page.getByTestId('register-confirm-password-input'),
    toggleConfirmPassword: page.getByAltText('toggle-confirm-password-visibility'),
    togglePassword: page.getByTestId('toggle-password-visibility'),
    emailText: page.getByText('Email адреса'),
    passwordText: page.getByText('Пароль'),
    confirmPasswordText: page.getByText('Підтвердження паролю'),
    mainCurrencyText: page.getByText('Основна валюта'),
    nameText: page.getByText('Повне ім\'я'),
    navigateToLoginlink: page.getByTestId('switch-to-login-button'),
    navigateToRegisterLink: page.getByTestId('switch-to-register-button'),
    submitRegisterButton: page.getByTestId('register-submit-button'),

    });

    test.beforeEach(async ({ page }) => {
        await page.goto('/');

        const locators = registrationPageLocators(page);
        await locators.navigateToRegisterLink.click();    
    })

    test('Title is present on the Register page', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.title).toBeVisible();
    })

    test('Name field text is present on the Register page', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.nameText).toBeVisible();
    })

    test('Name field is editable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.nameInput).toBeEditable();
    })

    test('Email field text is present on the Register page', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.emailText).toBeVisible();
    })

    test('Email field is editable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.emailInput).toBeEditable();
    })

    test('Password field text is present on the Register page', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.passwordText).toBeVisible();
    })

    test('Password field is editable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.passwordInput).toBeEditable();
    })

    test('Toggle password is hiding password by default', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.togglePassword).toHaveAttribute('aria-label', 'Show password');
    })

    test('Toggle password is clickable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await locators.togglePassword.click();
        await expect(locators.togglePassword).toHaveAttribute('aria-label', 'Hide password');
    })

    test('Confirm password text is present on the Register page', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.confirmPasswordText).toBeVisible();
    })

    test('Confirm password field is editable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.confirmPasswordInput).toBeEditable();
    })

    test('[Toggle confirm password] is hiding the password by default', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.toggleConfirmPassword).toHaveAttribute('aria-label', 'Show password');
    })

    test('Toggle Confirm password is clickable', async({ page }) => {
        const locators = registrationPageLocators(page);
        await locators.toggleConfirmPassword.click();
        await expect(locators.toggleConfirmPassword).toHaveAttribute('aria-label', 'Hide password');
    })

    test('[Sing up] button is available', async({ page }) => {
        const locators = registrationPageLocators(page);
        await expect(locators.submitRegisterButton).toBeEnabled();
    })

})