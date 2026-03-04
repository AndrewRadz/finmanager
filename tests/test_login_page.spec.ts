import { expect, test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { UserFactory } from '../utils/users';

test.describe('Check Login Page', () => {
    let loginPage: LoginPage;
    let registerPage: RegisterPage;

    test.beforeAll(async ({ page }) => {
        const user = UserFactory.createValidUser();
        const existUser = registerPage.registerUser(user);
    })


    // const existUser = {
    //     email: 'vucagozej@mailinator.com',
    //     password: 'Pa$$w0rd!',
    // }

    // const nonExistUser = {
    //     email: 'test@test.com',
    //     password: 'Pa$$w0rd!',
    // }

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        loginPage.open();
    })

    test('User can login with valid data', async () => {
        await loginPage.login(
            existUser.email,
            existUser.password)
        await expect(loginPage.form).not.toBeVisible();
    })

    test('User can NOT login with non-registered credentials', async () => {
        await loginPage.login(
            nonExistUser.email,
            nonExistUser.password)
        await expect(loginPage.form).toBeVisible();
        await expect(loginPage.loginError).toBeVisible();
    })

    test('Verify "Email" field is required', async () => {
        await loginPage.expectLoaded();
        await loginPage.fillPassword(existUser.password);
        await loginPage.clickSubmitButton();
        await expect(loginPage.form).toBeVisible();
        await expect(loginPage.emailError).toBeVisible();

    })

    test('Verify "Password" field is required', async () => {
        await loginPage.expectLoaded();
        await loginPage.fillEmail(existUser.email);
        await loginPage.clickSubmitButton();
        await expect(loginPage.form).toBeVisible();
        await expect(loginPage.passwordError).toBeVisible();
    })

    test('Verify password is hidden by default', async () => {
        await loginPage.expectLoaded();
        await loginPage.fillPassword(existUser.password);
        await expect(loginPage.passwordInput)
            .not.toHaveAttribute('type', 'text');
    })

    test('Verify click [Password] toggle show the password', async () => {
        await loginPage.expectLoaded();
        await loginPage.fillPassword(existUser.password);
        await loginPage.clickTogglePassword();
        await expect(loginPage.passwordInput)
            .toHaveAttribute('type', 'text');
    })

})