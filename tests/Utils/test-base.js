const base = require('@playwright/test');
exports.customtest = base.test.extend({

testdataforOrder:
{
    user: "asgugma@gmail.com",
    password: "Learn@1234",
    productName: "ZARA COAT 3"
}
})