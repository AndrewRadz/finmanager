import { Page, Locator, expect } from '@playwright/test';
 
export class GlobalMethods {
  readonly page: Page;
 
  constructor(page: Page) {
    this.page = page;
  }
 
  async fillField(locator: Locator, value: string) {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
    await locator.fill(value);
  }
 
  async click(locator: Locator) {
    await expect(locator).toBeVisible();
    await expect(locator).toBeEnabled();
    await locator.click();
  }
 
  async typeAndSubmit(
    emailLocator: Locator,
    passwordLocator: Locator,
    email: string,
    password: string,
    submitLocator: Locator
  ) {
    await this.fillField(emailLocator, email);
    await this.fillField(passwordLocator, password);
    await this.click(submitLocator);
  }

  async registerUser (
    nameLocator: Locator,
    emailLocator: Locator,
    passwordLocator: Locator,
    confirmPasswordLocator: Locator,
    submitLocator: Locator,
    name: string,
    email: string,
    password: string,
    confirmPassword: string
  ) {
    await this.fillField(nameLocator, name);
    await this.fillField(emailLocator, email);
    await this.fillField(passwordLocator, password);
    await this.fillField(confirmPasswordLocator, confirmPassword);
    await this.click(submitLocator);
  }
}