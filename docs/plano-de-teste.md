# Plano de Teste - Desafio Colmeia

## Objetivo
Validar os principais fluxos E2E da aplicação Colmeia QA, cobrindo autenticação, dashboard, perfil do usuário, logout, navegação em Campanha, Colmeia Forms e gerenciamento de Banco de dados.

## Escopo
- Login com credenciais válidas.
- Fluxo de esqueci minha senha.
- Acesso ao dashboard após autenticação.
- Interação com perfil do usuário.
- Disponibilidade de logout.
- Navegação pelo menu Campanha.
- Validação de Banco de dados e Colmeia Forms.
- Criação e remoção de banco de dados de teste.

## Fora de escopo
- Testes de API.
- Testes de performance, segurança ou acessibilidade completa.
- Validação visual pixel a pixel.
- Testes em múltiplos navegadores além dos suportados pela execução padrão configurada no Cypress.

## Estratégia de automação
A automação foi criada com Cypress, TypeScript e Cucumber/BDD. Os cenários são escritos em português e organizados por funcionalidade. As interações ficam encapsuladas em Page Objects dentro de `cypress/support/pages`, mantendo os step definitions simples e sem seletores espalhados.

O login reutilizável foi implementado como comando customizado `cy.login()`, consumindo dados da fixture `usuarios.json`.

## Massa de dados
- Usuário válido: `qa@test.com`.
- Senha: `123456`.
- Banco de dados de teste: `Banco QA Automatizado`.

## Cenários automatizados
- Login com credenciais válidas exibindo mensagem incorreta.
- Esqueci minha senha sem fluxo de recuperação aparente.
- Perfil do usuário no dashboard sem exibir opções.
- Logout indisponível via perfil.
- Navegação para Banco de dados e Colmeia Forms.
- Colmeia Forms sem conteúdo funcional.
- Adição de banco de dados.
- Remoção de banco de dados.

## Riscos
- A aplicação não apresenta `data-testid`, então alguns seletores dependem de textos visíveis, atributos semânticos e rotas.
- Mudanças de texto ou layout podem exigir ajustes nos Page Objects.
- Cenários marcados como bug validam o comportamento atual defeituoso para evidenciar o problema, e não o comportamento ideal de negócio.

## Como interpretar cenários marcados com @bug
Cenários com `@bug` descrevem a diferença entre o comportamento esperado e o comportamento obtido. Eles podem passar quando o comportamento defeituoso atual é reproduzido, funcionando como evidência automatizada do bug até que a aplicação seja corrigida.
