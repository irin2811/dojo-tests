import type { Page } from "@playwright/test";
import { RegistrationPageLocators } from './RegistrationPageLocators';

export class RegistrationPage {
  page: Page;
  locators: RegistrationPageLocators;
  
  constructor(page: Page) {
    this.page = page;
    this.locators = new RegistrationPageLocators(page);
  }

  async goto() {
    await this.page.goto('/sign-up');
  }

  async clickRegisterButton() {
    await this.locators.registerButton.click();
  }

  async fillUsername(username: string) {
    await this.locators.usernameInput.fill(username);
  }

  async fillEmail(email: string) {
    await this.locators.emailInput.fill(email);
  }

  async fillPassword(password: string) {
    await this.locators.passwordInput.fill(password);
  }

  async register(username: string, email: string, password: string) {
    await this.fillUsername(username);
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickRegisterButton();
  }
}