//const { test, expect } = require('@playwright/test');
import {test,expect} from '@playwright/test';
const {POManager}= require('../PageObject/POManager');
const {CheckoutPage}= require('../PageObject/CheckoutPage');
//JSON->Stringify->JSON.parse
const testData = JSON.parse(
JSON.stringify(require('./utils/PlaceOrderTestdata.json'))  //to parametrization of test data from json file
);
for(const Data of testData){

test(`client app login for ${Data.productName}`, async ({ page }) => {
    //const productName = testData.productName;
    const products = page.locator('.card-body');
    const poManager = new POManager(page);
    //const email = testData.Usrename;
    await poManager.getLoginPage().goTo();
    await poManager.getLoginPage().validlogin(Data.user, Data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.SearchProduct(Data.productName);
    await dashboardPage.NavigateToCart();
    await expect(page.getByText(Data.productName)).toBeVisible();
  
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.CheckoutProduct('ind');
    await expect(page.locator('.user__name input.text-validated').nth(0)).toHaveValue(Data.user);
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
}