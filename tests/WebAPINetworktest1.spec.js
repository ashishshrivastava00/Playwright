const { test, expect } = require('@playwright/test');

/*test('rejects a tampered order number', async ({ page }) => {
	const email = process.env.ECOM_EMAIL || 'asgugma@gmail.com';
	const password = process.env.ECOM_PASSWORD || 'Learn@1234';

	test.skip(!email || !password, 'Set ECOM_EMAIL and ECOM_PASSWORD to run this test');

	await page.goto('https://rahulshettyacademy.com/client/');
	await page.getByPlaceholder('email@example.com').fill(email);
	await page.getByPlaceholder('enter your passsword').fill(password);
	await page.getByRole('button', { name: 'Login' }).click();
	await expect(page).toHaveURL(/dashboard/);

	const validUrl =
		'https://rahulshettyacademy.com/client/#/dashboard/thanks?prop=%5B%226aa92c1352cfef03ed0b61fb%22%5D';
	const tamperedOrderId = '6aa92c1352cfef03ed0b62fb';
	const rejectedResponse = page.waitForResponse((response) =>
		/\/api\/ecom\/order\/get-orders-details/.test(response.url())
	);

	await page.goto(
		validUrl.replace('6aa92c1352cfef03ed0b61fb', tamperedOrderId)
	);
  await page.pause();
	const response = await rejectedResponse;
	expect([400, 403, 404]).toContain(response.status());
});*/

test('@QW Security test request intercept', async ({ page }) => {
 
    //login and reach orders page
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
 });