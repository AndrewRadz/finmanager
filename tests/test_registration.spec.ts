import { test, expect } from '@playwright/test';
import { log } from 'node:console';
import { register } from 'node:module';

test.describe('Check registration', () => {
    test.beforeEach(async ( {page}) => {
        await page.goto('/');
    })

    test('open home page', async({ page }) => {
        await expect(page).toHaveTitle('Повнофункціональний фінансовий менеджер');
        await expect(page).toHaveURL('/');
    })

    test('open registration page', async({ page }) => {
        const registerLink = page.getByTestId('switch-to-register-button');
        const registerPage = page.getByTestId('register-page');

        await expect(registerLink).toBeVisible();
        await expect(registerLink).toHaveText('Зареєструватися');
        await registerLink.click();
        await expect(registerPage).toBeVisible({timeout: 5000});
    })

    test('Login page contains header', async({ page }) => {
        await expect(page.getByTestId('login-title')).toBeVisible();
    })

    test('Login form contains Email label', async({ page }) => {
        const loginForm = page.getByTestId('login-form');

        await expect(loginForm.getByText('Email адреса')).toBeVisible();
    })

    test('Login form contains Email placeholder', async({ page }) => {
        await expect(page.getByPlaceholder('your@email.com')).toBeVisible();
    })

    test('Login form contains Password label', async({ page }) => {
        const loginForm = page.getByTestId('login-form');

        await expect(loginForm.getByText('Пароль')).toBeVisible();
    })

    test('Login form contains Password placeholder', async({ page }) => {
        await expect(page.getByPlaceholder('Введіть пароль')).toBeVisible();
    })

    test('Hide password icon is active', async({ page }) => {
        const loginPage = page.getByTestId('login-form');
        
        await expect(loginPage.getByTestId('toggle-password-visibility'))
            .toHaveAttribute('aria-label', 'Show password');
    })

    // test('[Sign in] button is enabled', async({ page }) => {
    //     const loginPage = page.getByTestId('login-form');

    // })

})