/**
 * Base Page Object
 * Common methods for all page objects using Selenium WebDriver
 */

const { By, until } = require('selenium-webdriver');
const logger = require('../config/logger');
const config = require('../config/config');
const path = require('path');
const fs = require('fs-extra');

class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.config = config;
  }

  /**
   * Navigate to URL
   * @param {string} url - URL to navigate to
   */
  async navigateTo(url) {
    logger.action(`Navigating to: ${url}`);
    await this.driver.get(url);
  }

  /**
   * Wait for element to be located
   * @param {By} locator - Element locator
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(locator, timeout = this.config.timeouts.element) {
    logger.action(`Waiting for element: ${locator}`);
    return await this.driver.wait(until.elementLocated(locator), timeout);
  }

  /**
   * Wait for element to be visible
   * @param {By} locator - Element locator
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElementVisible(locator, timeout = this.config.timeouts.element) {
    const element = await this.waitForElement(locator, timeout);
    await this.driver.wait(until.elementIsVisible(element), timeout);
    return element;
  }

  /**
   * Click on element
   * @param {By} locator - Element locator
   */
  async click(locator) {
    const element = await this.waitForElementVisible(locator);
    logger.action(`Clicking on: ${locator}`);
    await element.click();
  }

  /**
   * Type text into input field
   * @param {By} locator - Element locator
   * @param {string} text - Text to type
   * @param {boolean} clear - Clear field before typing
   */
  async type(locator, text, clear = true) {
    const element = await this.waitForElementVisible(locator);
    if (clear) {
      await element.clear();
    }
    logger.action(`Typing "${text}" into: ${locator}`);
    await element.sendKeys(text);
  }

  /**
   * Get text content of element
   * @param {By} locator - Element locator
   * @returns {Promise<string>} Text content
   */
  async getText(locator) {
    const element = await this.waitForElementVisible(locator);
    logger.action(`Getting text from: ${locator}`);
    return await element.getText();
  }

  /**
   * Check if element is visible
   * @param {By} locator - Element locator
   * @param {number} timeout - Timeout in milliseconds
   * @returns {Promise<boolean>} True if visible
   */
  async isVisible(locator, timeout = 3000) {
    try {
      await this.waitForElementVisible(locator, timeout);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if element exists
   * @param {By} locator - Element locator
   * @returns {Promise<boolean>} True if exists
   */
  async exists(locator) {
    try {
      await this.driver.findElement(locator);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get attribute value
   * @param {By} locator - Element locator
   * @param {string} attribute - Attribute name
   * @returns {Promise<string>} Attribute value
   */
  async getAttribute(locator, attribute) {
    const element = await this.waitForElementVisible(locator);
    logger.action(`Getting attribute "${attribute}" from: ${locator}`);
    return await element.getAttribute(attribute);
  }

  /**
   * Get current URL
   * @returns {Promise<string>} Current URL
   */
  async getCurrentUrl() {
    return await this.driver.getCurrentUrl();
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getTitle() {
    return await this.driver.getTitle();
  }

  /**
   * Take screenshot
   * @param {string} filename - Screenshot filename
   * @returns {Promise<string>} Screenshot path
   */
  async takeScreenshot(filename) {
    const screenshotPath = path.join(
      process.cwd(),
      this.config.screenshots.path,
      `${filename}.png`
    );

    logger.action(`Taking screenshot: ${filename}`);

    // Ensure screenshots directory exists
    fs.ensureDirSync(path.dirname(screenshotPath));

    const screenshot = await this.driver.takeScreenshot();
    fs.writeFileSync(screenshotPath, screenshot, 'base64');

    logger.info(`📸 Screenshot saved: ${screenshotPath}`);
    return screenshotPath;
  }

  /**
   * Wait for specified time
   * @param {number} milliseconds - Time to wait in milliseconds
   */
  async wait(milliseconds) {
    logger.action(`Waiting for ${milliseconds}ms`);
    await this.driver.sleep(milliseconds);
  }

  /**
   * Refresh page
   */
  async refresh() {
    logger.action('Refreshing page');
    await this.driver.navigate().refresh();
  }

  /**
   * Execute JavaScript
   * @param {string} script - JavaScript to execute
   * @param {...any} args - Arguments to pass to script
   * @returns {Promise<any>} Result of execution
   */
  async executeScript(script, ...args) {
    logger.action('Executing JavaScript');
    return await this.driver.executeScript(script, ...args);
  }

  /**
   * Scroll to element
   * @param {By} locator - Element locator
   */
  async scrollToElement(locator) {
    const element = await this.waitForElement(locator);
    logger.action(`Scrolling to element: ${locator}`);
    await this.driver.executeScript('arguments[0].scrollIntoView({behavior: "smooth", block: "center"});', element);
    await this.wait(500);
  }

  /**
   * Clear input field
   * @param {By} locator - Element locator
   */
  async clearField(locator) {
    const element = await this.waitForElementVisible(locator);
    logger.action(`Clearing field: ${locator}`);
    await element.clear();
  }

  /**
   * Check if element is enabled
   * @param {By} locator - Element locator
   * @returns {Promise<boolean>} True if enabled
   */
  async isEnabled(locator) {
    const element = await this.waitForElementVisible(locator);
    return await element.isEnabled();
  }

  /**
   * Get all elements matching locator
   * @param {By} locator - Element locator
   * @returns {Promise<Array>} Array of elements
   */
  async getAllElements(locator) {
    return await this.driver.findElements(locator);
  }

  /**
   * Count elements matching locator
   * @param {By} locator - Element locator
   * @returns {Promise<number>} Number of elements
   */
  async getElementCount(locator) {
    const elements = await this.getAllElements(locator);
    return elements.length;
  }

  /**
   * Check if page contains text
   * @param {string} text - Text to search for
   * @returns {Promise<boolean>} True if text is found
   */
  async pageContainsText(text) {
    const bodyText = await this.getText(By.tagName('body'));
    return bodyText.includes(text);
  }

  /**
   * Switch to frame
   * @param {number|By} frameReference - Frame index or locator
   */
  async switchToFrame(frameReference) {
    logger.action('Switching to frame');
    if (typeof frameReference === 'number') {
      await this.driver.switchTo().frame(frameReference);
    } else {
      const frameElement = await this.waitForElement(frameReference);
      await this.driver.switchTo().frame(frameElement);
    }
  }

  /**
   * Switch to default content
   */
  async switchToDefaultContent() {
    logger.action('Switching to default content');
    await this.driver.switchTo().defaultContent();
  }

  /**
   * Accept alert
   */
  async acceptAlert() {
    logger.action('Accepting alert');
    await this.driver.switchTo().alert().accept();
  }

  /**
   * Dismiss alert
   */
  async dismissAlert() {
    logger.action('Dismissing alert');
    await this.driver.switchTo().alert().dismiss();
  }

  /**
   * Get alert text
   * @returns {Promise<string>} Alert text
   */
  async getAlertText() {
    logger.action('Getting alert text');
    return await this.driver.switchTo().alert().getText();
  }
}

module.exports = BasePage;
