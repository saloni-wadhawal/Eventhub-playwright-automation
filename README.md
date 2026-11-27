# EventHub Playwright Automation

This project automates functional testing of the EventHub web application using Playwright Test and JavaScript. UI selectors and page actions are organized with the Page Object Model (POM).

## Project structure

```text
pages/
  LoginPage.js
  HomePage.js
  EventsPage.js
  BookingPage.js
  BookingsPage.js
tests/
  fixtures.js
  login.spec.js
  Home.spec.js
  Events.spec.js
playwright.config.js
```

Each page class keeps its page-specific locators and actions together. `tests/fixtures.js` provides those page objects to the specs.

## Requirements and setup

- Node.js and npm
- EventHub test account credentials

Clone the repository and install dependencies and browser binaries:

```bash
git clone https://github.com/saloni-wadhawal/eventhub-playwright-automation.git
cd eventhub-playwright-automation
npm install
npx playwright install
```

Create a local `.env` file in the project root:

```text
EVENTHUB_EMAIL=your-test-email
EVENTHUB_PASSWORD=your-test-password
```

The Playwright configuration loads `.env` automatically. Do not commit credentials.

## Run tests

Run all tests sequentially:

```bash
npx playwright test --workers=1
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Coverage

- Login with valid and invalid credentials
- Home page and navigation
- Event category and city filters, search, and filter clearing
- Event booking, ticket quantity, and form validation
- Booking details and cancellation workflows
- Logout

## Author

Saloni Wadhawal

GitHub: https://github.com/saloni-wadhawal
