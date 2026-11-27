class BookingsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1');
    this.bookingCards = page.getByTestId('booking-card');
    this.dialog = page.getByRole('dialog');
    this.detailEventTitle = page.getByText('Hollywood Monsoon Night — Los Angeles', {
      exact: true,
    }).first();
    this.detailConfirmedStatus = page.getByText('confirmed', { exact: true }).first();
    this.detailCategory = page.getByText('Concert', { exact: true });
    this.detailCity = page.getByText('Los Angeles', { exact: true });
    this.detailPrice = page.getByText('$2,500', { exact: true }).first();
    this.detailCustomerLabel = page.getByText('Customer', { exact: false }).first();
    this.detailBookingId = page.getByText(/#\d+/).first();
    this.backToBookingsLink = page.getByRole('link', { name: /Back to My Bookings/ });
    this.clearAllBookingsButton = page.getByRole('button', {
      name: 'Clear all bookings',
    });
  }

  async goto() {
    await this.page.goto('/bookings');
  }

  bookingCard(identifier) {
    return this.bookingCards.filter({ hasText: identifier });
  }

  firstBookingCard(identifier) {
    return this.bookingCard(identifier).first();
  }

  bookingReference(card) {
    return card.getByText(/#\d+/);
  }

  async openDetails(identifier) {
    await this.bookingCard(identifier).getByRole('link', { name: 'View Details' }).click();
  }

  async openCancellationDialog(identifier) {
    await this.bookingCard(identifier)
      .getByRole('button', { name: 'Cancel Booking' })
      .click();
  }
}

module.exports = { BookingsPage };
