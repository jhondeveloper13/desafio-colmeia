import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { CampanhaPage } from "../pages/CampanhaPage";

const campanhaPage = new CampanhaPage();

Given("acesso o menu Campanha", () => {
  campanhaPage.acessarMenuCampanha();
});

When("clico na opção {string}", (opcao: string) => {
  campanhaPage.clicarOpcao(opcao);
});

Then("devo visualizar o título {string}", (titulo: string) => {
  campanhaPage.validarTitulo(titulo);
});

Then("a página deveria apresentar conteúdo funcional", () => {
  cy.log("Comportamento esperado: a página deve conter recursos funcionais de criação ou gestão.");
});

Then("a página é exibida vazia", () => {
  campanhaPage.validarColmeiaFormsSemConteudoFuncional();
});
