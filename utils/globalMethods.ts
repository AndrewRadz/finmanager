import { Page, Locator, expect, test } from '@playwright/test';
import { Logger } from './Logger';

export class GlobalMethods {

  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillField(locator: Locator, value: string) {
    try {

      console.log(`Typing value "${value}" into field`);

      await expect(locator).toBeVisible({ timeout: 10000 });
      await expect(locator).toBeEnabled();

      await locator.scrollIntoViewIfNeeded();
      await locator.fill(value);

      console.log(`Value "${value}" typed successfully`);

    } catch (error) {
      console.error(`Error while typing "${value}"`);
      throw error;
    }
  }

  async click(locator: Locator) {
    try {

      console.log(`Clicking element`);

      await expect(locator).toBeVisible({ timeout: 10000 });
      await expect(locator).toBeEnabled();

      await locator.scrollIntoViewIfNeeded();
      await locator.click();

      console.log(`Element clicked`);

    } catch (error) {
      console.error(`Error while clicking element`);
      throw error;
    }
  }


  async typeAndSubmit(
    emailLocator: Locator,
    passwordLocator: Locator,
    submitLocator: Locator,
    email: string,
    password: string
  ) {

    try {
      Logger.info(`Start login process`);

      await this.fillField(emailLocator, email);
      Logger.info(`Email filled successfully`);

      await this.fillField(passwordLocator, password);
      Logger.info(`Password filled successfully`);

      await this.click(submitLocator);
      Logger.info(`Login form submitted`);

    } catch (error) {
      console.error(`Login failed`);
      throw error;
    }
  }


  async registerUser(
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

    try {

      console.log(`Start user registration`);

      await this.fillField(nameLocator, name);
      await this.fillField(emailLocator, email);
      await this.fillField(passwordLocator, password);
      await this.fillField(confirmPasswordLocator, confirmPassword);

      await this.click(submitLocator);

      console.log(`Registration form submitted`);

    } catch (error) {
      console.error(`Registration failed`);
      throw error;
    }

  }

}
