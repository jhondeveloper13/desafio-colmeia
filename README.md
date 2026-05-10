# Desafio Colmeia - Cypress BDD

Framework de automação E2E criado para o desafio técnico QA da Colmeia.

## Stack utilizada
- Cypress
- TypeScript
- Cucumber/BDD com `@badeball/cypress-cucumber-preprocessor`
- Esbuild com `@bahmutov/cypress-esbuild-preprocessor`

## Pré-requisitos
- Node.js 18 ou superior
- npm

## Como instalar
```bash
npm install
```

## Como executar em modo interativo
```bash
npm run cy:open
```

## Como executar em modo headless
```bash
npm run cy:run
```

## Validação TypeScript
```bash
npm run typecheck
```

## Estrutura de pastas
```text
cypress/
  e2e/
    features/
      login.feature
      dashboard.feature
      campanha.feature
      banco-de-dados.feature
  fixtures/
    usuarios.json
  support/
    pages/
      LoginPage.ts
      DashboardPage.ts
      CampanhaPage.ts
      BancoDeDadosPage.ts
    step_definitions/
      login.steps.ts
      dashboard.steps.ts
      campanha.steps.ts
      banco-de-dados.steps.ts
    commands.ts
    e2e.ts
docs/
  plano-de-teste.md
  bugs-evidenciados.md
```

## Cenários cobertos
- Login com credenciais válidas.
- Esqueci minha senha.
- Perfil do usuário no dashboard.
- Logout.
- Navegação pelo menu Campanha.
- Validação de Banco de dados.
- Validação de Colmeia Forms.
- Criação e remoção do banco `Banco QA Automatizado`.

## Bugs encontrados
Os bugs evidenciados estão documentados em `docs/bugs-evidenciados.md`:

- Login válido exibe mensagem incorreta.
- Esqueci minha senha não apresenta fluxo de recuperação.
- Perfil do usuário não abre opções.
- Logout não está acessível.
- Colmeia Forms é exibido sem conteúdo funcional aparente.

## Observações
- Os cenários estão escritos em português e usam tags como `@smoke`, `@login`, `@bug`, `@campanha` e `@regression`.
- Os seletores ficam centralizados em Page Objects, evitando duplicidade nos steps.
- Credenciais e massa fixa ficam em fixtures.
- Cenários com `@bug` podem validar o comportamento atual defeituoso para documentar a falha até que a aplicação seja corrigida.
