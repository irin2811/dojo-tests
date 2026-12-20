import type { Page } from '@playwright/test';
import { LoginPageLocators } from './LoginPageLocators';

export class LoginPage {
  readonly page: Page;
  readonly locators: LoginPageLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new LoginPageLocators(page);
  }

  async goto() {
    await this.page.goto('/sign-in');
  }

  async login(email: string, password: string) {
    await this.goto();
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
    await this.page.waitForURL('**/dashboard');
  }
}
