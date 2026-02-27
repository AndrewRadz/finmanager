import { expect, test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Register Page - UI validation', () => {
    let loginPage: LoginPage;
    let registerPage: RegisterPage;

    const user = {
        name: 'Ivan',
        email: `user${Date.now()}@test.com`,
        password: 'password!',
        confirmPassword: 'password!'
    };

    const invalidUser = {
        name: 'Viktor',
        email: `user${Date.now()}@test.com`,
        password: '123456',
        confirmPassword: '654321',
    }

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        await loginPage.open();
        await registerPage.openRegistrationLink();
    });

    test('Fill register form', async () => {
        await registerPage.fillRegisterForm(user);
        await registerPage.submit();
    });

    test('Should show error when passwords do not match', async () => {
        await registerPage.fillRegisterForm(invalidUser);
        await registerPage.submit();
        await expect(registerPage.errorConfirmPassword).toBeVisible();
    });

    test('Negative Register form', async () => {
        await test.step('Fill register form', async () => {
            await registerPage.fillRegisterForm(invalidUser)
        })
        await test.step('Click [Submit]', async () => {
            await registerPage.submit();
        })

    })

    test('Password visibility toggle works', async () => {
        await expect(registerPage.passwordInput)
            .toHaveAttribute('type', 'password');

        await registerPage.togglePasswordVisibility();

        await expect(registerPage.passwordInput)
            .toHaveAttribute('type', 'text');
    });

    test('Check "Confirm password" validation message', async () => {
        await registerPage.showErrorConfirmPassword(invalidUser);
    })
});

//await expect(registerPage.errorConfirmPassword).toBeVisible();