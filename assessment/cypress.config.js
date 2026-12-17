const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    // NEW in Cypress 16 - public values go here, NOT in env
    expose: {
      backendUrl: "http://localhost:5000",
    },
    // Keep this if you already had it - for secrets only
    env: {
      backendUrl: "http://localhost:5000",
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
  },
});
