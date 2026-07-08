import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.getLocator('[data-test="username"]');
    this.passwordInput = this.getLocator('[data-test="password"]');
    this.loginButton = this.getLocator('[data-test="login-button"]');
    this.errorMessage = this.getLocator('[data-test="error"]');
  }

  async open(): Promise<void> {
    await this.goto('/');
    await this.waitForLoaded();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectErrorMessage(text: string): Promise<void> {
    await this.errorMessage.waitFor({ state: 'visible' });
    await expect(this.errorMessage).toContainText(text);
  }
}
