describe('Carrinho', () => {

  beforeEach(() => {
    cy.visit('/')

    cy.get('[data-testid="email"]').type('fulano@qa.com')
    cy.get('[data-testid="senha"]').type('teste')
    cy.get('[data-testid="entrar"]').click()

    cy.url().should('include', '/home')
  })

  it('Deve acessar lista de produtos', () => {

  cy.contains('Listar Produtos')
    .click()

  cy.url().should('include', '/admin/listarprodutos')

})

})