import { LoginPage } from "./pages/LoginPage";

declare global {
  namespace Cypress {
    interface Chainable {
      login(): Chainable<void>;
    }
  }
}

Cypress.Commands.add("login", () => {
  const loginPage = new LoginPage();

  cy.fixture("usuarios").then(({ usuarioValido }) => {
    loginPage.acessar();
    loginPage.preencherEmail(usuarioValido.email);
    loginPage.preencherSenha(usuarioValido.senha);
    loginPage.entrar();
    loginPage.continuarAposMensagemIncorreta();
    loginPage.validarRedirecionamentoDashboard();
  });
});

export {};
