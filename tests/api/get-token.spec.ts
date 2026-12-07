import { test } from '@playwright/test';
import { STUDENT_EMAIL, STUDENT_PASSWORD } from '../credentials';

test('get token - check that user logged in', async ({ request }) => {
  const response = await request.post('/api/auth/sign-in', {
    headers: {
      'Content-Type': 'application/json',
      Origin: 'http://127.0.0.1:3106'
    },
    data: { 
      user: {
        email: STUDENT_EMAIL,
        password: STUDENT_PASSWORD
      },
      failOnStatusCode: true,
    }
  });
  const isOk = response.ok();
  const responseBody = await response.json();
  console.log(responseBody);
  console.log('Request successful:', isOk);
});