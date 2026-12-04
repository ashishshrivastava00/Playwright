# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Assignment\Assign1final.spec.js >> refund eligible for single ticket booking
- Location: tests\Assignment\Assign1final.spec.js:17:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('event-card').first().getByTestId('book-now-btn')
    - locator resolved to <a id="book-now-btn" href="/events/285" aria-disabled="true" data-testid="book-now-btn" class="↵              px-4 py-2 rounded-lg text-sm font-semibold transition-colors↵              bg-gray-100 text-gray-400 pointer-events-none↵            ">Sold Out</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    49 × waiting for element to be visible, enabled and stable
       - element is not enabled
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=f1e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "rahulshetty1@gmail.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - generic [ref=f1e24]:
        - heading "Upcoming Events" [level=1] [ref=f1e25]
        - paragraph [ref=f1e26]: Find your next unforgettable experience
      - generic [ref=f1e28]:
        - textbox "Search events, venues…" [ref=f1e30]
        - combobox [ref=f1e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=f1e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=f1e38]:
        - text: Your sandbox holds up to
        - strong [ref=f1e39]: 9 bookings
        - text: and you can create up to
        - strong [ref=f1e40]: 6 custom events
        - text: . When either limit is reached, the oldest entry is automatically replaced.
      - generic [ref=f1e41]:
        - article [ref=f1e42]:
          - generic [ref=f1e43]:
            - img "Dilli Diwali Mela" [ref=f1e44]
            - generic [ref=f1e45]: Festival
            - generic [ref=f1e47]: Featured
            - generic [ref=f1e48]: SOLD OUT
          - generic [ref=f1e50]:
            - link [ref=f1e51] [cursor=pointer]:
              - /url: /events/285
              - heading "Dilli Diwali Mela" [level=3] [ref=f1e52]
            - generic [ref=f1e53]:
              - generic [ref=f1e54]: Tue, 20 Oct
              - generic [ref=f1e58]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=f1e62]:
              - generic [ref=f1e63]:
                - paragraph [ref=f1e64]: $300
                - text: SOLD OUT
              - link "Sold Out" [disabled]:
                - /url: /events/285
        - article [ref=f1e65]:
          - generic [ref=f1e66]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=f1e67]
            - generic [ref=f1e68]: Concert
            - generic [ref=f1e70]: Featured
          - generic [ref=f1e71]:
            - link [ref=f1e72] [cursor=pointer]:
              - /url: /events/284
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=f1e73]
            - generic [ref=f1e74]:
              - generic [ref=f1e75]: Sun, 12 Jul
              - generic [ref=f1e79]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=f1e83]:
              - generic [ref=f1e84]:
                - paragraph [ref=f1e85]: $2,500
                - generic [ref=f1e86]: 1391 seats available
              - link "Book Now" [ref=f1e87] [cursor=pointer]:
                - /url: /events/284
        - article [ref=f1e88]:
          - generic [ref=f1e89]:
            - img "World Tech Summit" [ref=f1e90]
            - generic [ref=f1e91]: Conference
            - generic [ref=f1e93]: Featured
          - generic [ref=f1e94]:
            - link [ref=f1e95] [cursor=pointer]:
              - /url: /events/283
              - heading "World Tech Summit" [level=3] [ref=f1e96]
            - generic [ref=f1e97]:
              - generic [ref=f1e98]: Sat, 18 Apr
              - generic [ref=f1e102]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=f1e106]:
              - generic [ref=f1e107]:
                - paragraph [ref=f1e108]: $1,500
                - generic [ref=f1e109]: 8 seats left!
              - link "Book Now" [ref=f1e110] [cursor=pointer]:
                - /url: /events/283
        - article [ref=f1e111]:
          - generic [ref=f1e112]: Conference
          - generic [ref=f1e118]:
            - link [ref=f1e119] [cursor=pointer]:
              - /url: /events/54002
              - heading "Fixture Event 1794894007945" [level=3] [ref=f1e120]
            - generic [ref=f1e121]:
              - generic [ref=f1e122]: Thu, 17 Dec
              - generic [ref=f1e126]: Fixture Hall, Bengaluru
            - generic [ref=f1e130]:
              - generic [ref=f1e131]:
                - paragraph [ref=f1e132]: $100
                - generic [ref=f1e133]: 50 seats available
              - link "Book Now" [ref=f1e134] [cursor=pointer]:
                - /url: /events/54002
        - article [ref=f1e135]:
          - generic [ref=f1e136]: Conference
          - generic [ref=f1e142]:
            - link [ref=f1e143] [cursor=pointer]:
              - /url: /events/39789
              - heading "Tiny Hall 1794490015907" [level=3] [ref=f1e144]
            - generic [ref=f1e145]:
              - generic [ref=f1e146]: Fri, 12 Nov
              - generic [ref=f1e150]: Test Venue, Bangalore
            - generic [ref=f1e154]:
              - generic [ref=f1e155]:
                - paragraph [ref=f1e156]: $10
                - generic [ref=f1e157]: 3 seats left!
              - link "Book Now" [ref=f1e158] [cursor=pointer]:
                - /url: /events/39789
        - article [ref=f1e159]:
          - generic [ref=f1e160]: Conference
          - generic [ref=f1e166]:
            - link [ref=f1e167] [cursor=pointer]:
              - /url: /events/39788
              - heading "Maple Gig 1794490007515" [level=3] [ref=f1e168]
            - generic [ref=f1e169]:
              - generic [ref=f1e170]: Fri, 12 Nov
              - generic [ref=f1e174]: Test Venue, Bangalore
            - generic [ref=f1e178]:
              - generic [ref=f1e179]:
                - paragraph [ref=f1e180]: $250
                - generic [ref=f1e181]: 20 seats available
              - link "Book Now" [ref=f1e182] [cursor=pointer]:
                - /url: /events/39788
        - article [ref=f1e183]:
          - generic [ref=f1e184]: Conference
          - generic [ref=f1e190]:
            - link [ref=f1e191] [cursor=pointer]:
              - /url: /events/39787
              - heading "Kite Fest 1794489997509" [level=3] [ref=f1e192]
            - generic [ref=f1e193]:
              - generic [ref=f1e194]: Fri, 12 Nov
              - generic [ref=f1e198]: Test Venue, Bangalore
            - generic [ref=f1e202]:
              - generic [ref=f1e203]:
                - paragraph [ref=f1e204]: $100
                - generic [ref=f1e205]: 50 seats available
              - link "Book Now" [ref=f1e206] [cursor=pointer]:
                - /url: /events/39787
      - link [ref=f1e208] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=f1e209]
  - contentinfo [ref=f1e212]:
    - generic [ref=f1e213]:
      - generic [ref=f1e214]:
        - generic [ref=f1e215]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e216]
          - paragraph [ref=f1e217]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e218]:
          - heading "Popular Courses" [level=3] [ref=f1e219]
          - list [ref=f1e220]:
            - listitem [ref=f1e221]:
              - link "Selenium WebDriver with Java" [ref=f1e222] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e223]:
              - link "Playwright with JavaScript" [ref=f1e224] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e225]:
              - link "RestAssured API Testing" [ref=f1e226] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e227]:
              - link "Cypress End-to-End Testing" [ref=f1e228] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e229]:
              - link "Appium Mobile Testing" [ref=f1e230] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=f1e231]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e232]
          - paragraph [ref=f1e233]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e234] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=f1e235]:
          - heading "EventHub Practice App" [level=3] [ref=f1e236]
          - list [ref=f1e237]:
            - listitem [ref=f1e238]:
              - link "Browse Events" [ref=f1e239] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e240]:
              - link "My Bookings" [ref=f1e241] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e242]:
              - link "Manage Events" [ref=f1e243] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e244]:
              - link "API Documentation" [ref=f1e245] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e246]:
        - paragraph [ref=f1e247]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e248]:
          - link "rahulshettyacademy.com →" [ref=f1e249] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=f1e250] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=f1e251]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const BASE_URL   = 'https://eventhub.rahulshettyacademy.com';
  4  | 
  5  | // Change these to match a registered account in your local sandbox
  6  | const GMAIL_USER = { email: 'rahulshetty1@gmail.com', password: 'Magiclife1!' };
  7  | 
  8  | async function loginAndGoToBooking(page) {
  9  |   await page.goto(`${BASE_URL}/login`);
  10 |   await page.getByLabel('Email').fill(GMAIL_USER.email);
  11 |   await page.getByPlaceholder('••••••').fill(GMAIL_USER.password);
  12 |   await page.locator('#login-btn').click();
  13 |   await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
  14 | }
  15 | 
  16 | // ── Test 1: 1 ticket → eligible ───────────────────────────────────────────────
  17 | test('refund eligible for single ticket booking', async ({ page }) => {
  18 |   await loginAndGoToBooking(page);
  19 | 
  20 |   // Book event with 1 ticket via UI
  21 |   await page.goto(`${BASE_URL}/events`);
> 22 |   await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();
     |                                                                            ^ Error: locator.click: Test timeout of 30000ms exceeded.
  23 | 
  24 | 
  25 |   await page.getByLabel('Full Name').fill('Test User');
  26 |   await page.locator('#customer-email').fill(GMAIL_USER.email);
  27 |   await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
  28 |   await page.locator('.confirm-booking-btn').click();
  29 | 
  30 |   // Navigate to booking detail
  31 |   await page.getByRole('link', { name: 'View My Bookings' }).click();
  32 |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  33 |   await page.getByRole('link', { name: 'View Details' }).first().click();
  34 |   await expect(page.getByText('Booking Information')).toBeVisible();
  35 | 
  36 |   // Validate booking ref first letter matches event name first letter
  37 |   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  38 |   const eventTitle = await page.locator('h1').innerText();
  39 |   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  40 | 
  41 |   await page.locator('#check-refund-btn').click();
  42 | 
  43 |   // Spinner must appear immediately
  44 |   await expect(page.locator('#refund-spinner')).toBeVisible();
  45 | 
  46 |   // Wait for spinner to disappear after 4s
  47 |   await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
  48 | 
  49 |   // Validate eligible message
  50 |   const result = page.locator('#refund-result');
  51 |   await expect(result).toBeVisible();
  52 |   await expect(result).toContainText('Eligible for refund');
  53 |   await expect(result).toContainText('Single-ticket bookings qualify for a full refund');
  54 | });
  55 | 
  56 | // ── Test 2: 3 tickets → not eligible ─────────────────────────────────────────
  57 | test('refund not eligible for group ticket booking', async ({ page }) => {
  58 |   await loginAndGoToBooking(page);
  59 | 
  60 |   // Book event with 3 tickets via UI
  61 |   await page.goto(`${BASE_URL}/events`);
  62 |   await page.getByTestId('event-card').first().getByTestId('book-now-btn').click();
  63 | 
  64 | 
  65 |   // Increase quantity to 3
  66 |   await page.locator('button:has-text("+")').click();
  67 |   await page.locator('button:has-text("+")').click();
  68 | 
  69 |   await page.getByLabel('Full Name').fill('Test User');
  70 |   await page.locator('#customer-email').fill(GMAIL_USER.email);
  71 |   await page.getByPlaceholder('+91 98765 43210').fill('9999999999');
  72 |   await page.locator('.confirm-booking-btn').click();
  73 | 
  74 |   // Navigate to booking detail
  75 |   await page.getByRole('link', { name: 'View My Bookings' }).click();
  76 |   await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  77 |   await page.getByRole('link', { name: 'View Details' }).first().click();
  78 |   await expect(page.getByText('Booking Information')).toBeVisible();
  79 | 
  80 |   // Validate booking ref first letter matches event name first letter
  81 |   const bookingRef = await page.locator('span.font-mono.font-bold').innerText();
  82 |   const eventTitle = await page.locator('h1').innerText();
  83 |   expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));
  84 | 
  85 |   await page.locator('#check-refund-btn').click();
  86 | 
  87 |   // Spinner must appear immediately
  88 |   await expect(page.locator('#refund-spinner')).toBeVisible();
  89 | 
  90 |   // Wait for spinner to disappear after 4s
  91 |   await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
  92 | 
  93 |   // Validate ineligible message
  94 |   const result = page.locator('#refund-result');
  95 |   await expect(result).toBeVisible();
  96 |   await expect(result).toContainText('Not eligible for refund');
  97 |   await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
  98 | });
  99 | 
```