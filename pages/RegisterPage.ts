import { expect, Page, Locator } from '@playwright/test';
import { GlobalMethods } from '../utils/globalMethods';

export class RegisterPage extends GlobalMethods {
    // readonly page: Page;

    readonly registerTitle: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;

    readonly togglePassword: Locator;
    readonly toggleConfirmPassword: Locator;

    readonly submitButton: Locator;
    readonly switchToLoginLink: Locator;
    readonly switchToRegister: Locator;

    readonly errorConfirmPassword: Locator;

    constructor(page: Page) {
        super(page)

        this.registerTitle = page.getByTestId('register-title');

        this.nameInput = page.getByPlaceholder('Іван Петренко');
        this.emailInput = page.getByPlaceholder('your@email.com');
        this.passwordInput = page.getByTestId('register-password-input');
        this.confirmPasswordInput = page.getByTestId('register-confirm-password-input');

        this.togglePassword = page.getByTestId('toggle-password-visibility');
        this.toggleConfirmPassword = page.getByTestId('toggle-confirm-password-visibility');

        this.submitButton = page.getByTestId('register-submit-button');
        this.switchToLoginLink = page.getByTestId('switch-to-login-button');
        this.switchToRegister = page.getByTestId('switch-to-register-button');

        this.errorConfirmPassword = page.getByTestId('confirm-password-error');
    }

    async openRegistrationLink() {
        await this.switchToRegister.click();
        await this.expectOpened();
    }

    async expectOpened() {
        await expect(this.registerTitle).toBeVisible();
    }

    async switchToLogin() {
        await this.switchToLoginLink.click();
        await expect(this.page).toHaveURL('/');
    }

    async fillRegisterForm(data: {
        name: string;
        email: string;
        password: string;
        confirmPassword: string;
    }) {
        await this.nameInput.fill(data.name);
        await this.emailInput.fill(data.email);
        await this.passwordInput.fill(data.password);
        await this.confirmPasswordInput.fill(data.confirmPassword);
    }

    // async registerUser(data: {
    //     name: string,
    //     email: string,
    //     password: string,
    //     confirmPassword: string,
    // }
    // ) {
    //     await this.nameInput.fill(data.name);
    //     await this.emailInput.fill(data.email);
    //     await this.passwordInput.fill(data.password);
    //     await this.confirmPasswordInput.fill(data.confirmPassword);   
    //     await this.submitButton.click();
    // }

    async register(
        name: string,
        password: string,
        confirmPassword: string
    ) {
        await this.registerUser(
            this.nameInput,
            this.emailInput,
            this.passwordInput,
            this.confirmPasswordInput,
            this.submitButton,
            name,
            email,
            password,
            confirmPassword
        )
    }

    async submit() {
        await this.submitButton.click();
    }

    async expectConfirmPasswordErrorVisible() {
        await expect(this.errorConfirmPassword).toBeVisible();
    }

    async expectPasswordHidden() {
        await expect(this.passwordInput).toHaveAttribute('type', 'password');
    }

    async togglePasswordVisibility() {
        await this.togglePassword.click();
    }

    async expectPasswordVisible() {
        await expect(this.passwordInput).toHaveAttribute('type', 'text');
    }

    async showErrorConfirmPassword(invalidUserData: object) {
        await expect(this.nameInput).toBeEnabled();
        await expect(this.emailInput).toBeEnabled();
        await expect(this.passwordInput).toBeEnabled();
        await expect(this.confirmPasswordInput).toBeEnabled();
        await expect(this.submitButton).toBeEnabled();
        await expect(this.errorConfirmPassword).toBeHidden();

        await this.submitButton.click();

        await expect(this.errorConfirmPassword).toBeVisible();
    }
}



/////////////////////////////////////////


// import { expect, Page, Locator } from '@playwright/test';

// export class RegisterPage {
//     readonly page: Page;
//     readonly registerTitle: Locator;
//     readonly nameInput: Locator;
//     readonly emailInput: Locator;
//     readonly passwordInput: Locator;
//     readonly confirmPasswordInput: Locator;
//     readonly togglePassword: Locator;
//     readonly toggleConfirmPassword: Locator;
//     readonly submitButton: Locator;
//     readonly switchToLoginLink: Locator;
//     readonly switchToRegister: Locator;
//     readonly errorConfirmPassword: Locator;


//     constructor(page: Page) {
//         this.page = page;
//         this.registerTitle = page.getByTestId('register-title');
//         this.nameInput = page.getByPlaceholder('Іван Петренко');
//         this.emailInput = page.getByPlaceholder('your@email.com');
//         this.passwordInput = page.getByTestId('register-password-input');
//         this.confirmPasswordInput = page.getByTestId('register-confirm-password-input');
//         this.togglePassword = page.getByTestId('toggle-password-visibility');
//         this.toggleConfirmPassword = page.getByTestId('toggle-confirm-password-visibility');
//         this.submitButton = page.getByTestId('register-submit-button');
//         this.switchToLoginLink = page.getByTestId('switch-to-login-button');
//         this.switchToRegister = page.getByTestId('switch-to-register-button');
//         this.errorConfirmPassword = page.getByTestId('confirm-password-error');
//     }

