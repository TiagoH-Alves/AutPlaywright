import { expect, Locator } from '@playwright/test';

export async function expectText(locator: Locator, text: string): Promise<void> {
  await expect(locator).toContainText(text);
}
