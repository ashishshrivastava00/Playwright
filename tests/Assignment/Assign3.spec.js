const { test, expect, request } = require('@playwright/test');
const sixEvent = require('./sixEvent.json');
const fourEvent = require('./fourevent.json');
let webContext;
export async function loginAndGoToEvents(page) {
  await page.goto('https://eventhub.rahulshettyacademy.com');
  await page.getByPlaceholder('you@email.com').fill('ashishs@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Ash@2709');
  await page.getByRole('button', { name: 'Sign In' }).click();
}
test('Banner is visible when 6 events are returned', async ({ page }) => {
  // Mock Events API
  await page.route('**/api/events**', async route => {
    
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(sixEvent)
    });
  });

  // Login + Navigate
  await loginAndGoToEvents(page);
 await page.getByRole('link', { name: 'Browse Events →' }).click();
  // Verify cards
  const cards = page.getByTestId('event-card');
  await expect(cards.first()).toBeVisible();
  await expect(cards).toHaveCount(6);

  // Verify banner
  const banner = page.getByText(/sandbox holds up to/i);
  await expect(banner).toBeVisible();
  await expect(banner).toContainText('9 bookings');
  console.log(await banner.textContent());
});

test('Banner is not visible when 4 events are returned', async ({ page }) => {
  // Mock Events API
  await page.route('**/api/events**', async route => {
   
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(fourEvent)
    });
  });

  // Login + Navigate
  await loginAndGoToEvents(page);
 await page.getByRole('link', { name: 'Browse Events →' }).click();
  // Verify cards
  const cards = page.getByTestId('event-card');
  await expect(cards.first()).toBeVisible();
  await expect(cards).toHaveCount(4);

  // Verify banner
  const banner = page.getByText(/sandbox holds up to/i);
  await expect(banner).not.toBeVisible();
});