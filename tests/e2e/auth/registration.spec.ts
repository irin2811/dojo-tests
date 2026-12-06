import { test, expect } from '@playwright/test';

const userPassword = `password123`;

test.describe('Registration new user', () => {
  let uniqueEmail: string;
  let uniqueUserName: string;

  test.beforeEach(async ({ page, context }) => {
    uniqueEmail = `user${Date.now()}@example.com`;
    uniqueUserName = `user${Date.now()}`;

    await context.clearCookies();
    await page.goto('/sign-up');
  });

  test('User registers with valid data', async ({ page }) => {
    await expect(page.getByRole('heading')).toContainText('Створити обліковий запис');
    await page.getByRole('textbox', { name: 'Ім’я' }).fill(uniqueUserName);
    await page.getByRole('textbox', { name: 'Email' }).fill(uniqueEmail);
    await page.getByRole('textbox', { name: 'Пароль' }).fill(userPassword);
    await page.getByRole('button', { name: 'Зареєструватися' }).click();
    await expect(page.getByRole('heading')).toContainText('Моє навчання');
  });

  /*test('user registers with invalid data (existing email)', async ({ page, context }) => {
    await userRegistration(page, uniqueUserName, uniqueEmail, userPassword);
    await expect(page.getByTestId('nav-profile')).toContainText(uniqueUserName);

    await context.clearCookies();
    await page.goto('/articles/register');

    await userRegistration(page, uniqueUserName, uniqueEmail, userPassword);
    await expect(page.getByTestId('error-messages')).toContainText('body email або username вже зайняті');
  });*/

  /*test('user registers with invalid data (empty fields)', async ({ page }) => {
    await userRegistration(page, '', '', '');

    await expect(page.getByTestId('error-messages')).toContainText('username ім\'я має містити щонайменше 3 символи');
    await expect(page.getByTestId('error-messages')).toContainText('email некоректний email');
    await expect(page.getByTestId('error-messages')).toContainText('password пароль має містити щонайменше 6 символів');
  });*/

});