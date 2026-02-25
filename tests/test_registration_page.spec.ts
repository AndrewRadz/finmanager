import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
 
test.describe('destroyed_checker_register_page', () => {
    let loginPage: LoginPage;
    let registerPage: RegisterPage;
 
    const user = {
        name: 'Ivan',
        email: 'test@gmail.com',
        password: 'password!',
        confirmPassword: 'password!'
    };

    const invalidUser = {
        name: 'Viktor',
        email: 'viktor@test.com',
        password: '123456',
        confirmPassword: '654321',
    }
 
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        await loginPage.open();
        await registerPage.openRegistrationLink();
    });
 
    test('Fill register form', async() => {
        await registerPage.fillValidRegisterForm(user);
        await registerPage.submit();
    });

    test('Negative Register form', async() => {
        await test.step('Fill register form', async() => {
            await registerPage.fillInvalidRegisterForm(invalidUser)
        })
        await test.step('Click [Submit]', async() => {
            await registerPage.submit();
        })
    
    })

    test('Check "Confirm password" validation message' , async() => {
            await registerPage.showErrorConfirmPassword(invalidUser);
        })
});