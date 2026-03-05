Cypress.Commands.add('loginAPI', () => {

    cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/login`,
        body: {
            email: Cypress.env('emailAdmin'),
            password: Cypress.env('senhaAdmin')
        }
    }).then((resposta) => {

        expect(resposta.status).to.eq(200);

        Cypress.env('token', resposta.body.authorization);

    });
});