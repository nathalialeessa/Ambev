import { loginAPI } from '../../support/apiHelper';

describe('API - Login', () => {

  it('Deve retornar token válido', () => {

    loginAPI().then((resposta) => {

      expect(resposta.status).to.eq(200);
      expect(resposta.body.authorization)
        .to.not.be.undefined;

    });

  });

});