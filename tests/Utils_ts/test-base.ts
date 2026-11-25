//const base = require('@playwright/test');
import { test as base } from 'playwright/test';
interface TestdataforOrder {
    user: string;
    password: string;
    productName: string;
  }
export const customtest = base.extend<{ testdataforOrder: TestdataforOrder }>({
   

testdataforOrder:
{
    user: "asgugma@gmail.com",
    password: "Learn@1234",
    productName: "ZARA COAT 3"
}
})