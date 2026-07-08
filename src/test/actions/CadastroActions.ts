import { Page } from '@playwright/test';
import { CadastroPage } from '../pages/CadastroPage';

export class CadastroActions {
  private readonly cadastroPage: CadastroPage;

  constructor(page: Page) {
    this.cadastroPage = new CadastroPage(page);
  }

  async abrirPaginaCadastro(): Promise<void> {
    await this.cadastroPage.open();
  }

  async preencherNome(valor: string): Promise<void> {
    await this.cadastroPage.preencherNome(valor);
  }

  async preencherSobrenome(valor: string): Promise<void> {
    await this.cadastroPage.preencherSobrenome(valor);
  }

  async preencherCpf(valor: string): Promise<void> {
    await this.cadastroPage.preencherCpf(valor);
  }

  async preencherDataNascimento(valor: string): Promise<void> {
    await this.cadastroPage.preencherDataNascimento(valor);
  }

  async preencherEmail(valor: string): Promise<void> {
    await this.cadastroPage.preencherEmail(valor);
  }

  async preencherTelefone(valor: string): Promise<void> {
    await this.cadastroPage.preencherTelefone(valor);
  }

  async preencherCep(valor: string): Promise<void> {
    await this.cadastroPage.preencherCep(valor);
  }

  async preencherEndereco(valor: string): Promise<void> {
    await this.cadastroPage.preencherEndereco(valor);
  }

  async selecionarEstado(valor: string): Promise<void> {
    await this.cadastroPage.selecionarEstado(valor);
  }

  async selecionarCidade(valor: string): Promise<void> {
    await this.cadastroPage.selecionarCidade(valor);
  }

  async selecionarSexo(valor: string): Promise<void> {
    await this.cadastroPage.selecionarSexo(valor);
  }

  async selecionarContatoPreferencial(valor: string): Promise<void> {
    await this.cadastroPage.selecionarContatoPreferencial(valor);
  }

  async anexarDocumento(): Promise<void> {
    await this.cadastroPage.anexarDocumento();
  }

  async clicarEnviar(): Promise<void> {
    await this.cadastroPage.clicarEnviar();
  }

  async validarMensagemSucesso(texto: string): Promise<void> {
    await this.cadastroPage.validarMensagemSucesso(texto);
  }

  async validarMensagemErro(texto: string): Promise<void> {
    await this.cadastroPage.validarMensagemErro(texto);
  }
}
