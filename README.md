# Playwright Automation for TodoMVC

This project contains automated tests for the TodoMVC demo application using Playwright and TypeScript with Page Object Model (POM).

## Prerequisites

- Node.js v18 or higher  
- npm (comes with Node.js)  
- Mac, Windows, or Linux

## Setup

1. Clone the repository:
```bash
git clone <YOUR_REPO_URL>
cd playwright-todomvc
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

> On Mac, WebKit may sometimes fail. Run Chromium only if needed:

```bash
npx playwright test --project=chromium
```

## Running Tests

* Run all tests (headless):

```bash
npx playwright test
```

* Run tests in headed mode (browser visible):

```bash
npx playwright test --headed
```

* Run tests in Playwright UI:

```bash
npx playwright test --ui
```

* Run tests for a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

## Project Structure

```
playwright-todomvc/
├── pages/             # Page Object Model
│   └── todo.page.ts
├── tests/             # Test scenarios
│   └── todo.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Notes

* Covers adding, editing, completing, deleting, and filtering todos
* Uses exact match for editing todos to avoid substring issues
* Supports Chromium, Firefox, and WebKit (WebKit may fail on Mac)
* View test reports:

```bash
npx playwright show-report
```

## Key Commands

| Command                                  | Purpose                |
| ---------------------------------------- | ---------------------- |
| `npm install`                            | Install dependencies   |
| `npx playwright install`                 | Install browsers       |
| `npx playwright test`                    | Run all tests headless |
| `npx playwright test --headed`           | Run tests visible      |
| `npx playwright test --project=chromium` | Run Chromium only      |
| `npx playwright show-report`             | View HTML report       |
| `npx playwright test --ui`               | Open Playwright UI     |

## References

* [Playwright Documentation](https://playwright.dev/)
* [TodoMVC Demo](https://demo.playwright.dev/todomvc)