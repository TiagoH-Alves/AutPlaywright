# AGENTS.md

## Objetivo
Este repositório é uma framework de automação web com Playwright, TypeScript e BDD em Gherkin.

## Regras principais
- Preserve a arquitetura em Pages, Actions, Steps e Features.
- Mantenha o código limpo, legível e com responsabilidade única.
- Evite abstrações desnecessárias.
- Use Playwright com locators sem XPath sempre que possível.
- Prefira tipagem forte em TypeScript.
- Não introduza referências a API neste repositório.
- Mantenha os cenários em Gherkin legíveis e bem nomeados.

## Estrutura esperada
- src/test/pages
- src/test/actions
- src/test/steps
- src/test/resources/features
- src/test/resources/html
- src/test/resources/data

## Comandos principais
- npm install
- npm run build
- npm run test:bdd
- npm run test:bdd -- --tags @smoke
- npm run test:bdd -- --tags @regression

## Boas práticas
- Atualize o README sempre que adicionar ou mudar funcionalidades principais.
- Mantenha as tags de cenários consistentes com o objetivo do teste.
- Se alterar a runner, garanta que o filtro por tags continue funcionando.
- Sempre valide com npm run build após mudanças relevantes.
