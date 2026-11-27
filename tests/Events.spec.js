const { test, expect } = require('./fixtures');

const email = process.env.EVENTHUB_EMAIL;
const password = process.env.EVENTHUB_PASSWORD;
const eventName = 'Hollywood Monsoon Night — Los Angeles';

async function loginAndOpenEvents(loginPage, eventsPage, page) {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');
  await eventsPage.goto();
}

test('Verify Events page after login', async ({
  page,
  loginPage,
  eventsPage,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);

  await expect(page).toHaveURL(/\/events\/?$/);
  await expect(eventsPage.upcomingEventsHeading).toBeVisible();
  await expect(eventsPage.eventTitle('Dilli Diwali Mela')).toBeVisible({
    timeout: 10000,
  });
  await expect(eventsPage.body).toBeVisible();
});

test('Verify category filter displays only Concert events', async ({
  loginPage,
  eventsPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);

  await eventsPage.categoryFilter.selectOption('Concert');
  await expect(eventsPage.eventCards.first()).toBeVisible();

  const cardCount = await eventsPage.eventCards.count();
  for (let index = 0; index < cardCount; index += 1) {
    await expect(eventsPage.eventCards.nth(index)).toContainText('Concert');
  }
});

test('Verify city filter displays matching events', async ({
  loginPage,
  eventsPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);

  await eventsPage.cityFilter.selectOption('Hyderabad');
  await expect(eventsPage.eventTitle('World Tech Summit')).toBeVisible({
    timeout: 10000,
  });
  await expect(eventsPage.eventCards.first()).toBeVisible();
});

test('Verify Search By Events & Menu', async ({
  loginPage,
  eventsPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);

  await expect(page).toHaveURL(/\/events/);
  await eventsPage.searchInput.fill('Hollywood Monsoon Night');
  await expect(eventsPage.eventTitle(eventName)).toBeVisible();
  await expect(eventsPage.eventTitle('Dilli Diwali Mela')).toHaveCount(0);
});

test('Verify Clear Filters functionality', async ({
  loginPage,
  eventsPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);

  await eventsPage.categoryFilter.selectOption('Concert');
  await eventsPage.clearFiltersButton.click();

  await expect(eventsPage.categoryFilter).toHaveValue('');
  await expect(eventsPage.cityFilter).toHaveValue('');
});

test('Verify Book Now navigation', async ({
  loginPage,
  eventsPage,
  bookingPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);
  await eventsPage.bookEvent(eventName);

  await expect(bookingPage.eventHeading(eventName)).toBeVisible();
  await expect(bookingPage.confirmBookingButton).toBeVisible();
});

test('Verify ticket quantity and total price update', async ({
  loginPage,
  eventsPage,
  bookingPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);
  await eventsPage.bookEvent(eventName);

  const initialQuantity = Number(await bookingPage.ticketCount.textContent());
  const initialTotal = Number(
    (await bookingPage.totalPrice.textContent()).replace(/[$,]/g, ''),
  );

  await bookingPage.increaseTicketButton.click();

  await expect(bookingPage.ticketCount).toHaveText(String(initialQuantity + 1));
  await expect(bookingPage.totalPrice).toHaveText(
    '$' + (initialTotal + initialTotal / initialQuantity).toLocaleString('en-US'),
  );
});

test('Verify booking form required field validation', async ({
  loginPage,
  eventsPage,
  bookingPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);
  await eventsPage.bookEvent(eventName);

  await bookingPage.confirmBookingButton.click();

  await expect(
    bookingPage.validationMessage('Name must be at least 2 chars'),
  ).toBeVisible();
  await expect(
    bookingPage.validationMessage('Enter a valid email'),
  ).toBeVisible();
  await expect(
    bookingPage.validationMessage('Enter a valid 10-digit phone'),
  ).toBeVisible();
});

test('Verify successful event booking', async ({
  loginPage,
  eventsPage,
  bookingPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);
  await eventsPage.bookEvent(eventName);

  await bookingPage.fillCustomerDetails(
    'Saloni Test',
    'saloni.test@example.com',
    '9876543210',
  );
  await bookingPage.confirmBookingButton.click();

  await expect(bookingPage.confirmationHeading).toBeVisible();
  await expect(bookingPage.reservationMessage).toBeVisible();
  await expect(bookingPage.viewBookingsLink).toBeVisible();
  await expect(bookingPage.browseEventsLink).toBeVisible();
});

