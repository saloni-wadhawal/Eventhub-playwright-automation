class BookingPage {
  constructor(page) {
    this.page = page;
    this.ticketCount = page.locator('#ticket-count');
    this.totalPrice = page.getByText(/^\$[\d,]+$/).last();
    this.increaseTicketButton = page.getByRole('button', { name: '+' });
    this.customerNameInput = page.locator('#customerName');
    this.customerEmailInput = page.getByTestId('customer-email');
    this.customerPhoneInput = page.locator('#phone');
    this.confirmBookingButton = page.getByRole('button', { name: 'Confirm Booking' });
    this.confirmationHeading = page.getByText('Booking Confirmed!');
    this.reservationMessage = page.getByText('Your tickets are reserved.');
    this.viewBookingsLink = page.getByRole('link', { name: 'View My Bookings' });
    this.browseEventsLink = page.getByRole('link', { name: 'Browse More Events' });
  }

  eventHeading(name) {
    return this.page.getByRole('heading', { name, exact: true });
  }

  validationMessage(message) {
    return this.page.getByText(message);
  }

  async fillCustomerDetails(name, email, phone) {
    await this.customerNameInput.fill(name);
    await this.customerEmailInput.fill(email);
    await this.customerPhoneInput.fill(phone);
  }
}

module.exports = { BookingPage };
