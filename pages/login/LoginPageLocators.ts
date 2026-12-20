import type { Locator, Page } from '@playwright/test';

export class LoginPageLocators {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(readonly page: Page) {
    this.emailInput = this.page.getByLabel('Email');
    this.passwordInput = this.page.getByLabel('Пароль');
    this.submitButton = this.page.getByRole('button', { name: 'Увійти' });
  }
}
