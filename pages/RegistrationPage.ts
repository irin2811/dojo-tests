import type { Page } from "@playwright/test";

export class RegistrationPage {
  page: Page;
  
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/sign-up');
  }

  async clickRegisterButton() {
    await this.page.getByRole('button', { name: 'Зареєструватися' }).click();
  }

  async fillUsername(username: string) {
    await this.page.getByRole('textbox', { name: 'Ім’я' }).fill(username);
  }

  async fillEmail(email: string) {
    await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
  }

  async fillPassword(password: string) {
    await this.page.getByRole('textbox', { name: 'Пароль' }).fill(password);
  }

  async register(username: string, email: string, password: string) {
    await this.fillUsername(username);
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickRegisterButton();
  }
}