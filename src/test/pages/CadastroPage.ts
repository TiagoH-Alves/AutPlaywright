import { expect, Locator, Page } from '@playwright/test';

export class CadastroPage {
  private readonly page: Page;
  private readonly nomeInput: Locator;
  private readonly sobrenomeInput: Locator;
  private readonly cpfInput: Locator;
  private readonly nascimentoInput: Locator;
  private readonly emailInput: Locator;
  private readonly telefoneInput: Locator;
  private readonly cepInput: Locator;
  private readonly enderecoInput: Locator;
  private readonly estadoSelect: Locator;
  private readonly cidadeSelect: Locator;
  private readonly sexoSelect: Locator;
  private readonly contatoSelect: Locator;
  private readonly documentoInput: Locator;
  private readonly enviarButton: Locator;
  private readonly sucessoMessage: Locator;
  private readonly erroMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nomeInput = page.locator('input[name="nome"]');
    this.sobrenomeInput = page.locator('input[name="sobrenome"]');
    this.cpfInput = page.locator('input[name="cpf"]');
    this.nascimentoInput = page.locator('input[name="nascimento"]');
    this.emailInput = page.locator('input[name="email"]');
    this.telefoneInput = page.locator('input[name="telefone"]');
    this.cepInput = page.locator('input[name="cep"]');
    this.enderecoInput = page.locator('input[name="endereco"]');
    this.estadoSelect = page.locator('select[name="estado"]');
    this.cidadeSelect = page.locator('select[name="cidade"]');
    this.sexoSelect = page.locator('select[name="sexo"]');
    this.contatoSelect = page.locator('select[name="contato"]');
    this.documentoInput = page.locator('input[type="file"]');
    this.enviarButton = page.getByRole('button', { name: 'Enviar' });
    this.sucessoMessage = page.locator('text=Cadastro realizado com sucesso.');
    this.erroMessage = page.locator('text=Valide os campos obrigatórios!');
  }

  async open(): Promise<void> {
    await this.page.goto('file://' + require('path').resolve(__dirname, '../resources/html/cadastro.html'));
  }

  async preencherNome(value: string): Promise<void> {
    await this.nomeInput.fill(value);
  }

  async preencherSobrenome(value: string): Promise<void> {
    await this.sobrenomeInput.fill(value);
  }

  async preencherCpf(value: string): Promise<void> {
    await this.cpfInput.fill(value);
  }

  async preencherDataNascimento(value: string): Promise<void> {
    await this.nascimentoInput.fill(value);
  }

  async preencherEmail(value: string): Promise<void> {
    await this.emailInput.fill(value);
  }

  async preencherTelefone(value: string): Promise<void> {
    await this.telefoneInput.fill(value);
  }

  async preencherCep(value: string): Promise<void> {
    await this.cepInput.fill(value);
  }

  async preencherEndereco(value: string): Promise<void> {
    await this.enderecoInput.fill(value);
  }

  async selecionarEstado(value: string): Promise<void> {
    await this.estadoSelect.selectOption({ label: value });
  }

  async selecionarCidade(value: string): Promise<void> {
    await this.cidadeSelect.selectOption({ label: value });
  }

  async selecionarSexo(value: string): Promise<void> {
    await this.sexoSelect.selectOption({ label: value });
  }

  async selecionarContatoPreferencial(value: string): Promise<void> {
    await this.contatoSelect.selectOption({ label: value });
  }

  async anexarDocumento(): Promise<void> {
    await this.documentoInput.setInputFiles('src/test/resources/data/sample.pdf');
  }

  async clicarEnviar(): Promise<void> {
    await this.enviarButton.click();
  }

  async validarMensagemSucesso(texto: string): Promise<void> {
    await expect(this.sucessoMessage).toBeVisible();
    await expect(this.sucessoMessage).toContainText(texto);
  }

  async validarMensagemErro(texto: string): Promise<void> {
    await expect(this.erroMessage).toBeVisible();
    await expect(this.erroMessage).toContainText(texto);
  }
}
