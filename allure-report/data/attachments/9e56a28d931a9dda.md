# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: uirun.spec.js >> to validate timeout
- Location: tests\uirun.spec.js:23:6

# Error details

```
TypeError: (0 , _test.expect)(...).first is not a function
```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - navigation [ref=f1e5]:
    - link "ProtoCommerce" [ref=f1e6] [cursor=pointer]:
      - /url: "#"
    - list [ref=f1e7]:
      - listitem [ref=f1e8]:
        - link "Home" [ref=f1e9] [cursor=pointer]:
          - /url: /angularpractice
      - listitem [ref=f1e10]:
        - link "Shop" [ref=f1e11] [cursor=pointer]:
          - /url: /angularpractice/shop
  - generic [ref=f1e12]:
    - navigation [ref=f1e13]:
      - generic [ref=f1e14]:
        - link "ProtoCommerce Home" [ref=f1e15] [cursor=pointer]:
          - /url: "#"
        - list [ref=f1e17]:
          - listitem [ref=f1e18]:
            - generic [ref=f1e19] [cursor=pointer]:
              - text: Checkout ( 0 )
              - generic [ref=f1e20]: (current)
    - generic [ref=f1e22]:
      - generic [ref=f1e23]:
        - heading "Shop Name" [level=1] [ref=f1e24]
        - generic [ref=f1e25]:
          - link "Category 1" [ref=f1e26] [cursor=pointer]:
            - /url: "#"
          - link "Category 2" [ref=f1e27] [cursor=pointer]:
            - /url: "#"
          - link "Category 3" [ref=f1e28] [cursor=pointer]:
            - /url: "#"
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - list [ref=f1e31]:
            - listitem [ref=f1e32]
            - listitem [ref=f1e33]
            - listitem [ref=f1e34]
          - listbox [ref=f1e35]:
            - img "Third slide" [ref=f1e37]
          - button "Previous" [ref=f1e38] [cursor=pointer]
          - button "Next" [ref=f1e41] [cursor=pointer]
        - generic [ref=f1e44]:
          - generic [ref=f1e46]:
            - link [ref=f1e47] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e48]:
              - heading [level=4] [ref=f1e49]:
                - link "iphone X" [ref=f1e50] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e51]
              - paragraph [ref=f1e52]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e53]:
              - button "Add " [ref=f1e54] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e55]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e57]:
            - link [ref=f1e58] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e59]:
              - heading [level=4] [ref=f1e60]:
                - link "Samsung Note 8" [ref=f1e61] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e62]
              - paragraph [ref=f1e63]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e64]:
              - button "Add " [ref=f1e65] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e66]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e68]:
            - link [ref=f1e69] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e70]:
              - heading [level=4] [ref=f1e71]:
                - link "Nokia Edge" [ref=f1e72] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e73]
              - paragraph [ref=f1e74]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e75]:
              - button "Add " [ref=f1e76] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e77]: 
              - text: ★ ★ ★ ★ ☆
          - generic [ref=f1e79]:
            - link [ref=f1e80] [cursor=pointer]:
              - /url: "#"
            - generic [ref=f1e81]:
              - heading [level=4] [ref=f1e82]:
                - link "Blackberry" [ref=f1e83] [cursor=pointer]:
                  - /url: "#"
              - heading "$24.99" [level=5] [ref=f1e84]
              - paragraph [ref=f1e85]: Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet numquam aspernatur! Lorem ipsum dolor sit amet.
            - generic [ref=f1e86]:
              - button "Add " [ref=f1e87] [cursor=pointer]:
                - text: Add
                - generic [ref=f1e88]: 
              - text: ★ ★ ★ ★ ☆
    - contentinfo [ref=f1e89]:
      - paragraph [ref=f1e91]: Copyright © ProtoCommerce 2018
```

# Test source

```ts
  1  | import{test , expect} from '@playwright/test'; //to initiate the playwright test framework
  2  | test('Playwright special locators', async ({ page}) => {       //
  3  | 
  4  | await page.goto('https://rahulshettyacademy.com/angularpractice/');  //to navigate to the given URL
  5  | await page.getByLabel('Gender').selectOption('Female');
  6  | await page.getByLabel('Employed').check();  //to check the radio button
  7  | await page.getByLabel("Check me out if you Love IceCreams!").check();  //to check the checkbox
  8  | await page .getByPlaceholder("Password").fill("abc123");
  9  | await page.getByRole('button', { name: 'Submit' }).click();
  10 | await page.getByText('Success! The Form has been submitted successfully!.').waitFor();
  11 | //5 second timeout set for expect assertion to check if the text is visible on the page
  12 | await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout:10_000});
  13 | await page.getByRole('link', { name: 'Shop' }).click();
  14 | 
  15 | const nokiaCard = page.locator('app-card').filter({
  16 | hasText: 'Nokia Edge'
  17 | });
  18 | await nokiaCard.getByRole('button', { name: 'Add' }).click();
  19 | 
  20 | })
  21 | 
  22 | 
  23 | test.only('to validate timeout', async ({ page}) => {       //
  24 | 
  25 |   const slowexpect=  expect.configure({ timeout: 9000 }); // Set the timeout to 5 seconds for this test
  26 |   page.setDefaultTimeout(6000); // Set the default timeout for all actions to 5 seconds
  27 | await page.goto('https://rahulshettyacademy.com/angularpractice/');  //to navigate to the given URL
  28 | await page.getByLabel('Gender').selectOption('Female');
  29 | await page.getByLabel('Employed').check();  //to check the radio button
  30 | await page.getByLabel("Check me out if you Love IceCreams!").check();  //to check the checkbox
  31 | await page .getByPlaceholder("Password").fill("abc123");
  32 | //below code is following test level time out.
  33 | await page.getByRole('button', { name: 'Submit' }).click({timeout:10000});
  34 | await page.getByText('Success! The Form has been submitted successfully!.').waitFor();
  35 | //5 second timeout set for expect assertion to check if the text is visible on the page
  36 | await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible({timeout:100});
  37 | await page.getByRole('link', { name: 'Shop' }).click();
  38 | const firstSection = page.locator(".my-4").allTextContents();
  39 | console.log(firstSection)
> 40 | await expect(firstSection).first().toHavetext("Shop");
     |                            ^ TypeError: (0 , _test.expect)(...).first is not a function
  41 | 
  42 | const nokiaCard = page.locator('app-card').filter({
  43 | hasText: 'Nokia Edge'
  44 | });
  45 | await nokiaCard.getByRole('button', { name: 'Add' }).click();
  46 | 
  47 | })
```