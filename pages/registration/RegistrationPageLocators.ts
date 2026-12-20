import { Locator, Page } from '@playwright/test';

export class RegistrationPageLocators {
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;

  constructor(readonly page: Page) {
    this.usernameInput = this.page.getByLabel('Ім’я');
    this.emailInput = this.page.getByLabel('Email');
    this.passwordInput = this.page.getByLabel('Пароль');
    this.registerButton = this.page.getByRole('button', {
      name: 'Зареєструватися',
    });
  }
}
