const base = require('@playwright/test');
const { APIutils } = require('./APIutils.js');
const {request} = require('@playwright/test');
const loginPayload = {userEmail: "asgugma@gmail.com", userPassword: "Learn@1234"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

exports.customtest = base.test.extend({
  authenticatedpage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const loginPage = await context.newPage();
    const email = 'asgugma@gmail.com';

    await loginPage.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await loginPage.locator('#userEmail').fill(email);
    await loginPage.locator('#userPassword').fill('Learn@1234');
    await loginPage.locator('#login').click();
    await loginPage.waitForLoadState('networkidle');

    await use(loginPage);
  },
  createorder: async ({}, use) => {

   const apiContext = await request.newContext({
     ignoreHTTPSErrors: true
   });
   const apiUtils = new APIutils(apiContext, loginPayload);
   const response = await apiUtils.createOrder(apiContext, orderPayload);
   await use(response);
   },
   testdataforOrder: {
    ProductName : 'Adidas original'
    
   }
});