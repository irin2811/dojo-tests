import { test, expect } from '../fixtures/login-fixture';

test('login - check that user logged in', async ({ page, loginStudent }) => {
  await page.goto('/dashboard');
  await expect(page.getByText('Вітаємо, Студент')).toBeVisible();
});