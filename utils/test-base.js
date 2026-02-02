const base = require('@playwright/test');

exports.customTest = base.test.extend(
    {
        testDataForOrder: {
            username: "test@stampli.com",
            password: "smth",
            productName: "test product"
        }
    }
)