const { test, expect } = require('@playwright/test');

test("Popup Validation", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  /*await page.goto("https://google.com/");
  await page.goBack();
  await page.goForward();*/

  const displayedName = page.locator("#displayed-text");
  console.log(displayedName);
  await expect(displayedName).toBeVisible();
  await page.locator("#hide-textbox").click();
  await expect(displayedName).toBeHidden();

  page.on('dialog', dialog => dialog.accept());
  await page.locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();
  const framepage = page.frameLocator("#courses-iframe");
  await framepage.locator("li a[href*='lifetime-access']:visible").click();
  const textcheck = await framepage.locator(".text h2").textContent();
    console.log(textcheck.split(" ")[1]);
});


test('screenshot and other visual test', async({page})=>
{
     await page.goto("https://rahulshettyacademy.com/AutomationPractise/");
     expect(page.locator("#displayed-text")).toBeVisible()
     await page.locator('#displayed-text').screenshot({path:"screenshot1.png"});
     await page.locator("#hide-textbox").click();
     await page.screenshot({path:"screenshot.png"});
     await expect(page.locator("#display-text")).toBeHidden();
});

test.only('Visual testing',async({page})=>
{

await page.goto("https://www.rediff.com/");
expect(await page.screenshot({})).toMatchSnapshot('Landing.png');




});