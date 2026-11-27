const { test, expect } = require('./fixtures');

const email = process.env.EVENTHUB_EMAIL;
const password = process.env.EVENTHUB_PASSWORD;

test('Verify Login page heading', async ({ loginPage }) => {
  await loginPage.goto();

  await expect(loginPage.heading).toBeVisible();
});

test('Login With Valid Password', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(loginPage.passwordInput).toBeVisible();
});

test('Login with invalid password', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login(email, 'WrongPassword123!');

  await expect(loginPage.errorMessage).toBeVisible();
});
