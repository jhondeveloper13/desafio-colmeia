import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { LoginPage } from "../pages/LoginPage";

const loginPage = new LoginPage();

Given("que acesso a página de login", () => {
  loginPage.acessar();
});

When("informo o email {string}", (email: string) => {
  loginPage.preencherEmail(email);
});

When("informo a senha {string}", (senha: string) => {
  loginPage.preencherSenha(senha);
});

When("clico em entrar", () => {
  loginPage.entrar();
});

Then("devo visualizar a mensagem {string}", (mensagem: string) => {
  cy.contains(mensagem).should("be.visible");
});

When("clico em continuar", () => {
  loginPage.continuarAposMensagemIncorreta();
});

Then("devo ser redirecionado para o dashboard", () => {
  loginPage.validarRedirecionamentoDashboard();
});

When("clico na opção de esqueci minha senha", () => {
  loginPage.clicarEsqueciSenha();
});

Then("o sistema deveria exibir o fluxo de recuperação de senha", () => {
  cy.log("Comportamento esperado: abrir fluxo de recuperação de senha.");
});

Then("o fluxo de recuperação de senha não é apresentado", () => {
  loginPage.validarFluxoRecuperacaoNaoApresentado();
});
