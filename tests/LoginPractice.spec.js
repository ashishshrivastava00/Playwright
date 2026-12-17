const { test, expect } = require('@playwright/test');
const { POManager } = require('../PageObject/POManager');

test('login to the practice shop and verify iphone X is displayed', async ({
  page,
}) => {
  const poManager = new POManager(page);
  const loginPage = poManager.getLoginPracticePage();
  const shopPage = poManager.getPracticeShopPage();

  // Step 1: Open the practice login page.
  await test.step('Navigate to the practice login page', async () => {
    await loginPage.goTo();
  });

  // Step 2: Enter the valid username and password, accept the terms, and sign in.
  await test.step('Login with valid credentials', async () => {
    await loginPage.login(
      'rahulshettyacademy',
      'Learning@830$3mK2',
    );
  });

  // Step 3: Wait until the login redirects to the practice shop page.
  await test.step('Wait for the practice shop page to load', async () => {
    await shopPage.waitForPageLoaded();
  });

  // Step 4: Confirm that the iPhone X product is visible on the shop page.
  await test.step('Verify that iPhone X is displayed', async () => {
    await expect(shopPage.iphoneX).toBeVisible();
  });
});
