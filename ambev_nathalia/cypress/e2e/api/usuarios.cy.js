import { criarUsuarioAPI } from '../../support/apiHelper';

describe('API - Usuários', () => {

  it('Deve cadastrar usuário com sucesso', () => {

    const usuario = {
      nome: 'Usuário API',
      email: `api_${Date.now()}@teste.com`,
      password: '123456',
      administrador: 'true'
    };

    criarUsuarioAPI(usuario)
      .then((resposta) => {

        expect(resposta.status).to.eq(201);
        expect(resposta.body.message)
          .to.eq('Cadastro realizado com sucesso');

      });

  });

});