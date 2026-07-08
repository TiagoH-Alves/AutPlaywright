import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { LoginActions } from '../actions/LoginActions';
import { readFileSync } from 'fs';
import path from 'path';

let browser: Browser;
let page: Page;
let loginActions: LoginActions;

Before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  loginActions = new LoginActions(page);
});

After(async () => {
  await browser.close();
});

function loadUsers() {
  const filePath = path.resolve(__dirname, '../resources/data/users.json');
  return JSON.parse(readFileSync(filePath, 'utf8'));
}

Given('o usuário acessa a página de login', async () => {
  await loginActions.openLoginPage();
});

When('ele informa as credenciais válidas', async () => {
  const users = loadUsers();
  await loginActions.loginWithCredentials(users.validUser.username, users.validUser.password);
});

When('ele informa as credenciais inválidas', async () => {
  const users = loadUsers();
  await loginActions.loginWithCredentials(users.invalidUser.username, users.invalidUser.password);
});

Then('ele deve ser autenticado com sucesso', async () => {
  await loginActions.expectSuccessfulLogin();
});

Then('ele deve visualizar uma mensagem de erro', async () => {
  await loginActions.expectLoginError('Epic sadface');
});
