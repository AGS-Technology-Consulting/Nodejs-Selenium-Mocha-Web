/**
 * Framework Configuration
 * Central configuration for the Selenium automation framework
 */

require('dotenv').config();

module.exports = {
  // Base URL for the application under test
  baseUrl: process.env.BASE_URL || 'https://the-internet.herokuapp.com',

  // Browser Configuration
  browser: {
    type: process.env.BROWSER || 'chrome', // chrome, firefox, edge
    headless: process.env.HEADLESS !== 'false',
    windowSize: {
      width: 1920,
      height: 1080
    },
    chromeOptions: {
      args: [
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-blink-features=AutomationControlled',
        '--disable-extensions',
        '--disable-gpu',
        ...(process.env.HEADLESS !== 'false' ? ['--headless=new'] : [])
      ],
      prefs: {
        'download.default_directory': './downloads'
      }
    },
    firefoxOptions: {
      args: [
        ...(process.env.HEADLESS !== 'false' ? ['-headless'] : [])
      ],
      prefs: {
        'browser.download.folderList': 2,
        'browser.download.dir': './downloads'
      }
    }
  },

  // Timeouts (in milliseconds)
  timeouts: {
    implicit: 10000,
    pageLoad: 30000,
    script: 30000,
    element: 10000
  },

  // Screenshot Configuration
  screenshots: {
    enabled: true,
    onFailure: true,
    path: './screenshots',
    format: 'png'
  },

  // Test Data
  testData: {
    validCredentials: {
      username: 'tomsmith',
      password: 'SuperSecretPassword!'
    },
    invalidCredentials: {
      username: 'invaliduser',
      password: 'wrongpassword'
    }
  },

  // API Configuration (for Jenkins integration)
  api: {
    enabled: process.env.JENKINS_URL !== undefined || process.env.BUILD_NUMBER !== undefined,
    baseURL: process.env.API_BASE_URL || 'https://your-api-endpoint.com',
    token: process.env.API_TOKEN || '',
    orgId: process.env.ORG_ID || '',
    createdBy: process.env.CREATED_BY || '',
    timeout: 10000
  },

  // Jenkins Configuration
  jenkins: {
    buildNumber: process.env.BUILD_NUMBER || '',
    buildUrl: process.env.BUILD_URL || '',
    jobName: process.env.JOB_NAME || 'selenium-mocha-framework',
    gitBranch: process.env.GIT_BRANCH || process.env.BRANCH_NAME || 'main',
    gitCommit: process.env.GIT_COMMIT || '',
    triggeredBy: process.env.BUILD_USER || process.env.BUILD_USER_ID || 'jenkins',
    workspace: process.env.WORKSPACE || ''
  },

  // Environment
  environment: process.env.NODE_ENV || 'test'
};
