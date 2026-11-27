class EventsPage {
  constructor(page) {
    this.page = page;
    this.upcomingEventsHeading = page.getByText('Upcoming Events', { exact: true });
    this.eventCards = page.getByTestId('event-card');
    this.categoryFilter = page.locator('select').nth(0);
    this.cityFilter = page.locator('select').nth(1);
    this.searchInput = page.locator('input[placeholder*="Search events"]');
    this.clearFiltersButton = page.getByRole('button', { name: 'Clear filters' });
    this.body = page.locator('body');
  }

  async goto() {
    await this.page.goto('/events');
  }

  eventCard(name) {
    return this.eventCards.filter({ hasText: name });
  }

  eventTitle(name) {
    return this.page.getByText(name, { exact: true });
  }

  async bookEvent(name) {
    await this.eventCard(name).getByTestId('book-now-btn').click();
  }
}

module.exports = { EventsPage };
