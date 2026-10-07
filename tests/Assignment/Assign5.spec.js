const { test, expect } = require('../Utils/eventFixture.js');

test('newly created event should appear on the events page', async ({ authenticatedPage, createEvent }) => {
    expect(createEvent).toBeDefined();
  await authenticatedPage.goto('https://eventhub.rahulshettyacademy.com/events', { waitUntil: 'domcontentloaded' });
  await expect(authenticatedPage.getByText(createEvent.name, { exact: true })).toBeVisible({ timeout: 20000 });
});