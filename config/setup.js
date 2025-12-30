/**
 * Mocha Setup File
 * Global setup and configuration for all tests
 */

const path = require('path');
const fs = require('fs-extra');

// Ensure required directories exist immediately (not in Mocha hook)
const dirs = ['screenshots', 'allure-results', 'test-results', 'logs'];
dirs.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
});

console.log('✅ Test environment initialized');
console.log('📁 Required directories created');
