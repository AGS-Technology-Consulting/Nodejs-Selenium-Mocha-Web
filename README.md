# 🧪 Selenium + Mocha + Chai Framework

[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![Selenium](https://img.shields.io/badge/selenium-4.16.0-green)](https://www.selenium.dev/)
[![Mocha](https://img.shields.io/badge/mocha-10.2.0-brown)](https://mochajs.org/)

> Professional Test Automation Framework using Selenium WebDriver with Mocha and Chai

## ✨ Features

- 🎯 **Page Object Model (POM)** - Clean, maintainable architecture
- 🧪 **Selenium WebDriver** - Cross-browser automation
- ☕ **Mocha** - Feature-rich JavaScript test framework
- ✅ **Chai** - BDD/TDD assertion library
- 🌐 **Multi-Browser** - Chrome, Firefox, Edge support
- 📊 **Mochawesome Reports** - Beautiful HTML reports
- 📝 **Winston Logger** - Professional logging
- 🔄 **CI/CD Ready** - Jenkins & GitHub Actions
- 📸 **Auto Screenshots** - On test failures
- 🔗 **API Integration** - Jenkins test tracking
- ✅ **10 Test Cases** - Comprehensive coverage

## 📦 Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Chrome, Firefox, or Edge browser

## 🚀 Installation

```bash
# Clone repository
git clone https://github.com/yourusername/selenium-mocha-framework.git
cd selenium-mocha-framework

# Install dependencies
npm install
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (see browser)
npm run test:headed

# Run with specific browser
npm run test:chrome
npm run test:firefox
npm run test:edge

# Run in CI mode
npm run test:ci

# Run tests in parallel
npm run test:parallel
```

## 📊 Test Reports

```bash
# Mochawesome report (auto-generated)
open test-results/test-report.html

# Generate Allure report
npm run report:serve
```

## 📁 Project Structure

```
selenium-mocha-framework/
├── config/              # Configuration files
├── helpers/             # API helper
├── pages/               # Page Objects
├── tests/               # Test suites
├── screenshots/         # Screenshots
├── logs/                # Execution logs
└── test-results/        # Test reports
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

ISC License

## 👨‍💻 Author

**Pravin Gamit**
- Senior QA Automation Engineer

---

⭐ Star this repository if you find it helpful!
