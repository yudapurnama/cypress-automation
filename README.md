# Cypress Automation Project

This project contains a suite of automated tests for both **UI** and **API** built with **Cypress** and **TypeScript**.

## 🚀 Prerequisites

Before you begin, ensure you have the following software installed on your machine:

- **Node.js** (Version 18 or newer recommended)
- **Git** (To clone the repository)

## 🛠️ Installation Steps

1. **Clone the Repository**
   ```bash
   git clone <your-repository-url>
   cd cypress-automation
   ```

2. **Install Dependencies**
   Run the following command to install all necessary libraries (Cypress, TypeScript, etc.):
   ```bash
   npm install
   ```

## 🧪 Running Tests

You can execute the tests in two ways:

### 1. Interactive Mode (Cypress App)
Use this mode if you want to see the tests running visually in a browser:
```bash
npm run cypress:open
```
Once the Cypress window opens, select **E2E Testing** and choose your preferred browser.

### 2. Headless Mode (Terminal)
Use this mode to run all tests quickly in the background without opening a browser:
```bash
npm test
```

## 📁 Project Structure

- `cypress/e2e/ui/`: Contains UI test scripts (e.g., login tests).
- `cypress/e2e/api/`: Contains API test scripts (e.g., JSONPlaceholder tests).
- `cypress/fixtures/`: Static data used for testing (e.g., login credentials).
- `cypress/support/`: Global configuration and custom commands.
- `tsconfig.json`: TypeScript configuration.
- `cypress.config.js`: Main Cypress configuration file.

## 📝 Additional Notes

- Ensure you have a stable internet connection when running `npm install` for the first time.
- This project uses **TypeScript 6.0**. We recommend using **VS Code** as your editor for the best IntelliSense and development experience.
