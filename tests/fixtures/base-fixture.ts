import { mergeTests } from '@playwright/test';
import { test as loginTest } from './login-fixture';
import { test as newUserTest } from './new-user-fixtures';

export const test = mergeTests(loginTest, newUserTest);
export { expect } from '@playwright/test';
