# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment\Assign1.spec.js >> Event Test
- Location: tests\Assignment\Assign1.spec.js:10:6

# Error details

```
ReferenceError: dateTimeLocalInput is not defined
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "ashishs@gmail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e25]:
        - heading "+ New Event" [level=2] [ref=e26]
        - generic [ref=e27]:
          - text: You can add up to
          - strong [ref=e30]: 6 events
          - text: . Once the limit is reached, your oldest event is automatically replaced when you add a new one.
        - generic [ref=e31]:
          - generic [ref=e32]:
            - generic [ref=e33]:
              - generic [ref=e34]: Title*
              - textbox "Title*" [ref=e35]:
                - /placeholder: Event title
                - text: My first event
            - generic [ref=e36]:
              - generic [ref=e37]: Description
              - textbox "Describe the event…" [ref=e38]: its a test event
            - generic [ref=e39]:
              - generic [ref=e40]: Category*
              - combobox "Category*" [ref=e41] [cursor=pointer]:
                - option "Conference"
                - option "Concert" [selected]
                - option "Sports"
                - option "Workshop"
                - option "Festival"
            - generic [ref=e42]:
              - generic [ref=e43]: City*
              - textbox "City*" [ref=e44]:
                - /placeholder: e.g. Bangalore
                - text: Pune
            - generic [ref=e45]:
              - generic [ref=e46]: Venue*
              - textbox "Venue*" [active] [ref=e47]:
                - /placeholder: Venue name & address
                - text: wakad
            - generic [ref=e48]:
              - generic [ref=e49]: Event Date & Time*
              - textbox "Event Date & Time*" [ref=e50]
            - generic [ref=e51]:
              - generic [ref=e52]: Price ($)*
              - spinbutton "Price ($)*" [ref=e53]
            - generic [ref=e54]:
              - generic [ref=e55]: Total Seats*
              - spinbutton "Total Seats*" [ref=e56]
            - generic [ref=e57]:
              - generic [ref=e58]: Image URL (optional)
              - textbox "Image URL (optional)" [ref=e59]:
                - /placeholder: https://…
          - button "+ Add Event" [ref=e61] [cursor=pointer]
      - generic [ref=e63]:
        - generic [ref=e64]:
          - heading "All Events" [level=2] [ref=e65]
          - generic [ref=e66]: 4 total
        - table [ref=e68]:
          - rowgroup [ref=e69]:
            - row [ref=e70]:
              - columnheader "Title" [ref=e71]
              - columnheader "Category" [ref=e72]
              - columnheader "City" [ref=e73]
              - columnheader "Date" [ref=e74]
              - columnheader "Price" [ref=e75]
              - columnheader "Seats" [ref=e76]
              - columnheader "Actions" [ref=e77]
          - rowgroup [ref=e78]:
            - row [ref=e79]:
              - cell "Dilli Diwali Mela Featured" [ref=e80]:
                - text: Dilli Diwali Mela
                - generic [ref=e81]: Featured
              - cell "Festival" [ref=e82]
              - cell "Delhi" [ref=e84]
              - cell "20 Oct 2026" [ref=e85]
              - cell "$300" [ref=e86]
              - cell "4919/10000" [ref=e87]
              - cell "Read-only" [ref=e89]
            - row [ref=e90]:
              - cell "Hollywood Monsoon Night — Los Angeles Featured" [ref=e91]:
                - text: Hollywood Monsoon Night — Los Angeles
                - generic [ref=e92]: Featured
              - cell "Concert" [ref=e93]
              - cell "Los Angeles" [ref=e95]
              - cell "12 Jul 2026" [ref=e96]
              - cell "$2,500" [ref=e97]
              - cell "2768/3000" [ref=e98]
              - cell "Read-only" [ref=e100]
            - row [ref=e101]:
              - cell "World Tech Summit Featured" [ref=e102]:
                - text: World Tech Summit
                - generic [ref=e103]: Featured
              - cell "Conference" [ref=e104]
              - cell "Hyderabad" [ref=e106]
              - cell "18 Apr 2026" [ref=e107]
              - cell "$1,500" [ref=e108]
              - cell "9/500" [ref=e109]
              - cell "Read-only" [ref=e111]
            - row [ref=e112]:
              - cell "Test Event 1789734803643" [ref=e113]
              - cell "Conference" [ref=e114]
              - cell "Test City" [ref=e116]
              - cell "31 Dec 2027" [ref=e117]
              - cell "$100" [ref=e118]
              - cell "49/50" [ref=e119]
              - cell [ref=e121]:
                - generic [ref=e122]:
                  - button "Edit" [ref=e123] [cursor=pointer]
                  - button "Delete" [ref=e124] [cursor=pointer]
  - contentinfo [ref=e125]:
    - generic [ref=e126]:
      - generic [ref=e127]:
        - generic [ref=e128]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e129]
          - paragraph [ref=e130]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e131]:
          - heading "Popular Courses" [level=3] [ref=e132]
          - list [ref=e133]:
            - listitem [ref=e134]:
              - link "Selenium WebDriver with Java" [ref=e135] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e136]:
              - link "Playwright with JavaScript" [ref=e137] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e138]:
              - link "RestAssured API Testing" [ref=e139] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e140]:
              - link "Cypress End-to-End Testing" [ref=e141] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e142]:
              - link "Appium Mobile Testing" [ref=e143] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e144]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e145]
          - paragraph [ref=e146]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e147] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e148]:
          - heading "EventHub Practice App" [level=3] [ref=e149]
          - list [ref=e150]:
            - listitem [ref=e151]:
              - link "Browse Events" [ref=e152] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e153]:
              - link "My Bookings" [ref=e154] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e155]:
              - link "Manage Events" [ref=e156] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e157]:
              - link "API Documentation" [ref=e158] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e159]:
        - paragraph [ref=e160]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e161]:
          - link "rahulshettyacademy.com →" [ref=e162] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e163] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e164]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | export async function loginAndGoToBooking(page) {
  4   |   await page.goto('https://eventhub.rahulshettyacademy.com');
  5   |   await page.getByPlaceholder('you@email.com').fill('ashishs@gmail.com');
  6   |   await page.getByRole('textbox', { name: 'Password' }).fill('Ash@2709');
  7   |   await page.getByRole('button', { name: 'Sign In' }).click();
  8   | }
  9   | 
  10  | test.only('Event Test', async ({ page }) => {
  11  |   await loginAndGoToBooking(page);
  12  |   await page.getByRole('link', { name: 'Browse Events →' }).click();
  13  |   await expect(page.getByText('Upcoming Events')).toBeVisible();
  14  |   await page.getByRole('button', { name: /Add New Event/i }).click();
  15  |   await expect(page.getByRole('heading', { name: /\+ New Event/i })).toBeVisible();
  16  |   await expect(page.getByText('You can add up to 6 events.')).toBeVisible();
  17  |   await page.getByTestId('event-title-input').fill('My first event');
  18  |   await page.getByRole('textbox', { name: 'Describe the event…' }).fill('its a test event');
  19  |   await page.getByLabel('Category*').selectOption('Concert');
  20  |   await page.getByRole('textbox', { name: 'City*' }).fill('Pune');
  21  |   await page.getByRole('textbox', { name: 'Venue*' }).fill('wakad');
> 22  |   await page.getByLabel('Event Date & Time*').fill(dateTimeLocalInput('2027-12-31T10:00'));
      |                                              ^ ReferenceError: dateTimeLocalInput is not defined
  23  |   await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('100');
  24  |   await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('100');
  25  |   await page.getByRole('textbox', { name: 'Image URL (optional)' }).fill('myfirstevent.com');
  26  |   await page.getByTestId('add-event-btn').click();
  27  |   await expect(page.locator('tbody tr').last().locator('td').first()).toContainText(/My ?first ?event/i);
  28  | });
  29  | 
  30  | test('Event card test', async ({ page }) => {
  31  |   const bookings = page.locator('.space-y-4.mb-8 #booking-card');
  32  |   const totalSeats = '100';
  33  | 
  34  |   await page.goto('https://eventhub.rahulshettyacademy.com/login');
  35  |   await page.getByRole('textbox', { name: 'Email' }).fill('ashishs@gmail.com');
  36  |   await page.getByRole('textbox', { name: 'Password' }).fill('Ash@2709');
  37  |   await page.getByRole('button', { name: 'Sign In' }).click();
  38  |   await page.getByRole('link', { name: 'Browse Events →' }).click();
  39  |   await expect(page.getByText('Upcoming Events')).toBeVisible();
  40  |   await expect(page.getByRole('img', { name: /My ?first ?event/i })).toBeVisible();
  41  |   await page.getByRole('article').filter({ hasText: /My ?first ?event/i }).getByTestId('book-now-btn').click();
  42  |   await page.getByRole('textbox', { name: 'Full Name*' }).fill('Ashish');
  43  |   await page.getByTestId('customer-email').fill('wein@yahoo.com');
  44  |   await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9157898272');
  45  |   await page.getByRole('button', { name: 'Confirm Booking' }).click();
  46  |   await page.getByRole('button', { name: 'View My Bookings' }).click();
  47  |   await page.getByRole('button', { name: 'View Details' }).nth(0).click();
  48  |   await page.getByRole('main').getByRole('link', { name: 'My Bookings', exact: true }).click();
  49  | 
  50  |   const count = await bookings.count();
  51  |   console.log(count);
  52  |   const dayCount = Number(totalSeats) - count;
  53  |   console.log(dayCount);
  54  | 
  55  |   await page.getByTestId('nav-events').click();
  56  |   const myEventCard = page.getByRole('article').filter({ hasText: /My ?first ?event/i });
  57  |   const seatText = await myEventCard.locator('span.text-xs.font-semibold.text-emerald-600').textContent();
  58  |   console.log(seatText);
  59  | 
  60  |   /*if (seatText) {
  61  |     await expect(seatText).toContain(`${dayCount} seats available`);
  62  |   }*/
  63  | 
  64  |   await expect(page).toHaveURL(/events/i);
  65  | });
  66  | 
  67  | test('Single bookings Test', async ({ page }) => {
  68  |   await loginAndGoToBooking(page);
  69  |   await page.getByRole('link', { name: 'Browse Events →' }).click();
  70  |   // Find the World Tech event and start booking
  71  |  const eventCard = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'World Tech Summit' }) });
  72  | await eventCard.getByRole('link', { name: 'Book Now' }).click();
  73  |   // Fill booking form
  74  |   await page.getByRole('textbox', { name: 'Full Name*' }).fill('Ashish');
  75  |   await page.getByTestId('customer-email').fill('ashish.booker@example.com');
  76  |   await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9157898272');
  77  |   await page.getByRole('button', { name: 'Confirm Booking' }).click();
  78  |   // Go to My Bookings and verify the latest booking is present
  79  |   await page.getByRole('button', { name: 'View My Bookings' }).click();
  80  |   await expect(page).toHaveURL(/bookings/i);
  81  |   await page.getByRole('button', { name: 'View Details' }).nth(0).click();
  82  |  await  page.pause()
  83  |   const bookref= await page.locator('span.text-gray-900.font-mono').textContent();
  84  |   await console.log(bookref);
  85  |   await expect(bookref).toContain('W');
  86  |   await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  87  |   const spinner = page.locator('#refund-spinner');
  88  |   await expect(spinner).toBeVisible();
  89  |   await expect(spinner).toBeHidden({ timeout: 6000 });
  90  |   await expect(page.getByTestId('refund-result')).toHaveText(/Eligible for refund/);
  91  |   await expect(page.getByTestId('refund-result')).toHaveText(/Single-ticket bookings qualify for a full refund/);
  92  |   //await expect(page.locator('tbody tr').last().locator('td').first()).toContainText('World Tech Summit');
  93  | });
  94  | 
  95  | test('Group bookings Test', async ({ page }) => {
  96  |   await loginAndGoToBooking(page);
  97  |   await page.getByRole('link', { name: 'Browse Events →' }).click();
  98  |   // Find the World Tech event and start booking
  99  |  const eventCard = page.getByRole('article').filter({ has: page.getByRole('heading', { name: 'World Tech Summit' }) });
  100 | await eventCard.getByRole('link', { name: 'Book Now' }).click();
  101 |   // Fill booking form
  102 |   await page.locator('button').filter({ hasText: '+' }).dblclick();
  103 |   await page.getByRole('textbox', { name: 'Full Name*' }).fill('Ashish');
  104 |   await page.getByTestId('customer-email').fill('ashish.booker@example.com');
  105 |   await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9157898272');
  106 | 
  107 |   await page.getByRole('button', { name: 'Confirm Booking' }).click();
  108 |   // Go to My Bookings and verify the latest booking is present
  109 |   await page.getByRole('button', { name: 'View My Bookings' }).click();
  110 |   await expect(page).toHaveURL(/bookings/i);
  111 |   await page.getByRole('button', { name: 'View Details' }).nth(0).click();
  112 |  await  page.pause()
  113 |    const tickets = await page.locator('text=Tickets').locator('..').textContent();
  114 |    console.log(tickets);
  115 |    const ticketCount = Number(tickets?.match(/\d+/)?.[0] || 0);
  116 |    console.log(ticketCount);
  117 |   const bookref= await page.locator('span.text-gray-900.font-mono').textContent();
  118 |   await console.log(bookref);
  119 |   await expect(bookref).toContain('W');
  120 |   await page.getByRole('button', { name: 'Check eligibility for refund?' }).click();
  121 |   const spinner = page.locator('#refund-spinner');
  122 |   await expect(spinner).toBeVisible();
```