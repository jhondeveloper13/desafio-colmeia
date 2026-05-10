export class DashboardPage {
  acessar(): void {
    cy.visit("/dashboard");
  }

  clicarPerfil(nome: string): void {
    cy.contains("button, [role='button'], a, div", new RegExp(nome, "i")).should("be.visible").click({ force: true });
  }

  tentarAbrirPerfil(): void {
    this.clicarPerfil("Candidato");
  }

  validarOpcoesPerfilNaoExibidas(): void {
    cy.contains(/logout|sair|minha conta|perfil/i).should("not.exist");
  }

  validarLogoutIndisponivel(): void {
    cy.contains(/logout|sair/i).should("not.exist");
  }
}
