class HomePage {
  constructor(page) {
    this.page = page;
    this.browseEventsLink = page.getByRole('link', { name: 'Browse Events →' });
    this.eventsLink = page.getByTestId('nav-events');
    this.bookingsLink = page.getByTestId('nav-bookings');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }
}

module.exports = { HomePage };
