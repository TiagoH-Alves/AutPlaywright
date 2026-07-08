# AutPlay

Framework profissional de automação web com Playwright, TypeScript, Cucumber e Gherkin para estudos, portfólio e evolução para testes BDD reais.

## Objetivo

Esta estrutura foi organizada para separar claramente:
- cenários de negócio em Gherkin;
- interações com a interface em Page Objects;
- fluxos de negócio em Actions;
- tradução dos cenários em Steps.

## Estrutura do projeto

- src/test/pages: objetos de página.
- src/test/actions: ações de negócio reutilizáveis.
- src/test/steps: mapeamento dos passos do Gherkin.
- src/test/resources/features: cenários em Gherkin.
- src/test/resources/html: páginas locais de exemplo para execução.
- src/test/resources/data: dados e arquivos auxiliares.
- reports: relatórios e artefatos de execução.

## Pré-requisitos

- Node.js 18+
- npm
- navegador Chromium instalado

## Como começar

1. Instale as dependências:
   npm install
2. Copie o arquivo .env.example para .env e ajuste os valores, se necessário.
3. Instale o navegador Chromium:
   npm run prepare:browsers
4. Execute os testes BDD:
   npm run test:bdd

## Execução por tags

A runner suporta filtros por tag para rodar cenários específicos.

Exemplos:
- npm run test:bdd -- --tags @smoke
- npm run test:bdd -- --tags @regression
- npm run test:bdd -- --tags @frontend

## Funcionalidades

- Automação web com Playwright.
- Padrão BDD com Gherkin.
- Arquitetura com Pages, Actions e Steps.
- Suporte a ambientes DEV, QA, HML e PROD.
- Relatórios, screenshots, vídeos e traces.
- Estrutura preparada para evolução para CI/CD.

## Padrões adotados

- Clean Code
- SOLID
- DRY
- KISS
- Page Object Model
- Component Object Model (base preparada)
- Tipagem forte com TypeScript
- Uso de seletores sem XPath sempre que possível
- Assertions oficiais do Playwright
