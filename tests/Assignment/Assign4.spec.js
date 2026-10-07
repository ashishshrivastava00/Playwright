const {test, expect,request} = require('@playwright/test');
const YAHOO_USER = {email: 'Eventtest@yahoo.com', password: 'Book@1234'};
const GMAIL_USER = {email: 'Eventtest@gmail.com', password: 'Book@1234'};
async function loginAs(page, user) {
await page.goto('https://eventhub.rahulshettyacademy.com/login');
await page.getByPlaceholder('you@email.com').fill(user.email);
await page.getByRole('textbox', { name: 'Password' }).fill(user.password);
await page.getByRole('button', { name: 'Sign In' }).click();
}
test('gmail user cannot access yahoo user booking', async ({page}) => {
// Step 1: Login as Yahoo user
const apiContext = await request.newContext({ ignoreHTTPSErrors: true });
const loginRes = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login',{data: {
email: YAHOO_USER.email,password: YAHOO_USER.password}
});
expect(loginRes.ok()).toBeTruthy();
const loginBody = await loginRes.json();
const token = loginBody.token;
// Step 2: Get Event ID
const eventsRes = await apiContext.get('https://api.eventhub.rahulshettyacademy.com/api/events',
{headers: {Authorization: `Bearer ${token}`}
});
expect(eventsRes.ok()).toBeTruthy();
const eventsBody = await eventsRes.json();
const eventId = eventsBody.data[0].id;
// Step 3: Create Booking
const bookingRes = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
{headers: {Authorization: `Bearer ${token}`},
data: {
eventId,
customerName: 'Yahoo User',
customerEmail: YAHOO_USER.email,
customerPhone: '9876543210',
quantity: 1
}
});
expect(bookingRes.ok()).toBeTruthy();
const bookingBody = await bookingRes.json();
const yahooBookingId = bookingBody.data.id;
// Step 4: Login as Gmail user
await loginAs(page, GMAIL_USER);
await page.pause();
// Step 5: Navigate to Yahoo booking
await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`, {
waitUntil: 'networkidle'
});
// Step 6: Validate Access Denied
await expect(page.getByText('Access Denied')).toBeVisible();
await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
});
