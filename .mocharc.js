/**
 * Mocha Configuration
 * Test runner configuration for Selenium tests
 */

module.exports = {
  require: ['./config/setup.js'],
  timeout: 60000,
  exit: true,
  recursive: true,
  spec: 'tests/**/*.test.js',
  reporter: 'spec',
  color: true,
  bail: false,
  'watch-files': ['tests/**/*.js', 'pages/**/*.js'],
  'watch-ignore': ['node_modules', 'test-results', 'screenshots', 'logs']
};
