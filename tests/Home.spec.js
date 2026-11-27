const { test, expect } = require('./fixtures');

const email = process.env.EVENTHUB_EMAIL;
const password = process.env.EVENTHUB_PASSWORD;

test('Check Home page after login', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(page).toHaveURL('/');
});

test('Verify Browse Events navigation', async ({ page, loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');

  await expect(homePage.browseEventsLink).toBeVisible();
  await homePage.browseEventsLink.click();

  await expect(page).toHaveURL(/\/events\/?$/);
});

test('Verify My Bookings navigation', async ({ page, loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');

  await expect(homePage.bookingsLink).toBeVisible();
  await homePage.bookingsLink.click();

  await expect(page).toHaveURL(/\/bookings\/?$/);
});

test('Verify Events navigation link', async ({ page, loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');

  await expect(homePage.eventsLink).toBeVisible();
  await homePage.eventsLink.click();

  await expect(page).toHaveURL(/\/events\/?$/);
});

test('Verify Logout functionality', async ({ page, loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');

  await homePage.logoutButton.click();

  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.signInButton).toBeVisible();
});
