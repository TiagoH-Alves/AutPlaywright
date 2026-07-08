import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { CadastroActions } from '../actions/CadastroActions';

let browser: Browser;
let page: Page;
let cadastroActions: CadastroActions;

Before(async () => {
  browser = await chromium.launch({ headless: true });
  page = await browser.newPage();
  cadastroActions = new CadastroActions(page);
});

After(async () => {
  await browser.close();
});

Given('que o usuário acessa a página de cadastro', async () => {
  await cadastroActions.abrirPaginaCadastro();
});

When('o usuário preenche o nome {string}', async (nome: string) => {
  await cadastroActions.preencherNome(nome);
});

When('preenche o sobrenome {string}', async (sobrenome: string) => {
  await cadastroActions.preencherSobrenome(sobrenome);
});

When('preenche o CPF {string}', async (cpf: string) => {
  await cadastroActions.preencherCpf(cpf);
});

When('preenche a data de nascimento {string}', async (data: string) => {
  await cadastroActions.preencherDataNascimento(data);
});

When('preenche o e-mail {string}', async (email: string) => {
  await cadastroActions.preencherEmail(email);
});

When('preenche o telefone {string}', async (telefone: string) => {
  await cadastroActions.preencherTelefone(telefone);
});

When('preenche o CEP {string}', async (cep: string) => {
  await cadastroActions.preencherCep(cep);
});

When('preenche o endereço {string}', async (endereco: string) => {
  await cadastroActions.preencherEndereco(endereco);
});

When('seleciona o estado {string}', async (estado: string) => {
  await cadastroActions.selecionarEstado(estado);
});

When('seleciona a cidade {string}', async (cidade: string) => {
  await cadastroActions.selecionarCidade(cidade);
});

When('seleciona o sexo {string}', async (sexo: string) => {
  await cadastroActions.selecionarSexo(sexo);
});

When('seleciona o contato preferencial {string}', async (contato: string) => {
  await cadastroActions.selecionarContatoPreferencial(contato);
});

When('anexa um documento', async () => {
  await cadastroActions.anexarDocumento();
});

When('clica no botão Enviar', async () => {
  await cadastroActions.clicarEnviar();
});

When('o usuário clica no botão Enviar', async () => {
  await cadastroActions.clicarEnviar();
});

Then('o sistema exibe a mensagem de sucesso {string}', async (mensagem: string) => {
  await cadastroActions.validarMensagemSucesso(mensagem);
});

Then('o sistema exibe a mensagem de erro {string}', async (mensagem: string) => {
  await cadastroActions.validarMensagemErro(mensagem);
});
