const { test, expect } = require('@playwright/test');
const {POManager}= require('../PageObject/POManager');
const {CheckoutPage}= require('../PageObject/CheckoutPage');
const {customtest} = require('./Utils/test-base.js');
//JSON->Stringify->JSON.parse
/*const testData = JSON.parse(
JSON.stringify(require('./utils/PlaceOrderTestdata.json'))  //to parametrization of test data from json file
);
for(const Data of testData){*/

customtest('client app login', async ({ page,testdataforOrder }) => {
    //const productName = testData.productName;cmd
    const products = page.locator('.card-body');
    const poManager = new POManager(page);
    //const email = testData.Usrename;
    await poManager.getLoginPage().goTo();
    await poManager.getLoginPage().validlogin(testdataforOrder.user, testdataforOrder.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.SearchProduct(testdataforOrder.productName);
    await dashboardPage.NavigateToCart();
    await expect(page.getByText(testdataforOrder.productName)).toBeVisible();
  
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.CheckoutProduct('ind');
    await expect(page.locator('.user__name input.text-validated').nth(0)).toHaveValue(testdataforOrder.user);
    await checkoutPage.PlaceOrder();
 
    await expect(page.getByText('Thankyou for the order.')).toBeVisible();
    const orderId = await checkoutPage.OrderLocator();
    await page.pause();
    await page.getByRole('button', { name: /orders/i }).click();
    await page.locator('tbody').waitFor();
    await page.getByRole('row', { name: new RegExp(orderId) }).getByRole('button', { name: 'View' }).click();
    
    const orderDetails = (await page.locator('.col-text').textContent())?.trim();
    if (orderId && orderDetails) {
        expect(orderId).toContain(orderDetails);
        console.log(orderDetails);
    }
    
});
//}