export class LoginPage {
  private emailInput = "input[type='email'], input[name='email'], input[placeholder*='mail' i]";
  private passwordInput = "input[type='password'], input[name='password'], input[placeholder*='senha' i]";
  private mensagemLoginIncorreto = "Seu login está incorreto, quer continuar?";

  acessar(): void {
    cy.visit("/");
  }

  preencherEmail(email: string): void {
    cy.get(this.emailInput).should("be.visible").clear().type(email);
  }

  preencherSenha(senha: string): void {
    cy.get(this.passwordInput).should("be.visible").clear().type(senha, { log: false });
  }

  entrar(): void {
    cy.contains("button", /^Entrar$/i).should("be.enabled").click();
  }

  validarMensagemLoginIncorreto(): void {
    cy.contains(this.mensagemLoginIncorreto).should("be.visible");
  }

  continuarAposMensagemIncorreta(): void {
    cy.contains("button", /^Continuar$/i).should("be.visible").click();
  }

  validarRedirecionamentoDashboard(): void {
    cy.location("pathname", { timeout: 15000 }).should("eq", "/dashboard");
  }

  clicarEsqueciSenha(): void {
    cy.contains(/Esqueceu sua senha\?/i).should("be.visible").click();
  }

  validarFluxoRecuperacaoNaoApresentado(): void {
    cy.contains(/recuperar|recuperação|redefinir|nova senha/i).should("not.exist");
    cy.location("pathname").should("not.match", /recuper|senha/i);
  }
}
