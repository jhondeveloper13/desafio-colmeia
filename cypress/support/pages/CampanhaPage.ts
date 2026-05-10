export class CampanhaPage {
  acessarMenuCampanha(): void {
    cy.visit("/dashboard/campanha");
    cy.location("pathname").should("include", "/dashboard/campanha");
  }

  clicarOpcao(opcao: string): void {
    cy.contains(this.textoOpcao(opcao)).should("be.visible").click();
  }

  validarTitulo(titulo: string): void {
    cy.contains(this.textoOpcao(titulo)).should("be.visible");
  }

  validarColmeiaFormsSemConteudoFuncional(): void {
    cy.contains(/criar|novo|adicionar|formulário|pergunta|campo/i).should("not.exist");
  }

  private textoOpcao(texto: string): RegExp {
    if (/^Banco de dados$/i.test(texto)) {
      return /Bancos? de dados/i;
    }

    return new RegExp(texto, "i");
  }
}