import { test as base, expect } from '@playwright/test';
import { RegistrationPage } from '../../pages/registration/RegistrationPage';
import { DEFAULT_PASSWORD } from '../constants';

type NewUser = {
  username: string;
  email: string;
  password: string;
};

type MyFixtures = {
  registrationPage: RegistrationPage;
  newUser: NewUser;
};

const test = base.extend<MyFixtures>({
  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);

    await use(registrationPage);
  },
  
  newUser: async ({}, use) => {
    const timestamp = Date.now();

    const newUser: NewUser = {
      username: `user${timestamp}`,
      email: `user${timestamp}@example.com`,
      password: DEFAULT_PASSWORD
    };

    await use(newUser);
  }
});

export { test, expect };
