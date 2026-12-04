import { test, expect } from '@playwright/test';

const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';

// Change these to match a registered account in your local sandbox
const GMAIL_USER = { email: 'rahulshetty1@gmail.com', password: 'Magiclife1!' };

test.describe.configure({ mode: 'serial' });

async function loginAndGoToBooking(page) {
  await page.goto(`${BASE_URL}/login`);
  await page.getByLabel('Email').fill(GMAIL_USER.email);
  await page.getByPlaceholder('••••••').fill(GMAIL_USER.password);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

// ── Test 1: 1 ticket → eligible ───────────────────────────────────────────────
test('refund eligible for single ticket booking', async ({ page }) => {
  await loginAndGoToBooking(page);

  // Book event with 1 ticket via UI
  await page.goto(`${BASE_URL}/events`);
  const bookableEvent = page.getByTestId('event-card')
    .filter({
      has: page.locator('[data-testid="book-now-btn"]:not([disabled]):not([aria-disabled="true"])'),
    })
    .first();
  await expect(bookableEvent).toBeVisible();
  await bookableEvent.getByTestId('book-now-btn').click();

  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill(GMAIL_USER.email);
  await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
  await page.locator('.confirm-booking-btn').click();

  // Navigate to booking detail
  await page.getByRole('link', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.getByRole('link', { name: 'View Details' }).first().click();
  await expect(page.getByText('Booking Information')).toBeVisible();

  // Validate booking ref first letter matches event name first letter
  const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  const eventTitle = await page.locator('h1').innerText();
  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

  await page.locator('#check-refund-btn').click();

  // Spinner must appear immediately
  await expect(page.locator('#refund-spinner')).toBeVisible();

  // Wait for spinner to disappear after 4s
  await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

  // Validate eligible message
  const result = page.locator('#refund-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('Eligible for refund');
  await expect(result).toContainText('Single-ticket bookings qualify for a full refund');
});

// ── Test 2: 3 tickets → not eligible ─────────────────────────────────────────
test('refund not eligible for group ticket booking', async ({ page }) => {
  await loginAndGoToBooking(page);

  // Book event with 3 tickets via UI
  await page.goto(`${BASE_URL}/events`);
  const eventCards = page.getByTestId('event-card');
  await expect(eventCards.first()).toBeVisible();
  const bookableEventIndex = await eventCards.evaluateAll(cards => {
    const candidates = cards.flatMap((card, index) => {
      const button = card.querySelector('[data-testid="book-now-btn"]');
      const seatsText = card.innerText.match(/\b(\d+)\s+seats?\s+(?:available|left)!?/i);
      const seats = Number(seatsText?.[1] ?? 0);

      return button
        && !button.hasAttribute('disabled')
        && button.getAttribute('aria-disabled') !== 'true'
        && seats >= 3
        ? [{ index, seats }]
        : [];
    });

    candidates.sort((a, b) => b.seats - a.seats);
    return candidates[0]?.index ?? -1;
  });
  expect(bookableEventIndex, 'Expected a bookable event with at least 3 available seats').toBeGreaterThanOrEqual(0);
  const bookableEvent = eventCards.nth(bookableEventIndex);
  await expect(bookableEvent).toBeVisible();
  await bookableEvent.getByTestId('book-now-btn').click();

  // Increase quantity to 3
  const increaseTickets = page.getByRole('button', { name: '+' });
  await expect(increaseTickets).toBeEnabled();
  await increaseTickets.click();
  await expect(increaseTickets).toBeEnabled();
  await increaseTickets.click();
  await expect(page.locator('#ticket-count')).toHaveText('3');

  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill(GMAIL_USER.email);
  await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
  await page.locator('.confirm-booking-btn').click();

  const bookingRef = (await page.locator('.booking-ref').first().innerText()).trim();

  // Navigate to booking detail
  await page.getByRole('link', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  const bookingCard = page.locator('#booking-card').filter({ hasText: bookingRef });
  await expect(bookingCard).toBeVisible();
  await bookingCard.getByRole('link', { name: 'View Details' }).click();
  await expect(page.getByText('Booking Information')).toBeVisible();

  const ticketDetails = await page.getByText('Tickets', { exact: true }).locator('..').innerText();
  expect(Number(ticketDetails.match(/\d+/)?.[0])).toBe(3);

  // Validate booking ref first letter matches event name first letter
  const eventTitle = await page.locator('h1').innerText();
  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

  await page.locator('#check-refund-btn').click();

  // Spinner must appear immediately
  await expect(page.locator('#refund-spinner')).toBeVisible();

  // Wait for spinner to disappear after 4s
  await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });

  // Validate ineligible message
  const result = page.locator('#refund-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('Not eligible for refund');
  await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
});
