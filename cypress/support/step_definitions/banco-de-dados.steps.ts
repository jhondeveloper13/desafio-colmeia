import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { BancoDeDadosPage } from "../pages/BancoDeDadosPage";

const bancoDeDadosPage = new BancoDeDadosPage();

Given("acesso a opção Banco de dados", () => {
  bancoDeDadosPage.acessar();
});

Given("que existe um banco de dados chamado {string}", (nome: string) => {
  bancoDeDadosPage.garantirExistencia(nome);
});

When("adiciono um novo banco de dados com nome {string}", (nome: string) => {
  bancoDeDadosPage.adicionar(nome);
});

When("removo o banco de dados {string}", (nome: string) => {
  bancoDeDadosPage.remover(nome);
});

Then("o banco de dados {string} deve ser exibido na listagem", (nome: string) => {
  bancoDeDadosPage.validarNaListagem(nome);
});

Then("o banco de dados {string} não deve ser exibido na listagem", (nome: string) => {
  bancoDeDadosPage.validarAusenteDaListagem(nome);
});
