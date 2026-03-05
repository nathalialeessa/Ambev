import loginPage from '../../pages/loginPage';

describe('Login - Frontend', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve realizar login com sucesso', () => {

    loginPage.preencherEmail(Cypress.env('emailAdmin'));
    loginPage.preencherSenha(Cypress.env('senhaAdmin'));
    loginPage.clicarEntrar();

    cy.url().should('include', '/home');
    cy.contains('Serverest Store').should('be.visible');

  });

});