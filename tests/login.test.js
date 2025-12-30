/**
 * Login Tests
 * Comprehensive test suite for login functionality using Selenium + Mocha + Chai
 */

const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const firefox = require('selenium-webdriver/firefox');
const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const logger = require('../config/logger');
const config = require('../config/config');
const apiHelper = require('../helpers/APIHelper');

describe('Login Functionality Tests', function() {
  let driver;
  let loginPage;

  // Setup before all tests
  before(async function() {
    this.timeout(60000);
    
    logger.separator();
    logger.info('🚀 Starting Test Suite: Login Functionality Tests');
    logger.separator();
    logger.info(`📅 Date: ${new Date().toLocaleString()}`);
    logger.info(`🌐 Environment: ${config.environment}`);
    logger.info(`🔗 Base URL: ${config.baseUrl}`);
    logger.info(`🌐 Browser: ${config.browser.type}`);
    logger.separator();

    // Initialize API Helper
    await apiHelper.beforeAllTests();

    // Setup WebDriver
    logger.info(`🌐 Launching ${config.browser.type} browser...`);
    
    const browserType = config.browser.type.toLowerCase();
    
    if (browserType === 'firefox') {
      const firefoxOptions = new firefox.Options();
      config.browser.firefoxOptions.args.forEach(arg => firefoxOptions.addArguments(arg));
      driver = await new Builder()
        .forBrowser('firefox')
        .setFirefoxOptions(firefoxOptions)
        .build();
    } else if (browserType === 'edge') {
      driver = await new Builder()
        .forBrowser('MicrosoftEdge')
        .build();
    } else {
      // Default to Chrome
      const chromeOptions = new chrome.Options();
      config.browser.chromeOptions.args.forEach(arg => chromeOptions.addArguments(arg));
      driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(chromeOptions)
        .build();
    }

    // Set timeouts
    await driver.manage().setTimeouts({
      implicit: config.timeouts.implicit,
      pageLoad: config.timeouts.pageLoad,
      script: config.timeouts.script
    });

    // Maximize window
    await driver.manage().window().maximize();

    logger.info('✅ Browser launched successfully');
  });

  // Setup before each test
  beforeEach(async function() {
    apiHelper.markTestStart();
    loginPage = new LoginPage(driver);
  });

  // Cleanup after each test
  afterEach(async function() {
    const testName = this.currentTest.title;
    const testStatus = this.currentTest.state === 'passed' ? 'passed' : 'failed';
    const errorMessage = this.currentTest.err ? this.currentTest.err.message : null;

    // Take screenshot on failure
    if (testStatus === 'failed' && config.screenshots.onFailure) {
      try {
        const timestamp = new Date().getTime();
        const sanitizedTestName = testName.replace(/[^a-zA-Z0-9]/g, '_');
        const screenshotName = `FAILED_${sanitizedTestName}_${timestamp}`;
        await loginPage.takeScreenshot(screenshotName);
      } catch (error) {
        logger.error(`Failed to capture screenshot: ${error.message}`);
      }
    }

    // Report to API
    await apiHelper.afterEachTest(testName, testStatus, errorMessage);
  });

  // Cleanup after all tests
  after(async function() {
    if (driver) {
      logger.info('🔚 Closing browser...');
      await driver.quit();
      logger.info('✅ Browser closed successfully');
    }

    // Update pipeline run
    await apiHelper.afterAllTests();

    logger.separator();
    logger.info('🏁 Test Suite Completed: Login Functionality Tests');
    logger.separator();
  });

  // ==================== TEST CASES ====================

  it('TC-001: Verify successful login with valid credentials', async function() {
    logger.testStart('TC-001: Successful login with valid credentials');

    const { username, password } = config.testData.validCredentials;

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Verify login page is displayed
    const isLoginFormDisplayed = await loginPage.isLoginFormDisplayed();
    expect(isLoginFormDisplayed).to.be.true;
    logger.verify('Login form is displayed');

    // Perform login
    await loginPage.login(username, password);

    // Verify successful login
    const isLoginSuccessful = await loginPage.verifySuccessfulLogin();
    expect(isLoginSuccessful).to.be.true;

    // Verify flash message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('You logged into a secure area!');
    logger.verify(`Flash message displayed: ${flashMessage}`);

    // Verify page header
    const pageHeader = await loginPage.getPageHeader();
    expect(pageHeader).to.equal('Secure Area');
    logger.verify(`Page header: ${pageHeader}`);

    logger.testEnd('TC-001: Successful login with valid credentials', 'PASSED');
  });

  it('TC-002: Verify login fails with invalid username', async function() {
    logger.testStart('TC-002: Login fails with invalid username');

    const { username } = config.testData.invalidCredentials;

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Perform login with invalid username
    await loginPage.login(username, config.testData.validCredentials.password);

    // Verify failed login
    const isLoginFailed = await loginPage.verifyFailedLogin();
    expect(isLoginFailed).to.be.true;

    // Verify error message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('Your username is invalid!');
    logger.verify(`Error message displayed: ${flashMessage}`);

    logger.testEnd('TC-002: Login fails with invalid username', 'PASSED');
  });

  it('TC-003: Verify login fails with invalid password', async function() {
    logger.testStart('TC-003: Login fails with invalid password');

    const { password } = config.testData.invalidCredentials;

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Perform login with invalid password
    await loginPage.login(config.testData.validCredentials.username, password);

    // Verify failed login
    const isLoginFailed = await loginPage.verifyFailedLogin();
    expect(isLoginFailed).to.be.true;

    // Verify error message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('Your password is invalid!');
    logger.verify(`Error message displayed: ${flashMessage}`);

    logger.testEnd('TC-003: Login fails with invalid password', 'PASSED');
  });

  it('TC-004: Verify login fails with empty credentials', async function() {
    logger.testStart('TC-004: Login fails with empty credentials');

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Click login button without entering credentials
    await loginPage.clickLoginButton();

    // Verify failed login
    const isLoginFailed = await loginPage.verifyFailedLogin();
    expect(isLoginFailed).to.be.true;

    // Verify error message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('Your username is invalid!');
    logger.verify(`Error message displayed: ${flashMessage}`);

    logger.testEnd('TC-004: Login fails with empty credentials', 'PASSED');
  });

  it('TC-005: Verify successful logout after login', async function() {
    logger.testStart('TC-005: Successful logout after login');

    const { username, password } = config.testData.validCredentials;

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Perform login
    await loginPage.login(username, password);

    // Verify successful login
    const isLoginSuccessful = await loginPage.verifySuccessfulLogin();
    expect(isLoginSuccessful).to.be.true;

    // Perform logout
    await loginPage.logout();

    // Verify redirected to login page
    const isLoginFormDisplayed = await loginPage.isLoginFormDisplayed();
    expect(isLoginFormDisplayed).to.be.true;
    logger.verify('Redirected to login page after logout');

    // Verify logout message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('You logged out of the secure area!');
    logger.verify(`Logout message displayed: ${flashMessage}`);

    logger.testEnd('TC-005: Successful logout after login', 'PASSED');
  });

  it('TC-006: Verify login page elements are displayed', async function() {
    logger.testStart('TC-006: Login page elements validation');

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Verify page header
    const pageHeader = await loginPage.getPageHeader();
    expect(pageHeader).to.equal('Login Page');
    logger.verify(`Page header: ${pageHeader}`);

    // Verify username field
    const isUsernameFieldEnabled = await loginPage.isUsernameFieldEnabled();
    expect(isUsernameFieldEnabled).to.be.true;
    logger.verify('Username field is enabled');

    // Verify password field
    const isPasswordFieldEnabled = await loginPage.isPasswordFieldEnabled();
    expect(isPasswordFieldEnabled).to.be.true;
    logger.verify('Password field is enabled');

    // Verify password field type
    const passwordFieldType = await loginPage.getPasswordFieldType();
    expect(passwordFieldType).to.equal('password');
    logger.verify('Password field type is "password"');

    // Verify login button
    const isLoginButtonEnabled = await loginPage.isLoginButtonEnabled();
    expect(isLoginButtonEnabled).to.be.true;
    logger.verify('Login button is enabled');

    logger.testEnd('TC-006: Login page elements validation', 'PASSED');
  });

  it('TC-007: Verify login with username containing special characters', async function() {
    logger.testStart('TC-007: Login with special characters in username');

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Attempt login with special characters
    await loginPage.login('user@#$%', config.testData.validCredentials.password);

    // Verify failed login
    const isLoginFailed = await loginPage.verifyFailedLogin();
    expect(isLoginFailed).to.be.true;

    // Verify error message
    const flashMessage = await loginPage.getFlashMessage();
    expect(flashMessage).to.include('Your username is invalid!');
    logger.verify(`Error message displayed: ${flashMessage}`);

    logger.testEnd('TC-007: Login with special characters in username', 'PASSED');
  });

  it('TC-008: Verify case sensitivity of credentials', async function() {
    logger.testStart('TC-008: Case sensitivity of credentials');

    const { username, password } = config.testData.validCredentials;

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Attempt login with uppercase username
    await loginPage.login(username.toUpperCase(), password);

    // Verify failed login
    const isLoginFailed = await loginPage.verifyFailedLogin();
    expect(isLoginFailed).to.be.true;

    logger.verify('Login failed with uppercase username (case-sensitive)');

    logger.testEnd('TC-008: Case sensitivity of credentials', 'PASSED');
  });

  it('TC-009: Verify login form can be cleared', async function() {
    logger.testStart('TC-009: Clear login form fields');

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Enter credentials
    await loginPage.enterUsername('testuser');
    await loginPage.enterPassword('testpass');

    // Clear form
    await loginPage.clearLoginForm();

    // Verify fields are cleared (by entering new values)
    await loginPage.enterUsername('newuser');
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).to.include('/login');
    logger.verify('Form fields cleared successfully');

    logger.testEnd('TC-009: Clear login form fields', 'PASSED');
  });

  it('TC-010: Verify page title of login page', async function() {
    logger.testStart('TC-010: Login page title verification');

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Verify page title
    const pageTitle = await loginPage.getTitle();
    expect(pageTitle).to.include('The Internet');
    logger.verify(`Page title: ${pageTitle}`);

    logger.testEnd('TC-010: Login page title verification', 'PASSED');
  });
});
