import { test, expect } from '../fixtures/base-fixture';
import { UserController } from '../../controllers/UserController';
import { faker } from '@faker-js/faker';
import { DEFAULT_PASSWORD } from '../constants';

/*
  перевірка основного сценарію:
  1. Авторизація адміністатором
  2. Створення нового курсу
  3. Додати студента до курсу
  4. Авторизуватися студентом 
  5. Перевірити доступ студента до нового курсу
  6. реєстрація нового користувача
  7. авторизація нового користувача
  8. перевірити доступ нового користувача до курсу по замовчуванню "Перші кроки в автоматизації"

*/

test('login as admin and create course', async ({ page, loginAdmin }) => {});

test('register and login new user', async ({ page, baseURL }) => {
  // Створення нового користувача через API
  const userController = new UserController(page.request, baseURL!);

  const userData = {
    name: faker.internet.username(),
    email: faker.internet.email().toLowerCase(),
    password: DEFAULT_PASSWORD,
  };

  const { user } = await userController.createUser(userData);
  expect(user.email).toBe(userData.email);
  expect(user.role).toBe('STUDENT');

  // Логін нового користувача через API
  const cookie = await userController.loginAsUser(
    userData.email,
    userData.password,
  );
  expect(cookie).toMatch(/^dojo_session=[a-f0-9]{64};/);

  // Перевірка доступу нового користувача до курсу по замовчуванню "Перші кроки в автоматизації"
  await page.goto('/courses');
  await expect(
    page.getByRole('heading', { name: 'Перші кроки в автоматизації' }),
  ).toBeVisible();
});
