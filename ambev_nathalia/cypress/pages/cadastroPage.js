class CadastroPage {

  acessarPaginaCadastro() {
    cy.contains('Cadastre-se').click();
  }

  preencherFormulario(nome, email, senha) {
    cy.get('[data-testid="nome"]').type(nome);
    cy.get('[data-testid="email"]').type(email);
    cy.get('[data-testid="password"]').type(senha);
  }

  marcarAdministrador() {
    cy.get('[data-testid="checkbox"]').click();
  }

  clicarCadastrar() {
    cy.get('[data-testid="cadastrar"]').click();
  }

}

export default new CadastroPage();