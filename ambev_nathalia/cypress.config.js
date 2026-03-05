const { defineConfig } = require("cypress");

module.exports = defineConfig({

  e2e: {

    baseUrl: "https://front.serverest.dev",

    setupNodeEvents(on, config) {
      // aqui ficam plugins se precisar
    }

  },

  env: {
    apiUrl: "https://serverest.dev",
    emailAdmin: "admin@teste.com",
    senhaAdmin: "123456"
  }

});
