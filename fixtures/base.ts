import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export interface TestFixtures {
  loginPage: LoginPage;
  page: Page;
}

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});

export { expect } from '@playwright/test';
