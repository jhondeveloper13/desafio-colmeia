import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { DashboardPage } from "../pages/DashboardPage";

const dashboardPage = new DashboardPage();

Given("que estou autenticado no sistema", () => {
  cy.login();
});

When("clico no botão de perfil {string}", (nome: string) => {
  dashboardPage.clicarPerfil(nome);
});

When("tento acessar as opções do perfil", () => {
  dashboardPage.tentarAbrirPerfil();
});

Then("o sistema deveria exibir as opções do perfil", () => {
  cy.log("Comportamento esperado: abrir menu do perfil do usuário.");
});

Then("deveria exibir a opção de logout", () => {
  cy.log("Comportamento esperado: o menu do perfil deve conter opção de logout.");
});

Then("nenhuma opção é exibida", () => {
  dashboardPage.validarOpcoesPerfilNaoExibidas();
});

Then("deveria existir uma opção para sair do sistema", () => {
  cy.log("Comportamento esperado: existir ação acessível de logout.");
});

Then("a opção de logout não está disponível", () => {
  dashboardPage.validarLogoutIndisponivel();
});
