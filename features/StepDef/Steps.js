const { When, Then ,Given, context } = require('@cucumber/cucumber');
const {POManager}= require('../../PageObject/POManager');
const { CheckoutPage } = require('../../PageObject/CheckoutPage');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
const { setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(60000);

Given('login to Ecom application with {string} and {string}',{timeout:100*1000}, async function (username, password) {
  
    //console.log(this.poManager);
    //console.log(typeof this.poManager.getLoginPage);
    const products = this.page.locator('.card-body');
    await this.poManager.getLoginPage().goTo();
    await this.poManager.getLoginPage().validlogin(username, password);
});
When('Add Item {string} to cart', async function (productName) {
  /*const browser = await playwright.chromium.launch();
  const context = await browser.newContext();
  const page = await  context.newPage();*/
   this.dashboardPage = this.poManager.getDashboardPage();
     await this.dashboardPage.SearchProduct(productName);
     await this.dashboardPage.waitForPageLoaded();
    await this.dashboardPage.NavigateToCart();

});
Then('Verify that {string} should displayed on cart page',async function (productName) {

    this.checkoutPage = this.poManager.getCheckoutPage();

    await this.checkoutPage.VerifyProductDisplayed(productName);
  
});
Then('Verify order is placed successfully', async function() {

    await this.checkoutPage.VerifyOrderSuccess();

});
When('Enter valid details and place the Order', async function () {

    await this.checkoutPage.CheckoutProduct('ind');

    await this.checkoutPage.PlaceOrder();

    //await this.checkoutPage.VerifyOrderSuccess();

    this.orderId = await this.checkoutPage.OrderLocator();

    console.log("Generated Order Id :", this.orderId);

    const page = this.checkoutPage.page;

    await page.getByRole('button', { name: /orders/i }).click();

    const rows = page.locator("tbody tr");

    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th").textContent();

        console.log("Table Order ID:", rowOrderId);

        if (rowOrderId && rowOrderId.includes(this.orderId)) {

            await rows.nth(i).locator("button").first().click();

            break;
        }
    }
});
Then('Verify that the order displayed on Order history page', async function () {

    const page = this.checkoutPage.page;

    await page.getByRole('button', { name: /orders/i }).click();

    const rows = page.locator("tbody tr");
     await rows.first().waitFor();
     let orderFound = false;
    for (let i = 0; i < await rows.count(); i++) {

        const rowOrderId = await rows.nth(i).locator("th").textContent();

        console.log("Order in table :", rowOrderId);
         console.log(
    "Expected:",
    this.orderId,
    "Actual:",
    rowOrderId
);
        if (rowOrderId && rowOrderId.includes(this.orderId)) {
            orderFound = true;
            await rows.nth(i).locator("button").first().click();

            break;
        }
    }
    expect(orderFound).toBeTruthy();
    //console.log(await page.url());
     console.log(await page.locator("body").textContent());
     await page.locator(".col-text").first().waitFor();
    const orderIdDetails = await page.locator(".col-text").textContent();

    console.log("Order Details :", orderIdDetails);

    await expect(orderIdDetails.includes(this.orderId)).toBeTruthy();
});
Given('login to Ecom2 application with {string} and {string}', async function (username, password) {
   await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });
   console.log(await this.page.title());  //to get the title of the page
   const passWord= this.page.locator("[type='password']");
   const userName = this.page.locator("#username");
   await expect(this.page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
   await userName.fill(username);
   await passWord.fill(password);
   await this.page.locator("#signInBtn").click();
});

Then('Verify error message is displayed',async function () {
  
    console.log(await this.page.locator("[style*='block']").textContent());
   console.log(await this.page.locator("[style*='block']").inputValue());
   await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});
