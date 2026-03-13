import { expect, test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { UserFactory } from '../utils/users';
import { FakerUserFactory } from '../utils/fakerUser';

test.describe('Register Page - UI validation', () => {
    let loginPage: LoginPage;
    let registerPage: RegisterPage;

    const user = UserFactory.createValidUser();
    const invalidUser = UserFactory.createInvalidPasswordUser();

    // const user = FakerUserFactory.createValidUser();
    // const invalidUser = FakerUserFactory.createInvalidPasswordUser();

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        await loginPage.open();
        await registerPage.openRegistrationLink();
    });

    test('User can Sign Up', async() => {
        await registerPage.register(
            user.name,
            user.email,
            user.password,
            user.confirmPassword
        )
    })
    
    test('Fill register form', async () => {
        await registerPage.fillRegisterForm(user);
        await registerPage.submit();
        console.log(user);
    });

    test('@regression Should show error when passwords do not match', async () => {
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