//     async openRegisterPage() {
//         await this.page.goto('/');
//         await this.switchToRegister.click();
//         await expect(this.registerTitle).toBeVisible();
//     }

//     async expectOpened() {
//         await expect(this.registerTitle).toBeVisible();
//     }

//     async switchToLogin() {
//         await expect(this.switchToLoginLink).toBeVisible();
//         await expect(this.switchToLoginLink).toBeEnabled();
//         await this.switchToLoginLink.click();
//         await expect(this.page).toHaveURL('/');
//     }

//     async fillName(value: string) {
//         await expect(this.nameInput).toBeVisible();
//         await expect(this.nameInput).toBeEnabled();
//         await this.nameInput.fill(value);
//         await expect(this.nameInput).toHaveValue(value);
//     }

//     async fillEmail(value: string) {
//         await expect(this.emailInput).toBeVisible();
//         await expect(this.emailInput).toBeEnabled();
//         await this.emailInput.fill(value);
//         await expect(this.emailInput).toHaveValue(value);
//     }

//     async fillPassword(value: string) {
//         await expect(this.passwordInput).toBeVisible();
//         await expect(this.passwordInput).toBeEnabled();
//         await this.passwordInput.fill(value);
//         await expect(this.passwordInput).toHaveValue(value);
//     }

//     async expectPasswordHidden() {
//         await expect(this.passwordInput).toHaveAttribute('type', 'password');
//         await expect(this.togglePassword).toHaveAttribute(
//             'aria-label',
//             'Show password'
//         );
//     }

//     async showPassword() {
//         await expect(this.togglePassword).toBeEnabled();
//         await expect(this.togglePassword).toHaveAttribute('aria-label', 'Show password');
//         await this.togglePassword.click();
//         await expect(this.togglePassword).toHaveAttribute('aria-label', 'Hide password');
//     }

//     async fillConfirmPassword(value: string) {
//         await expect(this.confirmPasswordInput).toBeVisible();
//         await expect(this.confirmPasswordInput).toBeEnabled();
//         await this.confirmPasswordInput.fill(value);
//         await expect(this.confirmPasswordInput).toHaveValue(value);
//     }

//     async showConfirmPassword() {
//         await expect(this.toggleConfirmPassword).toBeEnabled();
//         await expect(this.toggleConfirmPassword).toHaveAttribute('aria-label', 'Show password');
//         await this.toggleConfirmPassword.click();
//         await expect(this.toggleConfirmPassword).toHaveAttribute('aria-label', 'Hide password');
//     }

//     async clickSubmitRegister() {
//         await expect(this.submitButton).toBeVisible();
//         await expect(this.submitButton).toBeEnabled();
//         await this.submitButton.click();
//     }

//     async showErrorConfirmPassword(
//         valueName: string,
//         valueEmail: string,
//         valuePassword: string,
//         valueConfirmPassword: string) {
//         await expect(this.nameInput).toBeVisible();
//         await expect(this.nameInput).toBeEnabled();
//         await expect(this.emailInput).toBeVisible();
//         await expect(this.emailInput).toBeEnabled();
//         await expect(this.passwordInput).toBeVisible();
//         await expect(this.passwordInput).toBeEnabled();
//         await expect(this.confirmPasswordInput).toBeVisible();
//         await expect(this.confirmPasswordInput).toBeEnabled();
//         await expect(this.submitButton).toBeVisible();
//         await expect(this.submitButton).toBeEnabled();
//         await expect(this.errorConfirmPassword).toBeHidden();

//         await this.nameInput.fill(valueName);
//         await this.emailInput.fill(valueEmail);
//         await this.passwordInput.fill(valuePassword);
//         await this.confirmPasswordInput.fill(valueConfirmPassword);
//         await this.submitButton.click();

//         await expect(this.errorConfirmPassword).toBeVisible();
//     }

///////////////////////////////////////////////////



//     async togglePasswordVisibility() {
//         await this.togglePassword.click();
//     }

//     async toggleConfirmPasswordVisibility() {
//         await this.toggleConfirmPassword.click();
//     }

//     async expectPasswordVisible() {
//         await expect(this.passwordInput).toHaveAttribute('type', 'text');
//         await expect(this.togglePassword).toHaveAttribute(
//             'aria-label',
//             'Hide password'
//         );
//     }

//     async expectConfirmPasswordToggleWorks() {
//         await expect(this.confirmPasswordInput).toHaveAttribute(
//             'type',
//             'password'
//         );

//         await this.toggleConfirmPasswordVisibility();

//         await expect(this.confirmPasswordInput).toHaveAttribute('type', 'text');
//     }

//     async expectSubmitDisabled() {
//         await expect(this.submitButton).toBeDisabled();
//     }
