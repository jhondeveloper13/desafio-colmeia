export class BancoDeDadosPage {
  acessar(): void {
    cy.visit("/dashboard/campanha");
    cy.contains(/Bancos? de dados/i).should("be.visible").click();
    cy.contains(/Bancos? de dados/i).should("be.visible");
  }

  adicionar(nome: string): void {
    cy.contains("button, a, [role='button']", /criar|adicionar|novo/i).should("be.visible").click();

    cy.get(".fixed, [role='dialog']")
      .should("be.visible")
      .within(() => {
        cy.get("input[type='text'], input[name*='nome'], input[placeholder*='nome']").should("be.visible").clear().type(nome);
        cy.contains("button", /^Salvar$/i).should("be.enabled").click();
      });
  }

  garantirExistencia(nome: string): void {
    cy.get("body").then(($body) => {
      if (!$body.text().includes(nome)) {
        this.adicionar(nome);
      }
    });
    this.validarNaListagem(nome);
  }

  validarNaListagem(nome: string): void {
    cy.contains(nome, { timeout: 15000 }).should("be.visible");
  }

  remover(nome: string): void {
    cy.contains("tr, li, div", nome)
      .should("be.visible")
      .within(() => {
        cy.get("button, [role='button']").first().click({ force: true });
      });

    cy.get("body").then(($body) => {
      if ($body.text().match(/confirmar|sim|excluir|remover/i)) {
        cy.contains("button", /confirmar|sim|excluir|remover/i).click({ force: true });
      }
    });
  }

  validarAusenteDaListagem(nome: string): void {
    cy.contains(nome).should("not.exist");
  }
}