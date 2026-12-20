import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { RegistrationPage } from '../../pages/registration/RegistrationPage';
import { DEFAULT_PASSWORD } from '../../env';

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

  // Playwright вимагає деструктуризацію першого аргументу фікстури, навіть порожню
  // eslint-disable-next-line no-empty-pattern
  newUser: async ({}, use) => {
    const newUser: NewUser = {
      username: faker.internet.username(),
      email: faker.internet.email().toLowerCase(),
      password: DEFAULT_PASSWORD,
    };

    await use(newUser);
  },
});

export { test, expect };
