import { test, expect } from '../../fixtures/base-fixture';

test.describe('Registration new user', () => {
  test.beforeEach(async ({ context, registrationPage }) => {
    await context.clearCookies();
    await registrationPage.goto();
  });

  test('User registers with valid data', async ({
    page,
    registrationPage,
    newUser,
  }) => {
    await registrationPage.register(
      newUser.username,
      newUser.email,
      newUser.password,
    );
    await expect(
      page.getByRole('heading', { name: 'Моє навчання' }),
    ).toBeVisible();
  });

  test('user registers with duplicate data (existing email)', async ({
    page,
    context,
    registrationPage,
    newUser,
  }) => {
    await registrationPage.register(
      newUser.username,
      newUser.email,
      newUser.password,
    );
    await expect(
      page.getByRole('heading', { name: 'Моє навчання' }),
    ).toBeVisible();

    await context.clearCookies();
    await registrationPage.goto();

    await registrationPage.register(
      newUser.username,
      newUser.email,
      newUser.password,
    );
    await expect(page.locator('.error')).toContainText(
      'Цей email уже зареєстровано',
    );
  });
});
