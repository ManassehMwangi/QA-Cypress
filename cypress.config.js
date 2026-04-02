const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://cognicare-pi.vercel.app',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    adminEmail: 'admin@example.com',
    adminPassword: 'admin123',
    userEmail: 'user@example.com',
    userPassword: 'user123',
  },
  reporter: 'mochawesome',
  reporterOptions: {
    overwrite: false,
    html: false,
    json: true,
  },
})