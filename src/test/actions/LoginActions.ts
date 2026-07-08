import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class LoginActions {
  readonly loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }

  async openLoginPage(): Promise<void> {
    await this.loginPage.open();
  }

  async loginWithCredentials(username: string, password: string): Promise<void> {
    await this.loginPage.fillCredentials(username, password);
    await this.loginPage.submit();
  }

  async expectLoginError(text: string): Promise<void> {
    await this.loginPage.expectErrorVisible(text);
  }

  async expectSuccessfulLogin(): Promise<void> {
    await this.loginPage.expectSuccessfulLogin();
  }
}
