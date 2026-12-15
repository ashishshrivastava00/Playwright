const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../PageObject/CheckoutPage');

const testData = JSON.parse(
  JSON.stringify(require('./Utils/HttpGetTestdata.json'))
);

for (const Data of testData) {
  test(`HTTP GET returns post ${Data.id}`, async ({ request, page }) => {
    const checkoutPage = new CheckoutPage(page);

    const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${Data.id}`);

    await expect(response).toBeOK();

    const post = await response.json();
    expect(post).toMatchObject({
      userId: Data.userId,
      id: Data.id,
    });
  });
}
