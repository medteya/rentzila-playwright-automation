# Rentzila Playwright Automation Team Project

End-to-end (E2E) UI test automation suite built with **Playwright** and **TypeScript** for **Rentzila** — a B2B marketplace for renting agricultural/construction machinery and managing tenders.

**Latest CI Test Report (Allure):** [View Live Report on GitHub Pages](https://medteya.github.io/rentzila-playwright-automation/)

## Tech Stack

- **Framework:** Playwright (`@playwright/test`)
- **Language:** TypeScript
- **Reporting:** Allure Report & Playwright HTML Reporter
- **Code Quality:** ESLint (`eslint-plugin-playwright`) & Prettier
- **CI/CD:** GitHub Actions & GitHub Pages

## Requirements

Before running the project, ensure you have:

- **Node.js:** (v20 or later — includes `npm`)
- **Git**
- **Java (JDK 17+):** Required if generating Allure reports locally via `allure-commandline`

## Installation

1. Clone the repository:

```
git clone https://github.com/medteya/rentzila-playwright-automation.git
```

2. Navigate to the project:

```
cd rentzila-playwright-automation
```

3. Install dependencies:

```
npm ci
```

4. Install Playwright Chromium browser and system dependencies:

```
npx playwright install --with-deps chromium
```

5. Create an .env file in the root directory based on .env.example and populate the required URLs and test user credentials.

## Running Tests

| Command               | What It Does                                      |
| :-------------------- | :------------------------------------------------ |
| `npm test`            | Runs all tests headless in Chromium               |
| `npm run test:headed` | Runs tests with a visible browser window          |
| `npm run test:ui`     | Opens Playwright's interactive UI runner          |
| `npm run test:debug`  | Runs tests step-by-step with Playwright Inspector |

## Reports

Open the **Playwright HTML report** from the latest run:

```
npm run report
```

Generate and open the **Allure report locally**:

```
npm run allure:generate
```

```
npm run allure:open
```

## Code Quality (Linting)

Run `npm run lint` to check the codebase for ESLint warnings and errors, or `npm run lint:fix` to auto-fix supported formatting and lint rules.
