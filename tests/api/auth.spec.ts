import { test, expect } from '../fixtures/base-fixture';
import { BASE_URL, STUDENT_EMAIL, STUDENT_PASSWORD } from '../../env';

test('login - check that user logged in', async ({ request }) => {
  const response = await request.post('/api/auth/sign-in', {
    headers: { Origin: BASE_URL },
    data: { email: STUDENT_EMAIL, password: STUDENT_PASSWORD },
    failOnStatusCode: true,
  });
  const responseBody = await response.json();
  expect(responseBody).toEqual({
    user: {
      id: expect.any(String),
      name: expect.any(String),
      email: STUDENT_EMAIL,
      role: 'STUDENT',
    },
  });

  const { cookies } = await request.storageState();
  const session = cookies.find((cookie) => cookie.name === 'dojo_session');
  expect(session).toBeDefined();
});

test('logout - check that user logged out', async ({
  page,
  context,
  loginStudent,
}) => {
  const session = (await context.cookies()).find(
    (c) => c.name === 'dojo_session',
  );
  expect(session).toBeDefined();

  await page.goto('/dashboard');
  await expect(page.getByText(`Вітаємо, ${loginStudent.name}`)).toBeVisible();

  const response = await page.request.post('/api/auth/sign-out', {
    headers: { Origin: BASE_URL },
    failOnStatusCode: true,
  });
  expect(await response.json()).toEqual({ ok: true });

  expect(
    (await context.cookies()).find((c) => c.name === 'dojo_session'),
  ).toBeUndefined();

  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/sign-in/);
});