test('Verify booking appears in My Bookings', async ({
  loginPage,
  bookingsPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');
  await bookingsPage.goto();

  await expect(bookingsPage.heading).toHaveText('My Bookings');
  const bookingCard = bookingsPage.firstBookingCard(eventName);
  await expect(bookingCard).toBeVisible();
  await expect(bookingCard).toContainText('Hollywood Monsoon Night');
  await expect(bookingCard).toContainText('confirmed');
  await expect(bookingCard).toContainText('$2,500');
  await expect(
    bookingCard.getByRole('link', { name: 'View Details' }),
  ).toBeVisible();
});

test('Verify booking details page', async ({
  loginPage,
  bookingsPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');
  await bookingsPage.goto();

  const bookingCard = bookingsPage.firstBookingCard(eventName);
  await expect(bookingCard).toBeVisible();
  const bookingReference = (await bookingsPage.bookingReference(bookingCard).textContent()).trim();
  await bookingsPage.openDetails(bookingReference);

  await expect(bookingsPage.detailEventTitle).toBeVisible();
  await expect(bookingsPage.detailConfirmedStatus).toBeVisible();
  await expect(bookingsPage.detailCategory).toBeVisible();
  await expect(bookingsPage.detailCity).toBeVisible();
  await expect(bookingsPage.detailPrice).toBeVisible();
  await expect(bookingsPage.detailCustomerLabel).toBeVisible();
  await expect(bookingsPage.detailBookingId).toBeVisible();
  await expect(bookingsPage.backToBookingsLink).toBeVisible();
});

test('Verify booking cancellation confirmation dialog', async ({
  loginPage,
  bookingsPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');
  await bookingsPage.goto();

  const bookingCard = bookingsPage.firstBookingCard(eventName);
  await expect(bookingCard).toBeVisible();
  const bookingReference = (await bookingsPage.bookingReference(bookingCard).textContent()).trim();
  await bookingsPage.openCancellationDialog(bookingReference);

  await expect(bookingsPage.dialog).toBeVisible();
  await expect(bookingsPage.dialog).toContainText('Cancel this booking?');
  await expect(bookingsPage.dialog).toContainText('This action cannot be undone.');
  await bookingsPage.dialog.getByRole('button', {
    name: 'Cancel',
    exact: true,
  }).click();

  await expect(bookingsPage.dialog).not.toBeVisible();
  await expect(bookingCard).toBeVisible();
  await expect(bookingCard).toContainText('confirmed');
});

test('Verify successful booking cancellation', async ({
  loginPage,
  bookingsPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.login(email, password);
  await expect(page).toHaveURL('/');
  await bookingsPage.goto();

  const bookingCard = bookingsPage.firstBookingCard(eventName);
  await expect(bookingCard).toBeVisible();
  const bookingReference = (await bookingsPage.bookingReference(bookingCard).textContent()).trim();
  await bookingsPage.openCancellationDialog(bookingReference);
  await bookingsPage.dialog.getByTestId('confirm-dialog-yes').click();

  await expect(bookingsPage.bookingCard(bookingReference)).toHaveCount(0);
  await expect(bookingsPage.firstBookingCard('Dilli Diwali Mela')).toBeVisible();
});

test('Verify Clear All Bookings confirmation can be cancelled', async ({
  loginPage,
  eventsPage,
  bookingPage,
  bookingsPage,
  page,
}) => {
  await loginAndOpenEvents(loginPage, eventsPage, page);
  await eventsPage.bookEvent(eventName);
  await bookingPage.fillCustomerDetails(
    `Clear Test ${Date.now()}`,
    'saloni.test@example.com',
    '9876543210',
  );
  await bookingPage.confirmBookingButton.click();
  await expect(bookingPage.confirmationHeading).toBeVisible();

  await bookingsPage.goto();

  const testBooking = bookingsPage.firstBookingCard(eventName);
  await expect(testBooking).toBeVisible();
  const bookingReference = (await bookingsPage.bookingReference(testBooking).textContent()).trim();

  page.once('dialog', async (dialog) => {
    await dialog.dismiss();
  });
  await bookingsPage.clearAllBookingsButton.click();

  await expect(bookingsPage.bookingCard(bookingReference)).toHaveCount(1);
});
