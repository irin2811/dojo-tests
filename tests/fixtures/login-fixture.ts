import { test as base, expect, BrowserContext } from '@playwright/test';
import { STUDENT_EMAIL, STUDENT_PASSWORD, ADMIN_EMAIL, ADMIN_PASSWORD } from '../credentials';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type MyFixtures = {
  loginStudent: User;
  loginAdmin: User;
};

const test = base.extend<MyFixtures>({

  loginStudent: async ({context, baseURL}, use) => {
    const response = await context.request.post('/api/auth/sign-in', {
        headers: { Origin: baseURL! },
        data: { email: STUDENT_EMAIL, password: STUDENT_PASSWORD },
        failOnStatusCode: true,
      });
    
    const token = await getSessionToken(context);
    expect(token).toMatch(/^[a-f0-9]{64}$/);

    const { user } = await response.json();
    await saveUserState(user, context);

    await use(user);
  },

  loginAdmin: async ({context, baseURL}, use) => {
    const response = await context.request.post('/api/auth/sign-in', {
        headers: { Origin: baseURL! },
        data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
        failOnStatusCode: true,
      });

    const token = await getSessionToken(context);
    expect(token).toMatch(/^[a-f0-9]{64}$/);

    const { user } = await response.json();
    await saveUserState(user, context);

    await use(user);
  }
});

async function getSessionToken(context: BrowserContext) {
  const cookies = await context.cookies();
  return cookies.find(cookie => cookie.name === 'dojo_session')?.value;
}

async function saveUserState(user: User, context: BrowserContext) {
  if (user.role === 'ADMIN') {
    await context.storageState({ path: 'playwright/.auth/admin.json' });
  } else if (user.role === 'STUDENT') {
    await context.storageState({ path: 'playwright/.auth/student.json' });
  }
  console.log(user)
}

export { test, expect };
