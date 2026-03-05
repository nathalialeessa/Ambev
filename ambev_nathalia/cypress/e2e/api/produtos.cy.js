describe('API - Produtos', () => {

  it('Deve listar produtos com sucesso', () => {

    cy.request({
      method: 'GET',
      url: `${Cypress.env('apiUrl')}/produtos`
    }).then((resposta) => {

      expect(resposta.status).to.eq(200);
      expect(resposta.body.produtos).to.be.an('array');
      expect(resposta.body.quantidade)
        .to.be.greaterThan(0);

    });

  });

});