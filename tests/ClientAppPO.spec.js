const { test, expect } = require('@playwright/test');
//import {test,expect} from '@playwright/test';
const {POManager}= require('../PageObject/POManager');
const {CheckoutPage}= require('../PageObject/CheckoutPage');
const {customtest} = require('./Utils/test-base.js');
//JSON->Stringify->JSON.parse
const testData = JSON.parse(
JSON.stringify(require('./Utils/PlaceOrderTestdata.json'))  //to parametrization of test data from json file
);
for(const Data of testData){

test(`@web client app login for ${Data.productName}1`, async ({ page }) => {
    //const productName = testData.productName;
    const products = page.locator('.card-body');
    const poManager = new POManager(page);
    //const email = testData.Usrename;
    await poManager.getLoginPage().goTo();
    await poManager.getLoginPage().validlogin(Data.user, Data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.waitForPageLoaded();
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
customtest('@web client app login with customtest1', async ({ page,testdataforOrder }) => {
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
 console.log(await this.page.locator("body").textContent());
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
//test files will trigger prallel 
//indevisual test in the file will run in sequence