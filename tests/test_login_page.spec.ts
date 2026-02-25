import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Check Login Page', () => {
    let loginPage: LoginPage;
    let registerPage: RegisterPage;

    const existUser = {
        email: 'qyjigemof@mailinator.com',
        password: 'Pa$$w0rd!',
    }

    const nonExistUser = {
        email: 'test@test.com',
        password: 'Pa$$w0rd!',
    }

    test.beforeEach(async({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        loginPage.open();
    })

    test('User can login with valid data', async() => {
        await loginPage.login(
            existUser.email,
            existUser.password)
    })

    test('User can NOT login with non-registered credentials', async() => {
        await loginPage.loginNonExistUser(
            nonExistUser.email,
            nonExistUser.password)
    })

    test('Verify "Email" field is required', async() => {
        await loginPage.checkEmailRequired(existUser.password);
    })

    test('Verify "Password" field is required', async() => {
        await loginPage.checkEmailRequired(existUser.email);
    })

    test('Verify password is hidden by default', async() => {
        await loginPage.expectPasswordHiddenByDefault();
    })

    test('Verify click [Password] toggle chow the password', async() => {
        await loginPage.clickTogglePassword();
        await loginPage.verifyPasswordVisible();
    })

})