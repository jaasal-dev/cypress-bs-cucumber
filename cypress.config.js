const { defineConfig } = require('cypress')
const browserstackTestObservabilityPlugin = require('browserstack-cypress-cli/bin/testObservability/plugin')
const cucumber = require('cypress-cucumber-preprocessor').default

const fs = require('fs')
const pdf = require('pdf-parse')
const path = require('path')

const repoRoot = path.join(__dirname, '..', "cypress/downloads")

const parsePdf = async (pdfName) => {
  const pdfPathname = path.join(repoRoot, pdfName)
  let dataBuffer = fs.readFileSync(pdfPathname);
  return await pdf(dataBuffer)
}

module.exports = defineConfig({
  env: {
    testUser: 'tester@example.com',
    testPass: 'redacted',
  },
  numTestsKeptInMemory: 1,
  experimentalMemoryManagement: true,
  viewportWidth: 1920,
  viewportHeight: 1080,
  defaultCommandTimeout: 10000,
  trashAssetsBeforeRuns: false,
  videosFolder: 'data/cypress/videos',
  screenshotsFolder: 'data/cypress/screenshots',
  video: true,
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'data/cypress/mochawesome-report-test',
    reportFilename: 'report-test',
    overwrite: false,
    html: true,
    json: false,
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    baseUrl: 'https://www.google.com',
    excludeSpecPattern: '{**/examples/*.js,mobile.cy.js}',
    specPattern: 'cypress/e2e/**/*.cy.{js,feature}',
    supportFile: 'cypress/e2e/support/e2e.js',
    setupNodeEvents(on, config) {
      browserstackTestObservabilityPlugin(on, config);
      const customTasks = {
        log(message) {
          console.log(message);
          return null;
        },
        getPdfContent(pdfName) {
          return parsePdf(pdfName);
        },
        generateOTP: require('cypress-otp'),
      };

      on('file:preprocessor', cucumber());

      on('task', customTasks);

      return config;

    },
  },
})
