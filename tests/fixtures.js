const { test: base, expect } = require('@playwright/test');
const { BookingPage } = require('../pages/BookingPage');
const { BookingsPage } = require('../pages/BookingsPage');
const { EventsPage } = require('../pages/EventsPage');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  eventsPage: async ({ page }, use) => {
    await use(new EventsPage(page));
  },
  bookingPage: async ({ page }, use) => {
    await use(new BookingPage(page));
  },
  bookingsPage: async ({ page }, use) => {
    await use(new BookingsPage(page));
  },
});

module.exports = { test, expect };
