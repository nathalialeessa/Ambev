export const criarUsuarioAPI = (dadosUsuario) => {

  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/usuarios`,
    body: dadosUsuario,
    failOnStatusCode: false
  });

};

export const loginAPI = () => {

  return cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/login`,
    body: {
      email: Cypress.env('emailAdmin'),
      password: Cypress.env('senhaAdmin')
    }
  });

};