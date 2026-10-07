const path = require('path');
const { test, expect, request } = require('@playwright/test');
const { customtest } = require('./utils/Fixtures.js');

//const customtest = test.extend();

customtest("Fixtuer demo", async ({ authenticatedpage,createorder,testdataforOrder}) => {
    authenticatedpage.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");
    //login and validate order created successfully on history page
    await authenticatedpage.getByRole('button', { name: /orders/i }).click();
     await authenticatedpage.locator('tbody').waitFor();
    await authenticatedpage.pause();
    console.log(createorder.orderId);
    await expect(authenticatedpage.getByText(createorder.orderId)).toBeVisible();
    console.log(testdataforOrder.ProductName);
    //await console.log(await authenticatedpage.locator("//tbody").nth(0).textContent());*/
});
