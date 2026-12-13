import { expect, test } from '@playwright/test';
import { STUDENT_EMAIL, STUDENT_PASSWORD } from '../credentials';

// login via API
test('login - check that user logged in', async ({ request, baseURL }) => {
  const response = await request.post('/api/auth/sign-in', {
    headers: { Origin: baseURL! },
    data: { email: STUDENT_EMAIL, password: STUDENT_PASSWORD },
    failOnStatusCode: true,
  });
  const responseBody = await response.json();
  expect(responseBody.user.role).toBe('STUDENT');

  const { cookies } = await request.storageState();
  const session = cookies.find(cookie => cookie.name === 'dojo_session');
  expect(session).toBeDefined();
  const sessionValue = session?.value;
  console.log(sessionValue);

  await request.storageState({ path: 'playwright/.auth/student.json' });
});

// logout via API
test('logout - check that user logged out', async ({ request, baseURL }) => {
  const response = await request.post('/api/auth/sign-out', {
    headers: { Origin: baseURL! },
    failOnStatusCode: true,
  });
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody.user).toBeUndefined();
});
