import cadastroPage from '../../pages/cadastroPage';

describe('Cadastro - Frontend', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve cadastrar usuário administrador', () => {

    const emailUnico = `qa_${Date.now()}@teste.com`;

    cadastroPage.acessarPaginaCadastro();

    cadastroPage.preencherFormulario(
      'Usuário QA',
      emailUnico,
      '123456'
    );

    cadastroPage.marcarAdministrador();
    cadastroPage.clicarCadastrar();

    cy.contains('Cadastro realizado com sucesso')
      .should('be.visible');

  });

});